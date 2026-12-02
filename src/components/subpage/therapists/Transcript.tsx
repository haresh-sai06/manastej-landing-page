"use client";

import { useRef, useState } from "react";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { pagesUi, therapists } from "@/lib/content";
import { PAGE_MQ, gsap, tokens, usePageScene } from "@/lib/motion-pages";
import { KeepRemove, type NoteState } from "./KeepRemove";
import { BAR_LINES, LINE_TIMES, languages, markedNotes } from "./model";

function cycle(list: string[], index: number) {
  if (!list.length) return "";
  return list[index % list.length];
}

export function Transcript() {
  const ref = useRef<HTMLElement>(null);
  const [notes, setNotes] = useState<NoteState[]>(() => markedNotes.map(() => "idle"));

  usePageScene(ref, (mm, root) => {
    const bars = root.querySelectorAll<HTMLElement>("[data-bar]");
    const markers = root.querySelectorAll<HTMLElement>("[data-marker]");
    const asides = root.querySelectorAll<HTMLElement>("[data-note]");

    const play = (scrub: boolean) => {
      const trigger = root.querySelector(".th-sheet") ?? root;
      gsap.set(bars, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(markers, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(asides, { opacity: 0, scale: 0.9, rotation: -2, transformOrigin: "left center" });
      const tl = gsap.timeline({
        scrollTrigger: scrub
          ? { trigger, start: "top 82%", end: "bottom 92%", scrub: tokens.scrub.soft }
          : { trigger, start: "top 85%", once: true },
      });
      tl.to(bars, { scaleX: 1, ease: "power2.out", stagger: 0.045, duration: scrub ? 0.35 : 0.55 }, 0);
      tl.to(markers, { scaleX: 1, ease: "power2.out", stagger: 0.12, duration: 0.4 }, 0.2);
      tl.to(
        asides,
        { opacity: 1, scale: 1, rotation: 0, ease: tokens.settle.ease, duration: tokens.settle.duration, stagger: 0.1 },
        0.35,
      );
    };

    mm.add(PAGE_MQ.desktop, () => {
      play(true);
    });
    mm.add(PAGE_MQ.mobile, () => {
      play(false);
    });
    mm.add(PAGE_MQ.reduced, () => {
      gsap.set(bars, { scaleX: 1, transformOrigin: "left center" });
      gsap.set(markers, { scaleX: 1, transformOrigin: "left center" });
      gsap.set(asides, { opacity: 1, scale: 1, rotation: 0, clearProps: "transform" });
    });
  });

  const kept = notes.filter((note) => note === "keep").length;
  const removed = notes.filter((note) => note === "remove").length;

  function toggle(index: number, next: "keep" | "remove") {
    setNotes((curr) => curr.map((item, i) => (i === index ? (item === next ? "idle" : next) : item)));
  }

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
      <div className="lg:grid lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:items-start lg:gap-12">
        <p className="max-w-sm font-serif text-2xl leading-snug text-ink sm:text-3xl lg:sticky lg:top-28">
          {therapists.points[0]}
        </p>
        <div className="mt-8 min-w-0 lg:mt-0">
          <article className="th-sheet p-4 sm:p-6 lg:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <IllustrativeTag tone="paper" />
              <p data-counter="" className="font-mono text-sm tabular-nums tracking-[0.16em] text-ink" aria-live="polite">
                <span className="sr-only">
                  {pagesUi.keep} {kept}. {pagesUi.remove} {removed}.
                </span>
                <span aria-hidden="true">
                  {kept} / {notes.length}
                </span>
              </p>
            </div>
            <ol className="m-0 list-none p-0">
              {BAR_LINES.map((widths, index) => {
                const markAt = markedNotes.findIndex((item) => item.line === index);
                const markedLine = markAt >= 0;
                const state = markedLine ? notes[markAt] : "idle";
                const word = markedLine ? markedNotes[markAt].word : "";
                const stateClass = state === "keep" ? "is-keep" : state === "remove" ? "is-remove" : "";
                return (
                  <li
                    key={LINE_TIMES[index]}
                    className={`th-line border-b border-ink/10 py-3 ${index >= 6 ? "max-md:hidden" : ""} ${
                      markedLine ? "md:grid md:grid-cols-[minmax(0,1fr)_8.75rem] md:items-center md:gap-x-4" : ""
                    } ${stateClass}`}
                  >
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3 md:col-start-1">
                      <span className="w-[4.6rem] shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-ink">
                        {cycle(languages, index)}
                      </span>
                      <span className="w-11 shrink-0 font-mono text-[0.65rem] tabular-nums text-ink">{LINE_TIMES[index]}</span>
                      <span className="th-bars relative flex h-8 min-w-0 flex-1 items-center gap-1.5">
                        {markedLine ? (
                          <span data-marker="" className="absolute top-[30%] left-0 z-0 h-[40%] w-full origin-left bg-radiance/60" />
                        ) : null}
                        {widths.map((width, bar) => (
                          <span
                            key={bar}
                            data-bar=""
                            aria-hidden="true"
                            className="th-bar relative z-[1] h-2 max-w-full origin-left rounded-full bg-ink/20"
                            style={{ width: `${width}%` }}
                          />
                        ))}
                        {markedLine ? <span data-strike="" className="th-strike absolute inset-x-0 top-1/2 z-[2] h-0.5 origin-left bg-ink" /> : null}
                      </span>
                    </div>
                    {markedLine ? (
                      <p
                        data-note=""
                        className="th-note mt-2 max-w-full origin-top-left rounded-lg border border-ink/10 bg-foam px-2.5 py-1 font-serif text-base text-ink italic md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:self-center"
                      >
                        {word}
                      </p>
                    ) : null}
                    {markedLine ? (
                      <div className="md:col-start-1">
                        <KeepRemove label={word} state={state} onToggle={(next) => toggle(markAt, next)} />
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ol>
          </article>
          <p className="mt-8 max-w-xl font-serif text-2xl leading-snug text-ink sm:text-3xl">{therapists.points[1]}</p>
        </div>
      </div>
    </section>
  );
}
