"use client";

import { memo, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { about, individuals, pagesUi } from "@/lib/content";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { ShaderHero } from "@/components/subpage/ShaderHero";
import { Cta } from "@/components/PageBlocks";
import { PAGE_MQ, ScrollTrigger, gsap, prefersReducedMotion, revealLines, tokens, usePageScene } from "@/lib/motion-pages";
import { useTideCalm, TideCalmContext } from "@/components/subpage/individuals/BreatheCircle";
import { Voyage } from "@/components/subpage/individuals/Voyage";

const eyebrow = about.audiences.find((item) => item.title === "Tideways")?.title;

function HeroBackdrop() {
  const { calm } = useTideCalm();
  return (
    <>
      <div className="absolute inset-0">
        <ShaderHero preset="water" calm={calm} className="min-h-[100svh]" />
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[34%] z-[2] flex justify-center sm:top-[42%]">
        <div className={calm ? "tide-calm" : undefined}>
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-[78%] h-px w-[min(88vw,68rem)] -translate-x-1/2 bg-gradient-to-r from-transparent via-radiance/80 to-transparent"
            />
            <div className="tide-bob relative">
              <Image
                src="/teju/teju-ferry.webp"
                alt=""
                width={292}
                height={180}
                priority
                className="h-auto w-[220px] max-w-[70vw]"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[48%] bg-gradient-to-t from-deep via-deep/80 to-transparent" />
    </>
  );
}

function fadeHint(hint: HTMLElement) {
  ScrollTrigger.create({
    trigger: hint.closest("section"),
    start: "top top-=8",
    once: true,
    onEnter: () => {
      if (prefersReducedMotion()) gsap.set(hint, { autoAlpha: 0 });
      else gsap.to(hint, { autoAlpha: 0, duration: tokens.settle.duration, ease: tokens.settle.ease });
    },
  });
}

export const TidewaysHero = memo(function TidewaysHero() {
  const rootRef = useRef<HTMLElement>(null);

  usePageScene(rootRef, (mm, el) => {
    const hint = el.querySelector<HTMLElement>("[data-scroll-hint]");
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
      if (hint) fadeHint(hint);
    });
    mm.add(PAGE_MQ.reduced, () => {
      if (hint) fadeHint(hint);
    });
  });

  return (
    <section ref={rootRef} className="relative -mt-16 min-h-[100svh] overflow-hidden bg-deep text-foam md:-mt-20">
      <HeroBackdrop />
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-20 sm:px-5">
        {eyebrow ? <p className="eyebrow mb-5 text-mint">{eyebrow}</p> : null}
        <SplitHeading
          as="h1"
          text={individuals.title}
          accent="on your own terms."
          accentClass="text-radiance"
          className="max-w-4xl"
        />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{individuals.lede}</p>
      </div>
      <p data-scroll-hint="" className="eyebrow absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-mint">
        {pagesUi.scrollHint}
      </p>
    </section>
  );
});

const TidewaysClose = memo(function TidewaysClose() {
  const rootRef = useRef<HTMLElement>(null);
  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
    });
  });
  return (
    <section ref={rootRef} className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        <SplitHeading as="h2" text={individuals.pricing} className="max-w-4xl" />
        <Cta keys={individuals.ctas} />
      </div>
    </section>
  );
});

export function IndividualsExperience() {
  const [calm, setCalm] = useState(false);
  const value = useMemo(() => ({ calm, setCalm }), [calm]);
  return (
    <TideCalmContext.Provider value={value}>
      <TidewaysHero />
      <Voyage />
      <TidewaysClose />
    </TideCalmContext.Provider>
  );
}
