"use client";

import { useRef, type MouseEvent, type PointerEvent } from "react";
import { FeatureArt } from "@/components/FeatureArt";
import { Cta } from "@/components/PageBlocks";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { SignatureGlyph, artFor } from "@/components/subpage/features/SignatureGlyph";
import { featuresPage } from "@/lib/content";
import { PAGE_MQ, revealLines, usePageScene } from "@/lib/motion-pages";

const HOVER_DELAY = 110;
const hoverTimers = new WeakMap<HTMLDetailsElement, number>();

/** Hover opens a row (mouse only, motion allowed). Touch, keyboard and click keep the native toggle. */
function canHoverOpen(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function hoverEnter(event: PointerEvent<HTMLDetailsElement>) {
  if (!canHoverOpen(event)) return;
  const el = event.currentTarget;
  if (el.open) return;
  const timer = window.setTimeout(() => {
    hoverTimers.delete(el);
    if (!el.open && el.matches(":hover")) {
      el.dataset.hover = "1";
      el.open = true;
    }
  }, HOVER_DELAY);
  hoverTimers.set(el, timer);
}

function hoverLeave(event: PointerEvent<HTMLDetailsElement>) {
  const el = event.currentTarget;
  const timer = hoverTimers.get(el);
  if (timer !== undefined) {
    window.clearTimeout(timer);
    hoverTimers.delete(el);
  }
  if (el.dataset.hover === "1") {
    delete el.dataset.hover;
    el.open = false;
  }
}

/** A click on a row that hover opened pins it open; a click on a pinned row closes it. Otherwise native toggle. */
function summaryClick(event: MouseEvent<HTMLElement>) {
  const el = event.currentTarget.parentElement as HTMLDetailsElement | null;
  if (!el) return;
  if (el.dataset.hover === "1") {
    event.preventDefault();
    delete el.dataset.hover;
  }
}

const ALSO = ["Private burnout radar", "Clinical Ledger", "Teju's garden"] as const;

export function Chapters() {
  const rootRef = useRef<HTMLDivElement>(null);

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.any, () => {
      revealLines(el);
    });
  });

  let row = 0;

  return (
    <div ref={rootRef}>
      {featuresPage.groups.map((group) => (
        <section key={group.id} id={group.id} className="relative">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
            <SplitHeading as="h2" text={group.title} className="max-w-4xl" />
            <div className="mt-8 border-t border-white/10 sm:mt-10">
              {group.items.map((item) => {
                const art = row % 5;
                row += 1;
                return (
                  <details key={item.title} className="feat-row border-b border-white/10" onPointerEnter={hoverEnter} onPointerLeave={hoverLeave}>
                    <summary onClick={summaryClick} className="flex min-h-11 cursor-pointer items-center gap-4 py-4 sm:py-5">
                      <span data-split className="min-w-0 flex-1 font-serif text-3xl leading-[1.05] text-balance lg:text-5xl">
                        {item.title}
                      </span>
                      <span aria-hidden="true" className="feat-plus grid h-11 w-11 shrink-0 place-items-center font-serif text-3xl leading-none">
                        +
                      </span>
                    </summary>
                    <div className="feat-panel">
                      <div className="feat-panel-inner">
                        <div className="feat-body grid items-center gap-6 pb-6 lg:grid-cols-[minmax(0,1fr)_200px] lg:pb-8">
                          <p className="max-w-2xl text-base leading-relaxed sm:text-lg">{item.body}</p>
                          <div className="relative hidden h-[120px] lg:block" aria-hidden="true">
                            <FeatureArt i={art} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 pb-16 sm:px-5 sm:pb-20 lg:pb-24">
          <div className="grid gap-4 md:grid-cols-3 md:gap-5">
            {ALSO.map((title, index) => {
              const item = featuresPage.signature.find((entry) => entry.title === title);
              const art = artFor(title);
              if (!item || !art) return null;
              return (
                <article key={title} className="glass min-w-0 rounded-[28px] p-7">
                  <SignatureGlyph name={art} className="h-10 w-10" />
                  <div className="relative mt-4 h-[120px]" aria-hidden="true">
                    <FeatureArt i={index} />
                  </div>
                  <h3 className="mt-4 font-serif text-3xl leading-tight text-foam">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-mist">{item.body}</p>
                </article>
              );
            })}
          </div>
          <Cta keys={featuresPage.ctas} />
        </div>
      </section>
    </div>
  );
}
