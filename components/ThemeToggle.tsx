"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Icon } from "./ui";

type Theme = "light" | "dark";

/** Runs before paint (inlined in <head>) so the page never flashes the wrong theme. */
export const THEME_SCRIPT = `(function(){var s=null;try{s=localStorage.getItem('theme')}catch(e){}var d=s?s==='dark':matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.dataset.theme=d?'dark':'light'})()`;

// The theme lives on <html data-theme>; watch it so the button always matches.
function subscribe(onChange: () => void) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function apply(next: Theme, persist: boolean) {
  document.documentElement.dataset.theme = next;
  if (persist) try { localStorage.setItem("theme", next); } catch {}
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => null);

  // Follow the OS until the visitor picks a theme themselves.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try { saved = localStorage.getItem("theme"); } catch {}
      if (!saved) apply(e.matches ? "dark" : "light", false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const dark = theme === "dark";
  return (
    <button
      className="theme-toggle" type="button" aria-pressed={dark}
      aria-label={dark ? "Mode terang" : "Mode gelap"}
      onClick={() => apply(dark ? "light" : "dark", true)}
    >
      <span className="theme-toggle__seg theme-toggle__seg--light"><Icon name="i-sun" /></span>
      <span className="theme-toggle__seg theme-toggle__seg--dark"><Icon name="i-moon" /></span>
    </button>
  );
}
