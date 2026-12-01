"use client";
import { useRef } from "react";
import { problem } from "@/lib/content";
import { useScene, gsap, MQ, wordReveal, riseIn } from "@/lib/motion";
import { Words } from "@/components/Words";

export default function Problem() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.desktop, () => {
      el.classList.add("pb-pinned");
      const stage = el.querySelector(".pb-stage")!;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: stage, start: "top top", end: "+=140%", pin: true, scrub: 0.7, anticipatePin: 1 },
      });
      tl.fromTo(".pb-title .w", { opacity: 0.12 }, { opacity: 1, stagger: 0.05, duration: 0.6 }, 0)
        .fromTo(".pb-bg", { scale: 1.25 }, { scale: 1, duration: 2 }, 0)
        .from(".pb-body", { y: 40, opacity: 0, duration: 0.5 }, 0.4)
        .from(".pb-stat", { y: 120, opacity: 0, duration: 0.6 }, 0.7)
        .to(".pb-stat .crack", { scaleX: 1, duration: 0.5 }, 1.3);
      return () => el.classList.remove("pb-pinned");
    });
    mm.add(MQ.mobile, () => {
      wordReveal(el);
      riseIn(el);
      gsap.to(el.querySelector(".pb-stat .crack"), { scaleX: 1, duration: 1.2, ease: "power2.out", scrollTrigger: { trigger: el.querySelector(".pb-stat"), start: "top 80%", once: true } });
    });
  });

  return (
    <section id="problem" ref={root} aria-labelledby="problem-title" className="relative bg-white text-ink">
      <div className="pb-stage relative overflow-hidden">
        <div className="pb-bg pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/2 top-1/3 h-[70vmax] w-[70vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,246,244,.95),transparent_60%)]" />
          <svg className="absolute inset-0 h-full w-full opacity-[.12]"><defs><pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#2a8f85" strokeWidth=".6" /></pattern></defs><rect width="100%" height="100%" fill="url(#g)" /></svg>
        </div>

        <div className="relative mx-auto grid h-full max-w-6xl px-5 py-24">
          <div className="col-start-1 row-start-1 flex min-w-0 flex-col justify-center gap-10 sm:gap-14">
            <div className="pb-intro">
              <p className="eyebrow mb-5 text-teal">{problem.label}</p>
              <h2 id="problem-title" className="pb-title max-w-5xl font-serif text-4xl leading-[0.98] text-ink sm:text-5xl lg:text-7xl">
                <Words text={problem.title} />
              </h2>
              <p data-rise className="pb-body mt-6 max-w-2xl text-lg text-sage md:text-xl">{problem.body}</p>
            </div>
            <figure data-rise className="pb-stat glass-light relative max-w-3xl overflow-hidden rounded-[28px] p-7 md:p-10">
              <blockquote className="font-serif text-2xl leading-snug text-ink md:text-4xl">
                {problem.stat}
                <sup className="ml-0.5 align-super text-base text-teal">¹</sup>
              </blockquote>
              <figcaption className="mt-5 text-sm text-sage">¹ {problem.footnote}</figcaption>
              <span className="crack absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r from-teal/80 to-transparent" aria-hidden="true" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
