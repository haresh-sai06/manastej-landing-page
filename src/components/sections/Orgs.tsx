"use client";
import { useRef } from "react";
import { orgs } from "@/lib/content";
import { useScene, MQ, riseIn, depthParallax } from "@/lib/motion";

export default function Orgs() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      riseIn(el);
      depthParallax(el);
    });
  });

  return (
    <section id="organizations" ref={root} aria-labelledby="orgs-title" className="relative bg-deep text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:gap-14 sm:px-5 sm:py-24 lg:grid-cols-[1fr_1.05fr] lg:py-40">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="eyebrow mb-5 text-mint">{orgs.label}</p>
          <h2 id="orgs-title" className="font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">
            {orgs.title} <em className="block text-mint">{orgs.subtitle}</em>
          </h2>
          <p className="mt-6 max-w-md text-lg text-mist">{orgs.body}</p>
        </div>

        <div data-parallax-root className="og-cards flex flex-col gap-5 md:pt-40">
          {orgs.items.map((o, i) => (
            <article key={o.tag} data-speed={i % 2 ? 0.25 : -0.1} className="glass min-w-0 rounded-3xl p-5 sm:rounded-[28px] sm:p-8 lg:p-10">
              <p className="eyebrow text-mint">{o.tag}</p>
              <h3 className="mt-4 font-serif text-3xl leading-tight sm:text-4xl">{o.title}</h3>
              <p className="mt-4 text-mist">{o.body}</p>
              {i === 1 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Pushback Copilot replies">
                  {orgs.causes.map((v) => (
                    <li key={v} className="rounded-full bg-mint/10 px-3 py-1 text-xs font-semibold text-mint">{v}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
