"use client";
import { useRef } from "react";
import { earlyAccess } from "@/lib/content";
import { useScene, gsap, MQ, riseIn } from "@/lib/motion";
import { CtaLink } from "@/components/shared/CtaButtons";

/** Homepage "Get early access": one kinetic row per path, each with its own button. */
export default function Audience() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    // Non-pinned text parallax: safe on every viewport, so it runs on phones too (off with reduced motion).
    mm.add(MQ.any, () => {
      el.querySelectorAll<HTMLElement>(".au-row").forEach((row, i) => {
        const dir = i % 2 ? 1 : -1;
        gsap.fromTo(row.querySelector(".au-word"), { xPercent: -6 * dir }, { xPercent: 6 * dir, ease: "none", scrollTrigger: { trigger: row, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.fromTo(row.querySelector(".au-copy"), { opacity: 0, y: 50 }, { opacity: 1, y: 0, ease: "none", scrollTrigger: { trigger: row, start: "top 90%", end: "top 55%", scrub: true } });
        gsap.fromTo(row.querySelector(".au-line"), { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: row, start: "top 90%", end: "top 40%", scrub: true } });
      });
      riseIn(el);
    });
  });
  return (
    <section id="early-access" ref={root} aria-labelledby="ea-title" className="relative overflow-hidden bg-ink py-20 text-foam sm:py-24 lg:py-40">
      <div className="mx-auto max-w-6xl px-5">
        <p data-rise className="eyebrow mb-5 text-mint">{earlyAccess.label}</p>
        <h2 id="ea-title" data-rise className="max-w-3xl font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">
          {earlyAccess.title} <em className="text-mint">{earlyAccess.titleEm}</em>
        </h2>
        <p data-rise className="mt-6 max-w-xl text-lg text-mist">{earlyAccess.intro}</p>
      </div>
      <div className="mt-16 md:mt-24">
        {earlyAccess.paths.map((a, i) => (
          <div key={a.who} className="au-row relative py-8 md:py-12">
            <span className="au-line absolute inset-x-0 top-0 block h-px origin-left bg-mist/15" aria-hidden="true" />
            <div className="au-word px-5 text-center font-serif text-[clamp(2.75rem,11vw,7rem)] leading-[0.9] tracking-[-0.03em] text-foam/90 sm:whitespace-nowrap" aria-hidden="true">
              {i === 1 ? <em className="text-mint">{a.who}</em> : a.who}
            </div>
            <div className="au-copy mx-auto mt-6 flex max-w-2xl flex-col items-center gap-4 px-5 text-center">
              <h3 className="sr-only">{a.who}</h3>
              <p className="max-w-md text-lg text-mist">{a.body}</p>
              <CtaLink k={a.cta} variant={i === 0 ? "primary" : "ghost"} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
