"use client";
import { useRef } from "react";
import { app } from "@/lib/content";
import { useScene, gsap, MQ, riseIn, depthParallax } from "@/lib/motion";
import BrainAnimation from "@/components/BrainAnimation";
import { Leaf } from "@/components/Leaf";

/** Manas + Tej brand stage (visual identity, no extra copy), followed by the doc's "The app" section. */
export default function About() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      const isDesk = matchMedia("(min-width: 768px)").matches;
      // Pinned: "Manas" and "Tej" drift in from opposite sides and fuse around the head
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el.querySelector(".ab-stage"), start: "top top", end: "+=180%", pin: true, scrub: 0.7 },
      });
      tl.fromTo(".ab-manas", { xPercent: isDesk ? -60 : -30, opacity: 0.15 }, { xPercent: 0, opacity: 1 }, 0)
        .fromTo(".ab-tej", { xPercent: isDesk ? 60 : 30, opacity: 0.15 }, { xPercent: 0, opacity: 1 }, 0)
        .fromTo(".ab-head", { yPercent: 35 }, { yPercent: 0 }, 0)
        .fromTo(".ab-halo", { scale: 0.4, opacity: 0 }, { scale: 1.1, opacity: 1 }, 0.2)
        .to(".ab-leaf", { y: (i) => -120 - i * 60, rotate: (i) => (i % 2 ? 90 : -90) }, 0)
        .to(".ab-head", { yPercent: -6 }, 1)
        .fromTo(".ab-green", { height: "0%", opacity: 0 }, { height: "42%", opacity: 1, ease: "power1.inOut" }, 0.85);
      riseIn(el);
      depthParallax(el);
    });
    // Phones/tablets: the same fusion, lighter and NOT pinned. It plays as the stage scrolls through the screen.
    mm.add(MQ.mobile, () => {
      const stage = el.querySelector(".ab-stage");
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: stage, start: "top 85%", end: "bottom 35%", scrub: 0.5 } });
      tl.fromTo(".ab-manas", { xPercent: -20, opacity: 0.2 }, { xPercent: 0, opacity: 1 }, 0)
        .fromTo(".ab-tej", { xPercent: 20, opacity: 0.2 }, { xPercent: 0, opacity: 1 }, 0)
        .fromTo(".ab-halo", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1 }, 0.1)
        .to(".ab-leaf", { y: (i) => -40 - i * 20, rotate: (i) => (i % 2 ? 45 : -45) }, 0)
        .fromTo(".ab-green", { height: "0%", opacity: 0 }, { height: "42%", opacity: 1 }, 0.5);
      riseIn(el);
    });
  });

  return (
    <section id="the-app" ref={root} aria-labelledby="app-title" className="relative overflow-hidden bg-ink">
      <div className="ab-stage relative grid h-[100svh] place-items-center overflow-hidden bg-white text-ink" aria-hidden="true">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,246,244,0.9)_0%,rgba(255,255,255,1)_55%)]" />
        <div className="ab-green pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-0 opacity-0 bg-[linear-gradient(180deg,rgba(5,19,17,0)_0%,rgba(5,19,17,0.55)_28%,#0f2f2b_55%,#051311_100%)]" />
        <div className="ab-halo absolute left-1/2 top-1/2 z-[2] h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(86,212,207,.28),rgba(42,143,133,.14)_40%,transparent_68%)]" />
        {[["12%", "20%"], ["80%", "26%"], ["22%", "74%"], ["72%", "78%"]].map(([x, y], i) => (
          <Leaf key={i} className="ab-leaf absolute z-[2] h-8 w-8 text-teal/50" style={{ left: x, top: y }} />
        ))}
        <div className="relative z-[3] flex w-full items-center justify-center">
          <div className="ab-manas text-right">
            <div className="font-serif text-[15vw] leading-none tracking-tight text-pine md:text-[13vw]">Manas</div>
          </div>
          <div className="ab-head relative z-10 -mx-[3vw] w-[30vw] max-w-[300px] md:-mx-[1.5vw] md:w-[17vw]">
            <BrainAnimation />
          </div>
          <div className="ab-tej text-left">
            <div className="font-serif text-[15vw] italic leading-none tracking-tight text-teal md:text-[13vw]">Tej</div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-[3px] bg-ink" />
      </div>

      <div className="ab-after relative -mt-[3px] bg-ink text-foam">
        <div data-parallax-root className="relative mx-auto max-w-6xl px-5 pb-28 pt-12 md:pb-40 md:pt-16">
          <p data-rise className="eyebrow mb-5 text-mint">{app.label}</p>
          <h2 id="app-title" data-rise className="max-w-4xl font-serif text-4xl leading-[1.02] text-foam sm:text-5xl md:text-7xl">{app.title}</h2>
          {/* TODO(asset): a short looping clip of the garden and a Tideways voyage goes here. */}
          <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:mt-20">
            {app.items.map((a, i) => (
              <article key={a.title} data-rise className="glass rounded-[28px] p-7">
                <div className="mb-8 flex items-center justify-end">
                  <span className="font-serif text-4xl text-mint/25" aria-hidden="true">0{i + 1}</span>
                </div>
                <h3 className="font-serif text-3xl leading-tight text-foam">{a.title}</h3>
                <p className="mt-4 leading-relaxed text-mist">{a.body}</p>
              </article>
            ))}
          </div>
          <p data-rise className="mt-10 text-lg text-foam">{app.platforms}</p>
        </div>
      </div>
    </section>
  );
}
