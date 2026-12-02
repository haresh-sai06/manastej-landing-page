"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion, tokens } from "@/lib/motion-pages";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function isModifiedClick(event: MouseEvent) {
  return event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
}

function routeOf(url: URL) {
  const path = url.pathname.replace(/\/+$/, "") || "/";
  return `${path}${url.search}`;
}

export function TideWipe() {
  const panelRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<"enter" | "exit">("enter");
  const hrefRef = useRef<string | null>(null);
  const busyRef = useRef(false);
  const [present, setPresent] = useState(true);
  const [play, setPlay] = useState(0);

  useIso(() => {
    if (!present) return;
    const el = panelRef.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      setPresent(false);
      return;
    }
    if (modeRef.current === "enter" && !document.documentElement.classList.contains("js-motion")) {
      setPresent(false);
      return;
    }

    let cancelled = false;
    const fallback = window.setTimeout(() => {
      if (cancelled) return;
      if (modeRef.current === "exit" && hrefRef.current) {
        window.location.assign(hrefRef.current);
        return;
      }
      setPresent(false);
    }, 2500);

    const ctx = gsap.context(() => {
      if (modeRef.current === "exit") {
        const mark = el.querySelector<HTMLElement>("[data-tide-mark]");
        if (mark) gsap.set(mark, { scale: 1, opacity: 1 });
        gsap.fromTo(
          el,
          { yPercent: 140 },
          {
            yPercent: 0,
            duration: 0.7,
            ease: "power3.inOut",
            overwrite: true,
            onComplete: () => {
              if (!cancelled && hrefRef.current) window.location.assign(hrefRef.current);
            },
          },
        );
        return;
      }

      const mark = el.querySelector<HTMLElement>("[data-tide-mark]");
      if (mark) {
        gsap.fromTo(
          mark,
          { scale: 0.82, opacity: 0.55 },
          {
            scale: 1,
            opacity: 1,
            duration: tokens.breath.duration / 2,
            ease: tokens.breath.ease,
            yoyo: true,
            repeat: 1,
          },
        );
      }
      gsap.fromTo(
        el,
        { yPercent: 0 },
        {
          yPercent: -140,
          duration: 0.9,
          ease: "power3.inOut",
          overwrite: true,
          onComplete: () => {
            if (!cancelled) setPresent(false);
          },
        },
      );
    }, el);

    return () => {
      cancelled = true;
      window.clearTimeout(fallback);
      ctx.revert();
    };
  }, [present, play]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (prefersReducedMotion()) return;
      if (event.defaultPrevented || isModifiedClick(event)) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const target = anchor.getAttribute("target");
      if (target && target.toLowerCase() !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      const raw = anchor.getAttribute("href");
      if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) return;
      let url: URL;
      try {
        url = new URL(raw, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      if (routeOf(url) === routeOf(new URL(window.location.href))) return;

      event.preventDefault();
      hrefRef.current = url.href;
      if (busyRef.current) return;
      busyRef.current = true;
      modeRef.current = "exit";
      setPresent(true);
      setPlay((n) => n + 1);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!present) return null;

  return (
    <div ref={panelRef} data-tide="" className="tide-panel" aria-hidden="true">
      <svg className="tide-wave" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path
          fill="#0a211e"
          d="M0,34 C160,62 300,10 460,34 C620,58 760,12 920,34 C1080,56 1240,16 1440,34 L1440,80 L0,80 Z"
        />
      </svg>
      <span data-tide-mark="" className="grid place-items-center">
        <Image src="/manastej-mark.webp" alt="" width={72} height={55} priority />
      </span>
    </div>
  );
}
