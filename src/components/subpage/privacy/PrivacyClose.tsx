"use client";

import { useRef } from "react";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { Cta } from "@/components/PageBlocks";
import { featuresPage, privacyPage } from "@/lib/content";
import { PAGE_MQ, revealLines, usePageScene } from "@/lib/motion-pages";

export function PrivacyClose() {
  const rootRef = useRef<HTMLElement>(null);

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
    });
  });

  return (
    <section ref={rootRef} className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        <SplitHeading as="h2" text={privacyPage.controls.title} className="max-w-4xl" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{privacyPage.controls.body}</p>
        <Cta keys={featuresPage.ctas} />
      </div>
    </section>
  );
}
