"use client";

import { useRef } from "react";
import { Cta } from "@/components/PageBlocks";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { therapists } from "@/lib/content";
import { PAGE_MQ, gsap, tokens, usePageScene } from "@/lib/motion-pages";
import { WEEKDAYS, devices, feltLabel, practiceNouns, sleptLabel } from "./model";

const SLEPT = "4,34 26,22 48,28 70,16 92,20 114,12 136,18";
const FELT = "4,42 26,32 48,24 70,30 92,18 114,22 136,14";

function DropCap({ children }: { children: string }) {
  return (
    <p className="text-base leading-relaxed text-ink first-letter:float-left first-letter:mt-1 first-letter:mr-2 first-letter:font-serif first-letter:text-4xl first-letter:leading-[0.8] sm:text-lg">
      {children}
    </p>
  );
}

function NounIcon({ index }: { index: number }) {
  const common = "h-6 w-6 text-ink";
  if (index === 0) {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M3 10h18M8 3v4M16 3v4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <circle cx="9" cy="10" r="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="11" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M4 19c.6-2.6 2.6-4 5-4s4.4 1.4 5 4M14 15.2c1.2-.4 2.4-.2 3.4.6 1 1.2 1.4 2.2 1.6 3.2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M5 18V12M10 18V8M15 18V10M20 18V6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
      <path d="M5 12h12M13 7l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="12" r="1.4" fill="currentColor" />
    </svg>
  );
}

function DeviceOutline({ name }: { name: string }) {
  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 36" className="h-9 w-6" aria-hidden="true">
        <rect x="2" y="1.5" width="20" height="33" rx="3" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="12" cy="30" r="1.1" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 30" className="h-8 w-11" aria-hidden="true">
      <rect x="1.5" y="2" width="37" height="22" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M1.5 7.5h37M16 24v3h8v-3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function WeekBefore() {
  return (
    <div>
      <IllustrativeTag tone="paper" />
      <div className="mt-5">
        <svg viewBox="0 0 140 56" className="h-16 w-full text-ink" fill="none" aria-hidden="true">
          {WEEKDAYS.map((_, index) => (
            <line key={index} x1={4 + index * 22} y1="48" x2={4 + index * 22} y2="53" stroke="currentColor" strokeWidth="1" />
          ))}
          <polyline data-draw="" points={SLEPT} stroke="#2a8f85" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
          <polyline data-draw="" points={FELT} stroke="#051311" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <div className="mt-1 grid grid-cols-7 font-mono text-[0.65rem] tracking-[0.12em] text-ink">
          {WEEKDAYS.map((day, index) => (
            <span key={`${day}-${index}`} className="text-center">
              {day}
            </span>
          ))}
        </div>
        <div className="mt-3 flex gap-4 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink">
          {sleptLabel ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-px w-4 bg-teal" aria-hidden="true" />
              {sleptLabel}
            </span>
          ) : null}
          {feltLabel ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-px w-4 bg-ink" aria-hidden="true" />
              {feltLabel}
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function DailyPlan() {
  return (
    <div>
      <IllustrativeTag tone="paper" />
      <div className="mt-5 flex flex-col gap-3" aria-hidden="true">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="relative h-12 rounded-xl border border-ink/15 bg-white">
            {index === 1 ? (
              <svg viewBox="0 0 16 16" className="absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2" fill="none">
                <path data-draw="" d="M3.2 8.3 L6.5 11.5 L12.8 4.4" stroke="#051311" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

function Practice() {
  return (
    <div>
      <IllustrativeTag tone="paper" />
      <ul className="mt-5 grid grid-cols-2 gap-3">
        {practiceNouns.map((noun, index) => (
          <li key={noun} className="rounded-2xl border border-ink/10 bg-white p-3">
            <NounIcon index={index} />
            <p className="mt-2 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-ink">{noun}</p>
            <span className="mt-2 flex gap-1" aria-hidden="true">
              <span className="h-2 rounded-full bg-ink/20" style={{ width: `${46 - index * 6}%` }} />
              <span className="h-2 w-5 rounded-full bg-ink/10" />
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-5 text-ink">
        {devices.map((name) => (
          <div key={name} className="flex items-center gap-2">
            <DeviceOutline name={name} />
            <span className="font-mono text-[0.65rem] uppercase tracking-[0.14em]">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Coupon() {
  return (
    <div className="mx-auto mt-16 max-w-xl px-1 pb-4">
      <div className="th-coupon relative bg-white px-5 py-10 sm:px-10">
        <span aria-hidden="true" className="absolute top-1/2 -left-3 z-10 h-7 w-7 -translate-y-1/2 rounded-full bg-cream" />
        <span aria-hidden="true" className="absolute top-1/2 -right-3 z-10 h-7 w-7 -translate-y-1/2 rounded-full bg-cream" />
        <svg viewBox="0 0 32 32" className="absolute -top-3 left-8 z-10 h-6 w-6 bg-cream text-ink" aria-hidden="true">
          <circle cx="8" cy="10" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="8" cy="22" r="3.1" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path d="M11 11.6 L28 24 M11 20.4 L28 8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <div className="th-coupon-cta relative z-[1] [&>div]:mt-0 [&>div]:justify-center">
          <Cta keys={therapists.ctas} />
        </div>
      </div>
    </div>
  );
}

const columns = [WeekBefore, DailyPlan, Practice];

export function Spreads() {
  const ref = useRef<HTMLElement>(null);

  usePageScene(ref, (mm, root) => {
    const draw = (reduced: boolean) => {
      root.querySelectorAll<HTMLElement>("[data-spread]").forEach((col) => {
        const bits = col.querySelectorAll("[data-draw]");
        if (!bits.length) return;
        if (reduced) {
          gsap.set(bits, { drawSVG: "100%" });
          return;
        }
        gsap.set(bits, { drawSVG: "0%" });
        gsap.to(bits, {
          drawSVG: "100%",
          duration: tokens.reveal.duration,
          ease: tokens.reveal.ease,
          stagger: tokens.reveal.stagger,
          scrollTrigger: { trigger: col, start: "top 80%", once: true },
        });
      });
    };
    mm.add(PAGE_MQ.any, () => {
      draw(false);
    });
    mm.add(PAGE_MQ.reduced, () => {
      draw(true);
    });
  });

  return (
    <section ref={ref} className="mx-auto max-w-6xl px-4 pb-20 sm:px-5 sm:pb-24">
      <div className="border-y border-ink/15 lg:grid lg:grid-cols-3">
        {therapists.points.slice(2).map((sentence, index) => {
          const Art = columns[index];
          return (
            <article
              key={sentence}
              data-spread=""
              className={`py-10 lg:px-6 ${index < 2 ? "border-b border-ink/15 lg:border-r lg:border-b-0" : ""} ${index === 0 ? "lg:pl-0" : ""} ${index === 2 ? "lg:pr-0" : ""}`}
            >
              <DropCap>{sentence}</DropCap>
              <div className="mt-8">{Art ? <Art /> : null}</div>
            </article>
          );
        })}
      </div>
      <Coupon />
    </section>
  );
}
