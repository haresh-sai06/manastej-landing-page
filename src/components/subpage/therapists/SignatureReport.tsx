"use client";

import { useEffect, useRef, useState } from "react";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { pagesUi } from "@/lib/content";
import { PAGE_MQ, gsap, prefersReducedMotion, tokens, usePageScene } from "@/lib/motion-pages";
import { SIGNATURE_PATH, soapLetters } from "./model";

const BAR_WIDTHS = [
  ["86%", "62%"],
  ["74%", "48%"],
  ["90%", "55%"],
  ["68%", "40%"],
];

export function SignatureReport() {
  const ref = useRef<HTMLElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const signedRef = useRef(false);
  const [signed, setSigned] = useState(false);

  function commitSigned(on: boolean) {
    if (signedRef.current === on) return;
    signedRef.current = on;
    setSigned(on);
  }

  usePageScene(ref, (mm, root) => {
    const path = root.querySelector<SVGPathElement>("[data-sign]");
    const stamp = root.querySelector<HTMLButtonElement>("[data-stamp]");

    const watch = (tl: gsap.core.Timeline) => {
      tl.eventCallback("onUpdate", () => {
        commitSigned(tl.progress() > 0.82);
      });
    };

    const build = (scrub: boolean) => {
      if (!path || !stamp) return;
      gsap.set(path, { drawSVG: "0%" });
      gsap.set(stamp, { transformOrigin: "50% 50%" });
      const tl = gsap.timeline({
        scrollTrigger: scrub
          ? { trigger: root, start: "top 75%", end: "bottom 45%", scrub: tokens.scrub.firm }
          : { trigger: root, start: "top 80%", once: true },
      });
      tl.to(path, { drawSVG: "100%", duration: 1, ease: "none" });
      tl.to(stamp, {
        keyframes: [
          { scale: 1.06, rotation: -8, duration: 0.45, ease: tokens.settle.ease },
          { scale: 1, rotation: -8, duration: 0.15, ease: tokens.settle.ease },
        ],
      });
      watch(tl);
      tlRef.current = tl;
      return () => {
        tlRef.current = null;
      };
    };

    mm.add(PAGE_MQ.desktop, () => build(true));
    mm.add(PAGE_MQ.mobile, () => build(false));
    mm.add(PAGE_MQ.reduced, () => {
      if (path) gsap.set(path, { drawSVG: "100%" });
      if (stamp) gsap.set(stamp, { scale: 1, rotation: -8, transformOrigin: "50% 50%" });
      commitSigned(true);
    });
  });

  useEffect(() => {
    if (prefersReducedMotion()) commitSigned(true);
  }, []);

  function signNow() {
    const tl = tlRef.current;
    const path = ref.current?.querySelector<SVGPathElement>("[data-sign]");
    if (!tl) {
      if (path) gsap.set(path, { drawSVG: "100%" });
      commitSigned(true);
      return;
    }
    tl.scrollTrigger?.disable(false);
    gsap.to(tl, {
      progress: 1,
      duration: tokens.settle.duration,
      ease: tokens.settle.ease,
      overwrite: true,
    });
  }

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 pb-16 sm:px-5 sm:pb-20">
      <article className="th-sheet mx-auto max-w-xl p-5 sm:p-7">
        <IllustrativeTag tone="paper" />
        <div className="mt-6 grid grid-cols-4 gap-2">
          {soapLetters.map((letter, index) => (
            <div key={letter} className="rounded-t-2xl border border-ink/10 bg-white px-2 pt-2 pb-3">
              <span className="font-mono text-xs tracking-[0.18em] text-ink">{letter}</span>
              <div className="mt-3 space-y-1.5" aria-hidden="true">
                {(BAR_WIDTHS[index] ?? BAR_WIDTHS[0]).map((width) => (
                  <span key={width} className="block h-1.5 rounded-full bg-ink/15" style={{ width }} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="relative mt-8">
          <svg className="h-20 w-full" viewBox="0 0 320 84" fill="none" aria-hidden="true">
            <path data-sign="" d={SIGNATURE_PATH} stroke="#051311" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
          <div className="h-px w-full bg-ink/20" />
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              data-stamp=""
              aria-pressed={signed}
              onClick={signNow}
              className={`th-stamp grid h-32 w-32 place-items-center rounded-full border-2 px-3 text-center text-[0.68rem] font-semibold uppercase leading-tight tracking-[0.12em] text-ink ${
                signed ? "is-signed border-radiance bg-radiance" : "border-ink/30 bg-white"
              }`}
            >
              {pagesUi.signed}
            </button>
          </div>
        </div>
      </article>
    </section>
  );
}
