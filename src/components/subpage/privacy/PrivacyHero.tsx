"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { checks, pagesUi, privacyPage } from "@/lib/content";
import {
  PAGE_MQ,
  formatCount,
  gsap,
  prefersReducedMotion,
  revealLines,
  tokens,
  usePageScene,
} from "@/lib/motion-pages";

import "@liquidglassjs/core/css";

if (typeof window !== "undefined") gsap.registerPlugin(MotionPathPlugin);

const GROUPS = [9, 3, 12, 8, 2, 10];
const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type GlassHandle = {
  setPos: (x: number, y: number) => void;
  setSize: (w: number, h: number) => void;
  reconfigure?: (patch: { radius?: number }) => void;
  dispose: () => void;
};

type Box = { left: number; top: number; right: number; bottom: number; cx: number; cy: number; n: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

function groupAt(boxes: Box[], x: number, y: number) {
  for (let i = boxes.length - 1; i >= 0; i -= 1) {
    const box = boxes[i];
    if (x >= box.left && x <= box.right && y >= box.top && y <= box.bottom) return box;
  }
  return null;
}

export function PrivacyHero() {
  const rootRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const hidRef = useRef<HTMLSpanElement>(null);

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
      const dots = el.querySelectorAll<HTMLElement>(".person-dot");
      const count = Math.max(dots.length, 1);
      const each = Math.min(tokens.reveal.stagger, tokens.reveal.duration / count);
      gsap.from(dots, {
        scale: 0,
        opacity: 0,
        duration: tokens.reveal.duration,
        ease: tokens.reveal.ease,
        stagger: { each, from: "random" },
      });
      const lens = el.querySelector<HTMLElement>("[data-lens]");
      if (lens) {
        gsap.fromTo(
          lens,
          { opacity: 0 },
          {
            opacity: 1,
            duration: tokens.reveal.duration,
            ease: tokens.reveal.ease,
            delay: each * Math.max(count - 1, 0) + 0.15,
          },
        );
      }
    });
  });

  useIso(() => {
    const stage = stageRef.current;
    const target = targetRef.current;
    const lens = lensRef.current;
    const host = hostRef.current;
    const veil = veilRef.current;
    const numEl = numRef.current;
    const hidEl = hidRef.current;
    if (!stage || !target || !lens || !host || !veil || !numEl || !hidEl) return;

    const reduced = prefersReducedMotion();
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pos = { x: 0, y: 0 };
    const ghost = { x: 0, y: 0 };
    let boxes: Box[] = [];
    let bounds = { w: 0, h: 0 };
    let lensPx = 180;
    let glass: GlassHandle | null = null;
    let fallback = false;
    let drift: gsap.core.Tween | null = null;
    let numTween: gsap.core.Tween | null = null;
    let shown: number | "hidden" = "hidden";
    let touching = false;
    let hot = true;
    let resumeTimer = 0;
    let pending: { clientX: number; clientY: number } | null = null;
    let painted = "";
    let sized = 0;
    let alive = true;

    const xTo = gsap.quickTo(pos, "x", { duration: reduced ? 0 : 0.4, ease: tokens.settle.ease });
    const yTo = gsap.quickTo(pos, "y", { duration: reduced ? 0 : 0.4, ease: tokens.settle.ease });

    // Keep the centre over the field, including groups that sit near the edge.
    const clampCenter = (x: number, y: number) => ({
      x: clamp(x, 8, bounds.w - 8),
      y: clamp(y, 8, bounds.h - 8),
    });

    const paintReadout = (n: number | null) => {
      const next = n != null && n >= 8 ? n : null;
      lens.dataset.showing = next == null ? "hidden" : String(next);
      if (next == null) {
        if (shown === "hidden") return;
        shown = "hidden";
        numTween?.kill();
        numEl.hidden = true;
        hidEl.hidden = false;
        return;
      }
      hidEl.hidden = true;
      numEl.hidden = false;
      if (shown === next) return;
      const from = typeof shown === "number" ? shown : next;
      shown = next;
      numTween?.kill();
      if (reduced || from === next) {
        numEl.textContent = formatCount(next, 0);
        return;
      }
      const state = { v: from };
      numTween = gsap.to(state, {
        v: next,
        duration: tokens.settle.duration,
        ease: tokens.settle.ease,
        onUpdate: () => {
          numEl.textContent = formatCount(Math.round(state.v), 0);
        },
      });
    };

    const paint = () => {
      const key = `${Math.round(pos.x)}:${Math.round(pos.y)}:${fallback ? 1 : 0}`;
      const half = lensPx / 2;
      if (key !== painted) {
        painted = key;
        lens.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
        if (!fallback) {
          try {
            glass?.setPos(pos.x - half, pos.y - half);
          } catch {
            enableFallback();
          }
        } else {
          const radius = lensPx * 0.46;
          const mask = `radial-gradient(circle at ${pos.x}px ${pos.y}px, transparent ${radius * 0.72}px, #000 ${radius}px)`;
          veil.style.maskImage = mask;
          veil.style.setProperty("-webkit-mask-image", mask);
        }
      }
      const hit = groupAt(boxes, pos.x, pos.y);
      paintReadout(hit ? hit.n : null);
    };

    const place = (x: number, y: number, immediate = false) => {
      const next = clampCenter(x, y);
      if (immediate || reduced) {
        pos.x = next.x;
        pos.y = next.y;
        paint();
        return;
      }
      xTo(next.x);
      yTo(next.y);
    };

    function enableFallback() {
      if (fallback || !target || !veil) return;
      fallback = true;
      try {
        glass?.dispose();
      } catch {
        /* the filter never attached */
      }
      glass = null;
      target.style.filter = "";
      target.style.removeProperty("-webkit-filter");
      if (!veil.firstChild) {
        const clone = target.cloneNode(true) as HTMLElement;
        clone.querySelectorAll<HTMLElement>("[id]").forEach((node) => node.removeAttribute("id"));
        clone.querySelectorAll<HTMLElement>(".person-dot").forEach((dot) => {
          dot.style.transform = "";
          dot.style.opacity = "";
        });
        veil.appendChild(clone);
      }
      veil.classList.remove("hidden");
      veil.style.filter = "blur(8px)";
      painted = "";
      paint();
    }

    const measure = () => {
      const nextSize = Math.round(lens.offsetWidth || 180);
      const sizeChanged = nextSize !== sized;
      lensPx = nextSize;
      sized = nextSize;
      bounds = { w: stage.clientWidth, h: stage.clientHeight };
      const origin = stage.getBoundingClientRect();
      boxes = Array.from(target.querySelectorAll<HTMLElement>("[data-group]")).map((el) => {
        const rect = el.getBoundingClientRect();
        const left = rect.left - origin.left;
        const top = rect.top - origin.top;
        return {
          left,
          top,
          right: left + rect.width,
          bottom: top + rect.height,
          cx: left + rect.width / 2,
          cy: top + rect.height / 2,
          n: Number(el.dataset.size || "0"),
        };
      });
      if (!sizeChanged) return;
      try {
        glass?.setSize(lensPx, lensPx);
        glass?.reconfigure?.({ radius: lensPx / 2 });
      } catch {
        enableFallback();
      }
    };

    const rebuildDrift = () => {
      drift?.kill();
      drift = null;
      if (fine || reduced) return;
      const pts = boxes.map((box) => ({ x: box.cx, y: box.cy }));
      if (pts.length < 2) return;
      ghost.x = pts[0].x;
      ghost.y = pts[0].y;
      drift = gsap.to(ghost, {
        motionPath: { path: [...pts, pts[0]], curviness: 1.15 },
        duration: 28,
        repeat: -1,
        ease: "none",
      });
    };

    lens.style.left = "0px";
    lens.style.top = "0px";
    lens.dataset.ready = "1";
    measure();
    const home = boxes.find((box) => box.n >= 8) ?? boxes[0];
    if (home) place(home.cx, home.cy, true);
    rebuildDrift();

    const queuePointer = (event: PointerEvent) => {
      pending = { clientX: event.clientX, clientY: event.clientY };
    };

    const onMove = (event: PointerEvent) => {
      if (reduced) return;
      if (!fine && !touching) return;
      queuePointer(event);
    };
    const onDown = (event: PointerEvent) => {
      if (reduced) return;
      if (fine) {
        queuePointer(event);
        return;
      }
      touching = true;
      drift?.pause();
      window.clearTimeout(resumeTimer);
      queuePointer(event);
    };
    const onUp = () => {
      if (!touching) return;
      touching = false;
      resumeTimer = window.setTimeout(() => {
        if (!touching) drift?.play();
      }, 700);
    };

    // GSAP's ticker is the rAF loop. Read the stage rect before writing the lens transform.
    const onTick = () => {
      if (!alive || !hot || reduced) return;
      if (pending) {
        const rect = stage.getBoundingClientRect();
        const point = pending;
        pending = null;
        place(point.clientX - rect.left, point.clientY - rect.top);
      } else if (!fine && drift && !touching) {
        place(ghost.x, ghost.y);
      }
      paint();
    };

    if (!reduced) gsap.ticker.add(onTick);

    stage.addEventListener("pointermove", onMove, { passive: true });
    stage.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });

    const resize = () => {
      measure();
      rebuildDrift();
      if (reduced || !fine) {
        const nextHome = boxes.find((box) => box.n >= 8) ?? boxes[0];
        if (reduced && nextHome) place(nextHome.cx, nextHome.cy, true);
      }
      paint();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    const visibility = new IntersectionObserver(([entry]) => {
      hot = entry.isIntersecting;
      if (hot) drift?.play();
      else drift?.pause();
    });
    visibility.observe(stage);

    void (async () => {
      try {
        const mod = await import("@liquidglassjs/core");
        if (!alive || fallback) return;
        if (typeof mod.mountGlassLens !== "function") {
          enableFallback();
          return;
        }
        glass = mod.mountGlassLens({
          target,
          host,
          lensW: lensPx,
          lensH: lensPx,
          radius: lensPx / 2,
          depth: 7,
          strength: 16,
          chroma: 0.18,
          blur: 0,
          profile: "circle",
        });
        painted = "";
        paint();
        window.setTimeout(() => {
          if (!alive || fallback) return;
          const filter = target.style.filter || "";
          if (!filter.includes("url(")) enableFallback();
        }, 900);
      } catch {
        if (alive) enableFallback();
      }
    })();

    return () => {
      alive = false;
      window.clearTimeout(resumeTimer);
      gsap.ticker.remove(onTick);
      drift?.kill();
      numTween?.kill();
      gsap.killTweensOf(pos);
      observer.disconnect();
      visibility.disconnect();
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      try {
        glass?.dispose();
      } catch {
        /* already gone */
      }
    };
  }, []);

  return (
    <section ref={rootRef} className="relative -mt-16 min-h-[100svh] overflow-hidden bg-ink text-foam md:-mt-20">
      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 py-24 sm:px-5">
        <p className="eyebrow mb-5 text-mint">{checks.label}</p>
        <SplitHeading as="h1" text={privacyPage.title} accent="Never you." accentClass="text-radiance" className="max-w-4xl" />
        <figure className="mt-10 sm:mt-14">
          <div className="overflow-hidden rounded-[28px] bg-pine/50 p-3 ring-1 ring-mist/15 sm:p-5">
            <div ref={stageRef} className="relative touch-pan-y">
              <div ref={targetRef} className="grid grid-cols-2 gap-2.5 py-16 sm:grid-cols-3 sm:gap-3 sm:py-24">
                {GROUPS.map((n, index) => (
                  <div key={index} data-group="" data-size={n} className="relative h-full rounded-2xl bg-ink/60 p-3">
                    <div className={n < 8 ? "blur-[6px]" : undefined}>
                      <div className="flex flex-wrap gap-1.5">
                        {Array.from({ length: n }, (_, dot) => (
                          <span key={dot} className="person-dot block h-3 w-3 rounded-full bg-mint" />
                        ))}
                      </div>
                    </div>
                    {n < 8 && (
                      <span className="absolute inset-0 grid place-items-center text-[10px] font-semibold uppercase tracking-widest text-mist">
                        {pagesUi.hidden}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div ref={veilRef} className="pointer-events-none absolute inset-0 z-10 hidden" aria-hidden="true" />
              <div ref={hostRef} className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true" />
              <div
                ref={lensRef}
                data-lens=""
                data-showing="hidden"
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 z-20 h-[140px] w-[140px] md:h-[180px] md:w-[180px]"
              >
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "linear-gradient(180deg, rgba(255,255,255,.16), rgba(255,255,255,.03))",
                    boxShadow:
                      "inset 0 0 0 1.5px rgba(255,255,255,.42), inset 0 1px 0 rgba(255,255,255,.7), 0 18px 44px -22px rgba(0,0,0,.7)",
                    backdropFilter: "blur(0px)",
                    WebkitBackdropFilter: "blur(0px)",
                  }}
                />
                <div className="absolute inset-0 grid place-items-center">
                  <span ref={numRef} hidden className="relative rounded-full bg-ink/60 px-3 py-1 font-serif text-4xl leading-none text-foam sm:text-5xl" />
                  <span ref={hidRef} className="relative rounded-full bg-ink/60 px-3 py-1 eyebrow text-mist">
                    {pagesUi.hidden}
                  </span>
                </div>
              </div>
            </div>
          </div>
          <figcaption className="mt-5 flex flex-wrap items-center gap-3 text-sm leading-relaxed text-mist">
            <IllustrativeTag />
            <span>{privacyPage.who[2][1]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
