"use client";
import { useRef, useState } from "react";
import { faq } from "@/lib/content";
import { useScene, riseIn, ScrollTrigger } from "@/lib/motion";

// Add-on section before Join: accordion in main's glass-card style (same layout as Orgs: sticky heading + cards).
export default function Faq() {
  const root = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  useScene(root, (mm, el) => {
    mm.add("(prefers-reduced-motion: no-preference)", () => riseIn(el));
  });
  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    // panel height changes, so let ScrollTrigger re-measure the scenes below once the transition ends
    setTimeout(() => ScrollTrigger.refresh(), 520);
  };
  return (
    <section id="faq" ref={root} aria-labelledby="faq-title" className="relative bg-deep text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:gap-14 sm:px-5 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:py-32">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p data-rise className="eyebrow mb-5 text-mint">{faq.label}</p>
          <h2 id="faq-title" data-rise className="font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">{faq.title}</h2>
        </div>
        <ul className="flex flex-col gap-3 sm:gap-4">
          {faq.items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} data-rise className="glass min-w-0 rounded-3xl sm:rounded-[28px]">
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-4 rounded-3xl p-5 text-left font-serif text-2xl leading-tight text-foam sm:rounded-[28px] sm:p-7 sm:text-3xl"
                  >
                    {f.q}
                    <span aria-hidden="true" className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 text-xl text-mint transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`}>+</span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-6 text-mist sm:px-7 sm:pb-8 sm:text-lg">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
