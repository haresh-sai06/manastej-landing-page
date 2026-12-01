"use client";

import { Fragment, useRef } from "react";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { therapists } from "@/lib/content";
import { PAGE_MQ, gsap, revealLines, tokens, usePageScene } from "@/lib/motion-pages";
import { dateline, nameplate } from "./model";

const ACCENT = "A clearer picture between sessions.";

export function Masthead() {
  const ref = useRef<HTMLElement>(null);

  usePageScene(ref, (mm, root) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(root);
      const line = root.querySelector<HTMLElement>("[data-dateline]");
      const rule = root.querySelector<HTMLElement>("[data-rule]");
      if (line) {
        gsap.from(line, {
          opacity: 0,
          duration: tokens.reveal.duration,
          ease: tokens.reveal.ease,
          scrollTrigger: { trigger: root, start: "top 90%", once: true },
        });
      }
      if (rule) {
        gsap.from(rule, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: tokens.reveal.duration,
          ease: tokens.reveal.ease,
          scrollTrigger: { trigger: root, start: "top 90%", once: true },
        });
      }
    });
  });

  return (
    <header ref={ref} className="relative -mt-16 flex min-h-[72svh] flex-col bg-deep px-4 pb-24 pt-28 sm:px-5 md:-mt-20 md:pt-32">
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col">
        <div className="th-nameplate">
          <p data-split="" className="th-name font-serif uppercase text-foam">
            {nameplate.map((word, index) => (
              <Fragment key={word}>
                {index > 0 ? <br /> : null}
                {word}
              </Fragment>
            ))}
          </p>
        </div>
        {dateline ? (
          <p data-dateline="" className="mt-4 font-mono text-sm tracking-[0.14em] text-mist">
            {dateline}
          </p>
        ) : null}
        <div data-rule="" className="mt-4 h-px w-full origin-left bg-mist/70" />
        <div className="mt-8 max-w-4xl">
          <SplitHeading as="h1" text={therapists.title} accent={ACCENT} accentClass="text-mint" />
          <p className="mt-6 max-w-xl text-lg text-mist">{therapists.lede}</p>
        </div>
      </div>
      <svg className="absolute bottom-0 left-0 h-16 w-full text-cream sm:h-20" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 46C180 78 320 18 520 38C740 60 860 12 1080 34C1240 50 1340 28 1440 42V80H0Z" />
      </svg>
    </header>
  );
}
