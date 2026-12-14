"use client";

import { useState } from "react";
import { safeUrl, type Row } from "@/lib/format";
import { Icon } from "./ui";

export type ToolLabels = { link: string; all: string; count: string };

/** Home: first few tools. Tools page: every tool, filterable by category. */
export default function ToolList({ tools, labels, limit, filter }: {
  tools: Row[]; labels: ToolLabels; limit?: number; filter?: boolean;
}) {
  const [cat, setCat] = useState("");
  const cats = [...new Set(tools.map((t) => t.kategori).filter(Boolean))];
  const list = (cat ? tools.filter((t) => t.kategori === cat) : tools).slice(0, limit);

  return (
    <>
      {filter && (
        <div className="toolbar">
          <div className="filters" role="group" aria-label="Filter kategori">
            {["", ...cats].map((c) => (
              <button key={c || "all"} className="filter" type="button" aria-pressed={cat === c} onClick={() => setCat(c)}>
                {c || labels.all}
              </button>
            ))}
          </div>
          <p className="mono-meta count" aria-live="polite">{list.length} {labels.count}</p>
        </div>
      )}
      <ul className="tool-list">
        {list.map((t, i) => (
          <li className="tool-row" key={`${t.nama}-${i}`}>
            <span className="tool-row__num">{String(i + 1).padStart(2, "0")}</span>
            <span className="logo-tile"><Icon name={t.logo || "sparkles"} /></span>
            <h3 className="tool-row__name">{t.nama}</h3>
            <span className="tool-row__cat">{t.kategori && <span className="chip chip--outline">{t.kategori}</span>}</span>
            <p className="tool-row__desc">{t.deskripsi}</p>
            <a className="tool-row__link" href={safeUrl(t.link)} target="_blank" rel="noopener">
              {t.label_link || labels.link} <span aria-hidden="true">→</span><span className="sr-only"> {t.nama}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
