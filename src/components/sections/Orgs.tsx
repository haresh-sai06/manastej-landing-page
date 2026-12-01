"use client";
import Link from "next/link";
import { useRef } from "react";
import { shield } from "@/lib/content";
import { useScene, MQ, riseIn, depthParallax } from "@/lib/motion";

/** Homepage "Shield" section (doc H2: "Measure the work, not the person"). */
export default function Shield() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.motion, () => depthParallax(el));
    // Phones/tablets: cards rise in once; no sticky column, no offset parallax (keeps stacked cards from overlapping).
    mm.add(MQ.mobile, () => riseIn(el));
  });

  return (
    <section id="shield" ref={root} aria-labelledby="shield-title" className="relative bg-deep text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:gap-14 sm:px-5 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:py-40">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow mb-5 text-mint">{shield.label}</p>
          <h2 id="shield-title" className="font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">{shield.title}</h2>
          <Link href={shield.link.href} className="mt-8 inline-flex items-center rounded-full border border-mint/40 px-5 py-3 text-sm font-semibold text-mint transition-colors hover:bg-mint/10">
            {shield.link.label}
          </Link>
          {/* TODO(asset): screens of My Shield and the HR team view go here. */}
        </div>

        <div data-parallax-root className="flex flex-col gap-5 md:pt-24">
          {shield.items.map((o, i) => (
            <article key={o.title} data-rise data-speed={i % 2 ? 0.25 : -0.1} className="glass min-w-0 rounded-3xl p-5 sm:rounded-[28px] sm:p-8 lg:p-10">
              <p className="eyebrow text-mint">0{i + 1}</p>
              <h3 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">{o.title}</h3>
              <p className="mt-4 text-mist sm:text-lg">{o.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
