"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { individuals } from "@/lib/content";
import { riseIn } from "@/lib/motion";
import { PAGE_MQ, revealLines, usePageScene } from "@/lib/motion-pages";

export function Life() {
  const rootRef = useRef<HTMLElement>(null);
  const life = individuals.life;

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
      riseIn(el);
    });
  });

  return (
    <section ref={rootRef} className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        <p className="eyebrow mb-5 text-mint">{life.label}</p>
        <SplitHeading as="h2" text={life.title} accent="your story." accentClass="text-mint" className="max-w-4xl" />
        <div className="mt-10 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {life.items.map((item, index) => (
            <article key={item.title} data-rise="" className="glass min-w-0 rounded-[28px] p-7">
              <span className="font-serif text-4xl text-mint/25">0{index + 1}</span>
              <h3 className="mt-4 font-serif text-3xl leading-tight text-foam">
                {item.title}
              </h3>
              <p className="mt-4 leading-relaxed text-mist">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
