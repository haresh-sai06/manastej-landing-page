"use client";
import Link from "next/link";
import { useRef } from "react";
import { privacy } from "@/lib/content";
import { useScene, gsap, MQ, riseIn } from "@/lib/motion";

// Illustrative team sizes (not data): groups under 8 are hidden, mirroring the product rule.
const groups = [9, 4, 12, 8, 6, 10];

export default function Privacy() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    const rings = () => {
      gsap.to(el.querySelector(".pv-rings"), { rotate: 120, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(el.querySelector(".pv-rings"), { yPercent: -20 }, { yPercent: 20, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
    };
    const dots = (scrub: boolean) => {
      const tl = gsap.timeline({ scrollTrigger: scrub ? { trigger: el.querySelector(".pv-fig"), start: "top 85%", end: "bottom 35%", scrub: 0.6 } : { trigger: el.querySelector(".pv-fig"), start: "top 80%", once: true } });
      tl.from(el.querySelectorAll(".pv-dot"), { scale: 0, opacity: 0, stagger: { each: 0.015, from: "random" }, duration: 0.3 })
        .to(el.querySelectorAll(".pv-group.small .pv-dot"), { opacity: 0.15, scale: 0.6, duration: 0.4 }, ">")
        .to(el.querySelectorAll(".pv-group.small"), { opacity: 0.45, duration: 0.4 }, "<")
        .to(el.querySelectorAll(".pv-ring"), { opacity: 1, duration: 0.3 }, "<");
    };
    mm.add(MQ.motion, () => {
      // Stacking cards: each sticky card recedes (scale + dim) as the next one slides over it
      const cards = gsap.utils.toArray<HTMLElement>(".pv-card", el);
      cards.forEach((card, i) => {
        if (i === cards.length - 1) return;
        const st = { trigger: cards[i + 1], start: "top bottom", end: "top 18%", scrub: true };
        gsap.to(card.querySelector(".pv-inner"), { scale: 0.92 - (cards.length - i) * 0.01, yPercent: -4, ease: "none", scrollTrigger: st });
        gsap.to(card.querySelector(".pv-shade"), { opacity: 0.65, ease: "none", scrollTrigger: st });
      });
      rings();
      dots(true);
      riseIn(el);
    });
    // Phones/tablets: no sticky stack. Cards rise in, the rings drift and the dot figure plays once.
    mm.add(MQ.mobile, () => {
      rings();
      dots(false);
      riseIn(el);
      el.querySelectorAll<HTMLElement>(".pv-card").forEach((card) => {
        gsap.from(card, { y: 40, scale: 0.96, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: card, start: "top 90%", once: true } });
      });
    });
  });

  return (
    <section id="privacy" ref={root} aria-labelledby="privacy-title" className="relative overflow-clip bg-deep">
      <div className="pv-rings pointer-events-none absolute -right-[20vw] top-[10%] h-[70vw] max-h-[900px] w-[70vw] max-w-[900px]" aria-hidden="true">
        {[1, 0.78, 0.56, 0.34].map((s, i) => (
          <div key={i} className="absolute rounded-full border border-dashed border-mint/15" style={{ inset: `${(1 - s) * 50}%` }} />
        ))}
      </div>
      <div className="relative mx-auto max-w-6xl px-5 py-28 md:py-40">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <div className="max-w-3xl">
            <p data-rise className="eyebrow mb-5 text-mint">{privacy.label}</p>
            <h2 id="privacy-title" data-rise className="font-serif text-4xl leading-[0.98] text-foam sm:text-5xl lg:text-7xl">
              {privacy.title} <em className="text-mint">{privacy.titleEm}</em>
            </h2>
            <Link data-rise href={privacy.link.href} className="mt-8 inline-flex items-center rounded-full border border-mint/40 px-5 py-3 text-sm font-semibold text-mint transition-colors hover:bg-mint/10">
              {privacy.link.label}
            </Link>
          </div>
          <figure className="pv-fig rounded-[28px] bg-pine/60 p-5 ring-1 ring-mist/15" aria-label={privacy.items[2]}>
            <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
              {groups.map((n, gi) => (
                <div key={gi} className={`pv-group relative rounded-2xl bg-ink/60 p-3 ${n < 8 ? "small" : "big"}`}>
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: n }).map((_, k) => <span key={k} className="pv-dot block h-2.5 w-2.5 rounded-full bg-mint sm:h-3 sm:w-3" />)}
                  </div>
                  {n >= 8 && <span className="pv-ring pointer-events-none absolute inset-0 rounded-2xl opacity-0 ring-2 ring-mint/50" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </figure>
        </div>
        <ol className="mt-12 flex flex-col gap-5 sm:mt-20 sm:gap-6">
          {privacy.items.map((p, i) => (
            <li key={p} className="pv-card sticky" style={{ top: `calc(18vh + ${i * 22}px)` }}>
              <div className="pv-inner relative grid origin-top gap-4 rounded-3xl border border-mint/15 bg-[linear-gradient(160deg,#123a35,#0a211e_60%)] p-5 shadow-[0_-20px_60px_-20px_rgba(0,0,0,.6)] sm:gap-6 sm:rounded-[32px] sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center lg:p-12">
                <span className="pv-shade pointer-events-none absolute inset-0 rounded-[32px] bg-ink opacity-0" aria-hidden="true" />
                <span className="font-serif text-5xl leading-none text-mint/70 sm:text-7xl" aria-hidden="true">0{i + 1}</span>
                <p className="font-serif text-2xl leading-snug text-foam sm:text-3xl lg:text-4xl">{p}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="h-[20vh] max-lg:hidden" aria-hidden="true" />
      </div>
    </section>
  );
}
