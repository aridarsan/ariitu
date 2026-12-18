import Link from "next/link";
import type { ReactNode } from "react";
import { SPRITE } from "@/lib/sprite";

const BRANDS: Record<string, string> = {
  openai: "b-openai", claude: "b-claude", gemini: "b-gemini", remotion: "b-remotion",
  hyperframes: "b-hyperframes", perplexity: "b-perplexity", notion: "b-notion", tiktok: "b-tiktok", instagram: "b-instagram",
};

/** Icon from the sprite: brand keys (openai, gemini, …) or line icons (megaphone, sparkles, …). */
export function Icon({ name, className }: { name: string; className?: string }) {
  const key = name.toLowerCase();
  const id = name.startsWith("i-") || name.startsWith("b-") ? name : BRANDS[key] ?? `i-${key}`;
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#${id}`} />
    </svg>
  );
}

export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPRITE }} />
  );
}

export const Arrow = () => <span aria-hidden="true">→</span>;

type BtnProps = {
  href: string;
  variant?: "primary" | "secondary" | "accent" | "on-accent";
  className?: string;
  tiktok?: boolean;
  children: ReactNode;
};

/** Button-styled link. External URLs open in a new tab; internal ones use client navigation. */
export function Btn({ href, variant = "primary", className = "", tiktok, children }: BtnProps) {
  const cls = `btn btn--${variant} ${className}`.trim();
  const inner = (
    <>
      {tiktok && <Icon name="b-tiktok" className="btn__icon" />}
      {children}
      <Arrow />
    </>
  );
  return /^https?:/i.test(href) ? (
    <a className={cls} href={href} target="_blank" rel="noopener">{inner}</a>
  ) : (
    <Link className={cls} href={href}>{inner}</Link>
  );
}

export function ThemedImg({ name, width, height, className = "" }: { name: string; width: number; height: number; className?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${className} theme-light-only`.trim()} src={`/assets/illustrations/${name}.svg`} alt="" width={width} height={height} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${className} theme-dark-only`.trim()} src={`/assets/illustrations/${name}-dark.svg`} alt="" width={width} height={height} />
    </>
  );
}
