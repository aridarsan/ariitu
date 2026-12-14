"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Arrow, Icon } from "./ui";
import ThemeToggle from "./ThemeToggle";

export type NavItem = { href: string; label: string };

export default function Header({ tagline, items, followLabel, tiktokUrl }: {
  tagline: ReactNode; items: NavItem[]; followLabel: string; tiktokUrl: string;
}) {
  const pathname = usePathname();
  // Remember which page the menu was opened on, so it closes by itself after navigating.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean | ((o: boolean) => boolean)) =>
    setOpenOn((typeof v === "function" ? v(open) : v) ? pathname : null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="nav" id="top">
      <div className="nav__inner">
        <Link className="brand" href="/" aria-label="ari itu, beranda">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="theme-light-only" src="/assets/logo/logo-ink.png" alt="" width={41} height={46} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="theme-dark-only" src="/assets/logo/logo-light.png" alt="" width={41} height={46} />
          <span className="brand__tag mono-chip">{tagline}</span>
        </Link>

        <nav className={`nav__links${open ? " is-open" : ""}`} id="nav-links" aria-label="Navigasi utama">
          {items.map((it) => (
            <Link key={it.href} href={it.href} aria-current={pathname === it.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {it.label}
            </Link>
          ))}
        </nav>

        <div className="nav__actions">
          <ThemeToggle />
          <a className="btn btn--primary nav__cta" href={tiktokUrl} target="_blank" rel="noopener">
            <Icon name="b-tiktok" className="btn__icon" />{followLabel}<Arrow />
          </a>
          <button
            className="nav__menu" type="button" aria-controls="nav-links"
            aria-expanded={open} aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name="i-menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
