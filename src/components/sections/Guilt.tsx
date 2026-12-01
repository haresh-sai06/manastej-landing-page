"use client";
import { useRef } from "react";
import { guilt } from "@/lib/content";
import { useScene, riseIn } from "@/lib/motion";

// Add-on section: reuses main's glass card, eyebrow, serif heading and the rise-in preset.
export default function Guilt() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add("(prefers-reduced-motion: no-preference)", () => riseIn(el));
  });
  return (
    <section id="calm" ref={root} aria-labelledby="guilt-title" className="relative bg-deep text-foam">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20">
        <div data-rise className="glass grid gap-6 rounded-[28px] p-7 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-12 lg:p-14">
          <div>
            <p className="eyebrow mb-5 text-mint">{guilt.label}</p>
            <h2 id="guilt-title" className="font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">
              {guilt.title} <em className="text-radiance">{guilt.em}</em>
            </h2>
          </div>
          <p className="text-lg text-mist sm:text-xl">{guilt.body}</p>
        </div>
      </div>
    </section>
  );
}
