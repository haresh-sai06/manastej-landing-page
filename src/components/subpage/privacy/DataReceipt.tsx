"use client";

import { useState, useRef } from "react";
import { CountUp } from "@/components/subpage/CountUp";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { featuresPage, privacyPage } from "@/lib/content";
import { PAGE_MQ, gsap, tokens, usePageScene } from "@/lib/motion-pages";
import { daysIn, linesFromUse } from "@/components/subpage/privacy/parse";

const lines = linesFromUse(privacyPage.sections[0].body);
const days = daysIn(privacyPage.controls.body);
const privacyGroup = featuresPage.groups.find((group) => group.id === "privacy-you-can-check");
const receipts = privacyGroup?.items.find((item) => item.title === "Data receipts");

export function DataReceipt() {
  const rootRef = useRef<HTMLElement>(null);
  const [on, setOn] = useState(() => lines.map(() => true));

  usePageScene(rootRef, (mm, el) => {
    const receipt = el.querySelector<HTMLElement>("[data-receipt]");
    const bar = el.querySelector<HTMLElement>("[data-retention]");
    if (!receipt) return;

    const play = (scrub: boolean) => {
      if (scrub) {
        gsap.fromTo(
          receipt,
          { yPercent: -100, clipPath: "inset(0% 0% 100% 0%)" },
          {
            yPercent: 0,
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "none",
            scrollTrigger: {
              trigger: receipt,
              start: "top 85%",
              end: "top 42%",
              scrub: tokens.scrub.soft,
            },
          },
        );
        if (bar) {
          gsap.fromTo(
            bar,
            { scaleX: 1 },
            {
              scaleX: 0,
              ease: "none",
              transformOrigin: "left center",
              scrollTrigger: {
                trigger: receipt,
                start: "top 55%",
                end: "bottom 35%",
                scrub: tokens.scrub.firm,
              },
            },
          );
        }
        return;
      }
      gsap.fromTo(
        receipt,
        { yPercent: -100, clipPath: "inset(0% 0% 100% 0%)" },
        {
          yPercent: 0,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: tokens.reveal.duration,
          ease: tokens.reveal.ease,
          scrollTrigger: { trigger: receipt, start: "top 85%", once: true },
        },
      );
      if (bar) {
        gsap.fromTo(
          bar,
          { scaleX: 1 },
          {
            scaleX: 0,
            transformOrigin: "left center",
            duration: tokens.reveal.duration,
            ease: tokens.reveal.ease,
            scrollTrigger: { trigger: bar, start: "top 90%", once: true },
          },
        );
      }
    };

    mm.add(PAGE_MQ.desktop, () => play(true));
    mm.add(PAGE_MQ.mobile, () => play(false));
  });

  return (
    <section ref={rootRef} className="relative" aria-labelledby="receipt-title">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        {receipts && (
          <h2 id="receipt-title" className="max-w-4xl font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">
            {receipts.title}
          </h2>
        )}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)] lg:gap-12">
          <div className="mx-auto w-full min-w-0 max-w-md lg:mx-0">
            <div aria-hidden="true" className="mx-8 h-4 rounded-b-xl bg-ink shadow-[inset_0_-8px_8px_rgba(0,0,0,.55)]" />
            <div className="overflow-hidden rounded-b-2xl bg-ink/40">
              <article data-receipt="" className="text-ink">
                <div
                  aria-hidden="true"
                  className="h-3"
                  style={{
                    backgroundColor: "#f4faf8",
                    backgroundImage: "radial-gradient(circle at 10px 0, transparent 8px, #f4faf8 9px)",
                    backgroundSize: "20px 12px",
                    backgroundRepeat: "repeat-x",
                  }}
                />
                <div className="rounded-b-2xl bg-cream px-5 pb-6 pt-4 sm:px-6">
                  <span className="inline-flex rounded-full bg-ink">
                    <IllustrativeTag />
                  </span>
                  <ul className="mt-4">
                    {lines.map((line, index) => {
                      const enabled = on[index];
                      return (
                        <li key={line} className="flex items-center gap-3 border-b border-dashed border-ink/15 py-2">
                          <button
                            type="button"
                            role="switch"
                            aria-checked={enabled}
                            aria-labelledby={`receipt-line-${index}`}
                            onClick={() => setOn((current) => current.map((value, item) => (item === index ? !value : value)))}
                            className={`relative h-11 w-14 shrink-0 touch-manipulation rounded-full ${enabled ? "bg-teal" : "bg-ink/15"}`}
                          >
                            <span
                              aria-hidden="true"
                              className="absolute top-1 h-9 w-9 rounded-full bg-foam shadow"
                              style={{ left: enabled ? "1.35rem" : "0.2rem" }}
                            />
                          </button>
                          <p id={`receipt-line-${index}`} className={`min-w-0 flex-1 text-sm leading-snug sm:text-base ${enabled ? "text-ink" : "text-ink/35 line-through"}`}>
                            {line}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                  {days != null && (
                    <div className="mt-6">
                      <CountUp to={days} suffix=" days" className="font-serif text-4xl text-ink" />
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
                        <div data-retention="" className="h-full w-full origin-left rounded-full bg-teal" />
                      </div>
                      {receipts && <p className="mt-3 text-sm leading-relaxed text-ink/75">{receipts.body}</p>}
                    </div>
                  )}
                </div>
              </article>
            </div>
          </div>
          <div className="grid min-w-0 content-start gap-4 sm:gap-5">
            {privacyPage.receiptAside.map((card) => (
              <article key={card.title} className="glass min-w-0 rounded-[28px] p-7">
                <h3 className="font-serif text-3xl leading-tight text-foam">{card.title}</h3>
                <p className="mt-4 leading-relaxed text-mist">{card.body}</p>
                {card.points.length > 0 && (
                  <ul className="mt-5 space-y-4">
                    {card.points.map((point) => (
                      <li key={point.label} className="min-w-0">
                        <p className="eyebrow text-mint">{point.label}</p>
                        <p className="mt-2 break-words leading-relaxed text-mist">{point.body}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
