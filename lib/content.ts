import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";

/**
 * Website content comes from a spreadsheet, one tab per kind of data.
 *
 * 1. Google Sheet (env SHEET_ID), read as CSV on the server. The sheet must be
 *    shared as "Anyone with the link: Viewer".
 * 2. data/<tab>.csv in this repo, used when the sheet is not set or fails.
 *
 * Pages are prerendered and refreshed in the background every few minutes,
 * so edits in the sheet show up without a new deploy.
 */

import { tiktokVideoId, visible, type Row } from "./format";

export * from "./format";

const TABS = ["teks", "profil", "video", "tools", "produk", "layanan", "faq", "refund", "daftar"] as const;
type Tab = (typeof TABS)[number];

// RFC 4180 CSV parser (quotes, commas and newlines inside quotes).
function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;
  text = text.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows;
}

function toRows(text: string): Row[] {
  const [head, ...body] = parseCsv(text);
  if (!head) return [];
  const keys = head.map((h) => h.trim().toLowerCase());
  return body
    .filter((r) => r.some((v) => v.trim() !== ""))
    .map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

async function fromSheet(tab: Tab): Promise<Row[] | null> {
  const id = process.env.SHEET_ID;
  if (!id) return null;
  const url = `https://docs.google.com/spreadsheets/d/${encodeURIComponent(id)}/gviz/tq?tqx=out:csv&headers=1&sheet=${encodeURIComponent(tab)}`;
  try {
    // headers=1: without it Google may merge the first rows into the header when a column mixes text and numbers.
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    if (text.trimStart().startsWith("<")) throw new Error("not CSV (is the sheet shared?)");
    return toRows(text);
  } catch (err) {
    console.warn(`[content] sheet tab "${tab}" failed, using data/${tab}.csv`, err);
    return null;
  }
}

async function fromFile(tab: Tab): Promise<Row[]> {
  try {
    return toRows(await readFile(path.join(process.cwd(), "data", `${tab}.csv`), "utf8"));
  } catch {
    return [];
  }
}

// ---------- TikTok covers (server side, cached with the page) ----------
// TikTok's oEmbed no longer always returns thumbnail_url; when it does, it is used.
async function tiktokCover(url: string): Promise<string> {
  try {
    const res = await fetch(`https://www.tiktok.com/oembed?url=${encodeURIComponent(url)}`);
    if (!res.ok) return "";
    const data = (await res.json()) as { thumbnail_url?: string };
    return /^https:\/\//i.test(data.thumbnail_url ?? "") ? data.thumbnail_url! : "";
  } catch {
    return "";
  }
}

export type Content = Awaited<ReturnType<typeof getContent>>;

export async function getContent() {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });

  const entries = await Promise.all(
    TABS.map(async (tab) => {
      const [sheet, file] = await Promise.all([fromSheet(tab), fromFile(tab)]);
      return [tab, { sheet, file }] as const;
    }),
  );
  const raw = Object.fromEntries(entries) as Record<Tab, { sheet: Row[] | null; file: Row[] }>;
  // Lists: the sheet replaces the local copy. Key/value tabs: the sheet overrides key by key.
  const list = (tab: Tab) => raw[tab].sheet ?? raw[tab].file;
  const keyed = (tab: Tab, k: string, v: string) => {
    const out: Record<string, string> = {};
    for (const r of [...raw[tab].file, ...(raw[tab].sheet ?? [])]) {
      const key = r[k]?.trim();
      if (key && r[v] !== "") out[key] = r[v];
    }
    return out;
  };

  const video = await Promise.all(
    visible(list("video")).map(async (v) => {
      const id = tiktokVideoId(v.link);
      // Cover: the "sampul" column (image URL or /path in public/) wins; otherwise ask TikTok.
      const own = /^(https:\/\/|\/)/i.test(v.sampul ?? "") ? v.sampul : "";
      return { ...v, id, cover: own || (id ? await tiktokCover(v.link) : "") };
    }),
  );

  return {
    teks: keyed("teks", "kunci", "nilai"),
    profil: keyed("profil", "kunci", "nilai"),
    video,
    tools: visible(list("tools")),
    produk: visible(list("produk")),
    layanan: visible(list("layanan")),
    faq: visible(list("faq")),
    refund: visible(list("refund")),
    daftar: visible(list("daftar")),
    // e.g. "sheet 9/9", "sheet 0/9" (sheet set but unreadable) or "csv" (no SHEET_ID). Shown in a <meta> tag.
    source: process.env.SHEET_ID
      ? `sheet ${TABS.filter((tab) => raw[tab].sheet).length}/${TABS.length}`
      : "csv",
  };
}
