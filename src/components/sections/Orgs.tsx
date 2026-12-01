"use client";
import { useRef } from "react";
import { orgs } from "@/lib/content";
import { useScene, gsap, MQ, riseIn, depthParallax } from "@/lib/motion";

// Illustrative team groups (not data): groups under eight are suppressed, mirroring the 8+ rule.
const groups = [9, 3, 12, 8, 2, 10];

export default function Orgs() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: el.querySelector(".og-fig"), start: "top 85%", end: "bottom 25%", scrub: 0.6 } });
      tl.from(".og-dot", { scale: 0, opacity: 0, stagger: { each: 0.02, from: "random" }, duration: 0.3 })
        .to(".og-group.small .og-dot", { opacity: 0.12, scale: 0.6, duration: 0.3 }, ">")
        .to(".og-group.small .og-veil", { opacity: 1, duration: 0.3 }, "<")
        .to(".og-ring", { opacity: 1, duration: 0.3 }, "<")
        .fromTo(".og-caption", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.2 }, ">");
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

          <figure className="og-fig mt-10 rounded-[28px] bg-pine/60 p-5 ring-1 ring-mist/15" aria-label="Illustration: teams of eight or more are shown, smaller teams are hidden">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3">
              {groups.map((n, gi) => (
                <div key={gi} className={`og-group relative rounded-2xl bg-ink/60 p-3 ${n < 8 ? "small" : "big"}`}>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: n }).map((_, k) => <span key={k} className="og-dot block h-3 w-3 rounded-full bg-mint" />)}
                  </div>
                  {n >= 8 && <span className="og-ring pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-mint/50 opacity-0" aria-hidden="true" />}
                  {n < 8 && <span className="og-veil absolute inset-0 grid place-items-center rounded-2xl text-[10px] font-semibold uppercase tracking-widest text-mist opacity-0">Hidden</span>}
                </div>
              ))}
            </div>
            <figcaption className="og-caption mt-4 text-xs text-mist/80">Illustrative only. Teams of 8 or more are shown. Smaller teams are hidden, so no one can be singled out.</figcaption>
          </figure>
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
