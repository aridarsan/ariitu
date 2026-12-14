/** Formatting helpers shared by server and client components (no Node APIs here). */
export type Row = Record<string, string>;

export const num = (v: unknown) => Number(String(v ?? "").replace(/[^\d.-]/g, "")) || 0;
export const yes = (v: unknown) => /^(ya|y|yes|true|1)$/i.test(String(v ?? "").trim());
export function visible(list: Row[]) {
  return list
    .filter((r) => r.tampil === undefined || r.tampil === "" || yes(r.tampil))
    .sort((a, b) => num(a.urutan) - num(b.urutan));
}
/** 1042 -> "1.042", 303400 -> "303,4 RB", 1500000 -> "1,5 JT" */
export function compact(v: unknown) {
  const n = num(v);
  const f = (x: number) => x.toLocaleString("id-ID", { maximumFractionDigits: 1 });
  if (n >= 1e6) return `${f(n / 1e6)} JT`;
  if (n >= 1e4) return `${f(n / 1e3)} RB`;
  return n.toLocaleString("id-ID");
}
export const rupiah = (v: unknown) => `Rp ${num(v).toLocaleString("id-ID")}`;
export function safeUrl(u: unknown) {
  const s = String(u ?? "").trim();
  return /^(https?:\/\/|#|\/|mailto:)/i.test(s) ? s : "#";
}
export function tiktokVideoId(u: unknown) {
  return String(u ?? "").match(/tiktok\.com\/@[^/]+\/video\/(\d+)/i)?.[1] ?? "";
}

