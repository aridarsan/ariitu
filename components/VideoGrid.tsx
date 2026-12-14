"use client";

import { useState } from "react";
import { compact, num, safeUrl, type Row } from "@/lib/format";

export type Video = Row & { id: string; cover: string };
export type VideoLabels = { caption: string; views: string; count: string; newest: string; popular: string };

const PLAY = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12.5-7.5L7 4.5Z" /></svg>
);
const COLORS = ["teal", "coral", "ink", "mint"];

function VideoCard({ v, labels }: { v: Video; labels: VideoLabels }) {
  const [playing, setPlaying] = useState(false);
  const color = COLORS.includes(v.warna) ? v.warna : "teal";
  const chip = color === "mint" ? "chip--dark" : "chip--mint";
  const url = safeUrl(v.link);
  const meta = <p className="mono-meta text-teal">TikTok · {compact(v.tayangan)} {labels.views}</p>;

  // A real video link (…/@akun/video/123): play button, TikTok cover, player loads on tap.
  if (v.id) {
    return (
      <article className={`video-card${playing ? " is-playing" : ""}`}>
        <div
          className={`video-card__thumb thumb--${color}${v.cover && !playing ? " has-cover" : ""}${playing ? " is-playing" : ""}`}
          style={v.cover && !playing ? { backgroundImage: `url("${v.cover.replace(/["\\]/g, "")}")` } : undefined}
        >
          {playing ? (
            <iframe
              src={`https://www.tiktok.com/player/v1/${v.id}?autoplay=1&rel=0`} title={v.judul}
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen
            />
          ) : (
            <>
              {v.durasi ? <span className={`chip ${chip}`}>{v.durasi}</span> : <span />}
              <div>
                <p className="video-card__cover">{v.judul}</p>
                <button className="video-card__play" type="button" aria-label={`Putar video: ${v.judul}`} onClick={() => setPlaying(true)}>
                  {PLAY}
                </button>
              </div>
            </>
          )}
        </div>
        <h3 className="video-card__title"><a href={url} target="_blank" rel="noopener">{v.judul}</a></h3>
        {meta}
      </article>
    );
  }

  // Only a profile link: the card opens TikTok.
  return (
    <a className="video-card" href={url} target="_blank" rel="noopener">
      <div className={`video-card__thumb thumb--${color}`}>
        {v.durasi ? <span className={`chip ${chip}`}>{v.durasi}</span> : <span />}
        <div>
          <p className="video-card__cover">{v.judul}</p>
          <span className="caption-box">{labels.caption}</span>
        </div>
      </div>
      <h3 className="video-card__title">{v.judul}</h3>
      {meta}
    </a>
  );
}

/** Home: a carousel of the first few. Konten page: every video, with sorting. */
export default function VideoGrid({ videos, labels, limit, all }: {
  videos: Video[]; labels: VideoLabels; limit?: number; all?: boolean;
}) {
  const [sort, setSort] = useState<"urutan" | "tayangan">("urutan");
  const list = sort === "tayangan" ? [...videos].sort((a, b) => num(b.tayangan) - num(a.tayangan)) : videos;

  const grid = (
    <div className={`video-grid${all ? " video-grid--all" : ""}`}>
      {list.slice(0, limit).map((v) => <VideoCard key={`${v.urutan}-${v.judul}`} v={v} labels={labels} />)}
    </div>
  );
  if (!all) return grid;

  return (
    <>
      <div className="toolbar">
        <p className="mono-meta count" aria-live="polite">{videos.length} {labels.count}</p>
        <div className="filters" role="group" aria-label="Urutkan video">
          <button className="filter" type="button" aria-pressed={sort === "urutan"} onClick={() => setSort("urutan")}>{labels.newest}</button>
          <button className="filter" type="button" aria-pressed={sort === "tayangan"} onClick={() => setSort("tayangan")}>{labels.popular}</button>
        </div>
      </div>
      {grid}
    </>
  );
}
