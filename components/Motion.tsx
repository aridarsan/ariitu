"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll animations for every page.
 *
 * GSAP animates CSS variables (--m-o opacity, --m-y / --m-p offsets) that globals.css
 * turns into `opacity` and `translate`. That keeps the existing transforms (rotations,
 * hover lifts, the spinning badge) untouched.
 *
 * The <head> script sets <html data-motion> only when the visitor has not asked for
 * reduced motion; without it nothing is hidden or moved.
 */

// Blocks that rise in on their own.
export const REVEAL = [
  ".page-head__copy", ".section-head", ".toolbar", ".section-more", ".scroll-hint",
  ".cta-band__inner", ".collab__copy > *", ".split > *", ".service", ".footer__brand",
  ".footer__col", ".footer__bottom",
].join(",");

// Lists whose items rise in one after another.
export const GROUPS = [
  ".video-grid", ".tool-list", ".product-grid", ".steps", ".faq", ".prose",
  ".stats__inner", ".link-cards", ".checklist",
].join(",");

// Decorations that drift at their own speed while scrolling (px of travel each way).
const PARALLAX: [string, number][] = [
  [".hero__illo", 40],
  [".logo-card", 70],
  [".hero__art-sparkle", 110],
  [".hero__sparkle", 60],
  [".page-head__art", 50],
  [".collab__illo", 45],
  [".section-head__art img", 35],
];

const EASE = "power3.out";

export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const ctx = gsap.context(() => {});
    const refresh = () => ScrollTrigger.refresh();

    // Start once the browser is idle, i.e. after React has hydrated the page. Changing
    // inline styles earlier makes React report a hydration mismatch.
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;
    const handle = idle(() => ctx.add(() => {
      root.dataset.motionReady = "";
      if (!("motion" in root.dataset)) return;

      // Hero: plays once on load instead of on scroll.
      const hero = document.querySelector(".hero");
      if (hero) {
        gsap.timeline({ defaults: { ease: EASE } })
          .fromTo(hero.querySelectorAll(".hero__copy > *"), { "--m-o": 0, "--m-y": "40px" }, { "--m-o": 1, "--m-y": "0px", duration: 0.9, stagger: 0.08 })
          .fromTo(hero.querySelector(".hero__art"), { "--m-o": 0, "--m-y": "60px" }, { "--m-o": 1, "--m-y": "0px", duration: 1.1 }, 0.15);
      }

      const intro = { "--m-o": 0, "--m-y": "48px" };
      const shown = { "--m-o": 1, "--m-y": "0px", ease: EASE };

      gsap.utils.toArray<HTMLElement>(REVEAL).forEach((el) => {
        if (el.closest(".hero")) return;
        gsap.fromTo(el, intro, {
          ...shown, duration: 0.9,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>(GROUPS).forEach((list) => {
        const items = Array.from(list.children);
        if (!items.length) return;
        gsap.fromTo(items, intro, {
          ...shown, duration: 0.8, stagger: 0.09,
          scrollTrigger: { trigger: list, start: "top 88%", once: true },
        });
      });

      // Parallax only where there is room for it; on phones the art stacks under the text.
      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        for (const [selector, depth] of PARALLAX) {
          gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
            gsap.fromTo(el, { "--m-p": `${depth}px` }, {
              "--m-p": `${-depth}px`, ease: "none",
              scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
            });
          });
        }
      });

      // Images and fonts change the page height after the first layout.
      window.addEventListener("load", refresh, { once: true });
      document.fonts?.ready.then(refresh);
    }), { timeout: 500 });

    return () => {
      cancelIdle(handle);
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
