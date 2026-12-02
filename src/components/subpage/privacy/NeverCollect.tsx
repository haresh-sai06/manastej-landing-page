"use client";

import { useRef } from "react";
import { privacyPage } from "@/lib/content";
import { PAGE_MQ, gsap, tokens, usePageScene } from "@/lib/motion-pages";
import { chipsFromNever } from "@/components/subpage/privacy/parse";

const PARTICLES = [
  { left: "12%", top: "30%" },
  { left: "28%", top: "62%" },
  { left: "46%", top: "18%" },
  { left: "63%", top: "70%" },
  { left: "78%", top: "36%" },
  { left: "90%", top: "58%" },
];

const used = privacyPage.sections[0];
const never = privacyPage.sections[1];
const chips = chipsFromNever(never.body);

function dissolve(tl: gsap.core.Timeline, root: HTMLElement, scrub: boolean) {
  const chipEls = root.querySelectorAll<HTMLElement>("[data-chip]");
  const check = root.querySelector<HTMLElement>("[data-check]");
  gsap.set(chipEls, { filter: "blur(0rem)" });
  chipEls.forEach((chip, index) => {
    const at = index * 0.18;
    tl.to(
      chip,
      {
        opacity: 0,
        y: -24,
        filter: "blur(0.4rem)",
        duration: scrub ? 0.45 : tokens.settle.duration,
        ease: scrub ? "none" : tokens.settle.ease,
      },
      at,
    );
    tl.fromTo(
      chip.querySelectorAll<HTMLElement>("[data-particle]"),
      { opacity: 0.8, y: 0 },
      {
        opacity: 0,
        y: -22,
        duration: scrub ? 0.4 : tokens.settle.duration,
        stagger: 0.02,
        ease: scrub ? "none" : tokens.settle.ease,
        immediateRender: false,
      },
      at,
    );
  });
  if (check) {
    tl.to(check, { opacity: 1, duration: scrub ? 0.3 : tokens.settle.duration, ease: scrub ? "none" : tokens.settle.ease }, ">-0.05");
  }
}

export function NeverCollect() {
  const rootRef = useRef<HTMLElement>(null);

  usePageScene(rootRef, (mm, el) => {
    const stage = el.querySelector<HTMLElement>("[data-stage]");
    if (!stage) return;

    mm.add(PAGE_MQ.desktop, () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          // ScrollTrigger treats "+=120vh" as 120px. Percent is of the scroller.
          end: "+=120%",
          pin: true,
          scrub: tokens.scrub.firm,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      dissolve(tl, el, true);
    });

    mm.add(PAGE_MQ.mobile, () => {
      const tl = gsap.timeline({
        delay: 0.35,
        scrollTrigger: { trigger: stage, start: "top 75%", once: true },
      });
      dissolve(tl, el, false);
    });
  });

  return (
    <section ref={rootRef} className="relative">
      <div data-stage="" className="mx-auto flex min-h-[100svh] max-w-6xl items-center px-4 py-24 sm:px-5">
        <div className="grid w-full items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <article className="glass rounded-[28px] p-7">
            <h2 className="font-serif text-3xl leading-tight text-foam sm:text-4xl">{used.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">{used.body}</p>
          </article>
          <div>
            <h2 className="font-serif text-3xl leading-tight text-foam sm:text-4xl">{never.title}</h2>
            <div className="relative mt-6 min-h-48">
              <ul className="flex flex-wrap gap-2" aria-label={never.title}>
                {chips.map((chip) => (
                  <li key={chip} data-chip="" className="relative">
                    <span className="inline-flex min-h-11 items-center rounded-full border border-white/15 bg-white/5 px-4 text-sm text-foam">
                      {chip}
                    </span>
                    {PARTICLES.map((spot, index) => (
                      <span
                        key={index}
                        data-particle=""
                        aria-hidden="true"
                        className="pointer-events-none absolute h-1 w-1 rounded-full bg-mint opacity-0"
                        style={{ left: spot.left, top: spot.top }}
                      />
                    ))}
                  </li>
                ))}
              </ul>
              <div data-check="" className="pointer-events-none absolute inset-0 flex items-center opacity-0" aria-hidden="true">
                <span className="h-px flex-1 bg-mint/40" />
                <svg viewBox="0 0 24 24" className="mx-3 h-6 w-6 text-mint">
                  <path d="M5 12.5 9.2 17 19 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="h-px flex-1 bg-mint/40" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
