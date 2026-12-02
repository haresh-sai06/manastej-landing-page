"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { Cta } from "@/components/PageBlocks";
import { featuresPage, privacyPage } from "@/lib/content";
import { riseIn } from "@/lib/motion";
import { PAGE_MQ, revealLines, usePageScene } from "@/lib/motion-pages";

export function PrivacyClose() {
  const rootRef = useRef<HTMLElement>(null);

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
      riseIn(el);
    });
  });

  return (
    <section ref={rootRef} className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        <div className="grid gap-4 sm:grid-cols-3 sm:gap-5">
          {privacyPage.closeItems.map((item) => (
            <article key={item.title} data-rise="" className="glass min-w-0 rounded-[28px] p-7">
              <h3 className="font-serif text-3xl leading-tight text-foam">{item.title}</h3>
              <p className="mt-4 leading-relaxed text-mist">{item.body}</p>
            </article>
          ))}
        </div>
        <div className="mt-16 sm:mt-20">
          <SplitHeading as="h2" text={privacyPage.controls.title} className="max-w-4xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{privacyPage.controls.body}</p>
          <Cta keys={featuresPage.ctas} />
        </div>
      </div>
    </section>
  );
}
