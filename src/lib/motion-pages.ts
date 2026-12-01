"use client";

import { useEffect, useLayoutEffect, useState, type RefObject } from "react";
import { gsap, MQ, ScrollTrigger } from "@/lib/motion";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { TextPlugin } from "gsap/TextPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, DrawSVGPlugin, MotionPathPlugin, TextPlugin);
}

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const PAGE_MQ = {
  motion: MQ.motion,
  desktop: MQ.desktop,
  mobile: MQ.mobile,
  reduced: MQ.reduced,
  any: "(prefers-reduced-motion: no-preference)",
};

export const tokens = {
  breath: { duration: 1.6, ease: "sine.inOut" },
  reveal: { duration: 1.1, ease: "expo.out", stagger: 0.08 },
  settle: { duration: 0.6, ease: "power3.out" },
  scrub: { soft: 0.8, firm: 0.6 },
};

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

type NetInfo = { deviceMemory?: number; connection?: { saveData?: boolean } };

/** True when the device is a poor fit for extra motion work (few cores, little memory, or data saver). */
export function useIsLowPower() {
  const [low, setLow] = useState(true);
  useEffect(() => {
    const nav = navigator as Navigator & NetInfo;
    const cores = navigator.hardwareConcurrency;
    const memory = nav.deviceMemory;
    const saveData = Boolean(nav.connection?.saveData);
    setLow((typeof cores === "number" && cores <= 4) || (typeof memory === "number" && memory <= 4) || saveData);
  }, []);
  return low;
}

export function formatCount(value: number, decimals = 0, locale = "en-IN", prefix = "", suffix = "") {
  const formatted = value.toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return `${prefix}${formatted}${suffix}`;
}

export type CountOptions = {
  from?: number;
  duration?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
};

/** Scroll-triggered number tween. Sets the final value immediately when motion is reduced. Returns a cleanup. */
export function countUp(el: HTMLElement, to: number, options: CountOptions = {}) {
  const { from = 0, duration = 1.6, decimals = 0, prefix = "", suffix = "", locale = "en-IN" } = options;
  const paint = (value: number) => {
    el.textContent = formatCount(value, decimals, locale, prefix, suffix);
  };
  if (typeof window === "undefined" || prefersReducedMotion()) {
    paint(to);
    return () => {};
  }
  const state = { n: from };
  const tween = gsap.to(state, {
    n: to,
    duration,
    ease: tokens.breath.ease,
    paused: true,
    onUpdate: () => paint(state.n),
  });
  const trigger = ScrollTrigger.create({
    trigger: el,
    start: "top 90%",
    once: true,
    onEnter: () => {
      state.n = from;
      paint(from);
      tween.play(0);
    },
  });
  return () => {
    trigger.kill();
    tween.kill();
  };
}

/**
 * Line-masked reveal for `[data-split]` headings. Accent words (`em[data-accent]`) settle in after the lines.
 * Call inside a `gsap.matchMedia` callback so `mm.revert()` restores the original text.
 */
export function revealLines(root: ParentNode, selector = "[data-split]") {
  if (typeof window === "undefined" || prefersReducedMotion()) return [] as SplitText[];
  const splits: SplitText[] = [];
  root.querySelectorAll<HTMLElement>(selector).forEach((el) => {
    if (!el.textContent?.trim()) return;
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true,
      aria: "auto",
      // Nested <em> must stay one node. deepSlice clones an empty copy when the accent's box is measured mid-wrap.
      deepSlice: false,
      ignore: "[data-accent]",
      onSplit(self) {
        el.querySelectorAll<HTMLElement>("[data-accent]").forEach((node) => {
          if (!node.textContent?.trim()) node.remove();
        });
        const accents = el.querySelectorAll<HTMLElement>("[data-accent]");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
        tl.from(self.lines, {
          yPercent: 105,
          duration: tokens.reveal.duration,
          ease: tokens.reveal.ease,
          stagger: tokens.reveal.stagger,
        });
        if (accents.length) {
          tl.set(accents, { opacity: 0, skewY: 3 }, 0);
          tl.to(
            accents,
            {
              opacity: 1,
              skewY: 0,
              duration: tokens.settle.duration,
              ease: tokens.settle.ease,
            },
            ">",
          );
        }
        return tl;
      },
    });
    splits.push(split);
  });
  return splits;
}

/** Same scope as `useScene`, plus a ScrollTrigger refresh once fonts and the window load are ready. */
export function usePageScene(ref: RefObject<HTMLElement | null>, build: (mm: gsap.MatchMedia, root: HTMLElement) => void) {
  useIso(() => {
    const root = ref.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    build(mm, root);
    let alive = true;
    const refresh = () => {
      if (alive) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh);
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    return () => {
      alive = false;
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);
}

export { gsap, ScrollTrigger };
