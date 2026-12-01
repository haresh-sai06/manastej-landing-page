"use client";
import { useEffect, useRef } from "react";
import type { Item } from "@/lib/content";
import { useScene, gsap, MQ, riseIn } from "@/lib/motion";
import { FeatureArt, type ArtKind } from "@/components/FeatureArt";

type Props = {
  id: string;
  label?: string;
  title: string;
  /** Render the title as the page H1 (on /features) instead of an H2. */
  asH1?: boolean;
  intro?: string;
  box?: string;
  items: Item[];
  art: ArtKind[];
};

/** Horizontal feature track on desktop; a stacked card list on phones and tablets. */
export default function Features({ id, label, title, asH1, intro, box, items, art }: Props) {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      el.classList.add("hz-on");
      const track = el.querySelector<HTMLElement>(".hz-track")!;
      const dist = () => track.scrollWidth - innerWidth;
      const tween = gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: el.querySelector(".hz-stage"),
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      gsap.to(el.querySelector(".hz-progress"), { scaleX: 1, ease: "none", scrollTrigger: { trigger: el.querySelector(".hz-stage"), start: "top top", end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } });
      el.querySelectorAll<HTMLElement>(".hz-card").forEach((card) => {
        const st = { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true };
        gsap.fromTo(card.querySelector(".hz-num"), { xPercent: 60 }, { xPercent: -60, ease: "none", scrollTrigger: st });
        gsap.fromTo(card.querySelector(".hz-art"), { xPercent: -18, scale: 1.1 }, { xPercent: 18, scale: 1, ease: "none", scrollTrigger: st });
        gsap.from(card.querySelectorAll(".hz-text > *"), { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 75%", once: true } });
      });
      return () => el.classList.remove("hz-on");
    });
    // Phones/tablets: no horizontal pin; each card simply rises in once.
    mm.add(MQ.mobile, () => riseIn(el));
  });

  // Start the line drawings only when a card is actually on screen (they used to finish before phones scrolled to them).
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) {
      el?.querySelectorAll(".hz-card").forEach((c) => c.classList.add("art-seen"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("art-seen"); io.unobserve(e.target); } }),
      { threshold: 0.35 },
    );
    el.querySelectorAll(".hz-card").forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  const Heading = asH1 ? "h1" : "h2";
  return (
    <section id={id} ref={root} aria-labelledby={`${id}-title`} className="relative bg-ink">
      <div className="hz-stage relative overflow-hidden">
        <div className="hz-track relative flex flex-col gap-6 px-5 py-24">
          <header data-rise className="hz-intro flex shrink-0 flex-col justify-center md:pr-16">
            {label && <p className="eyebrow mb-5 text-mint">{label}</p>}
            <Heading id={`${id}-title`} className="font-serif text-5xl leading-[0.95] text-foam md:text-7xl">{title}</Heading>
            {intro && <p className="mt-6 max-w-md text-lg text-mist">{intro}</p>}
            {box && (
              <p role="note" className="mt-8 max-w-md rounded-2xl border border-mint/30 bg-pine/70 px-4 py-3 text-base font-medium text-foam">
                <a href="tel:112" className="hover:underline">{box}</a>
              </p>
            )}
          </header>
          {items.map((f, i) => (
            <article key={f.title} data-rise className="hz-card glass relative flex shrink-0 flex-col overflow-hidden rounded-[32px]">
              <div className="hz-art relative h-44 overflow-hidden sm:h-48 lg:h-[42%]">
                <FeatureArt kind={art[i] ?? "radar"} />
              </div>
              <span className="hz-num pointer-events-none absolute right-6 top-4 font-serif text-[7rem] leading-none text-white/[0.06] md:text-[11rem]" aria-hidden="true">0{i + 1}</span>
              <div className="hz-text relative mt-auto min-w-0 p-5 sm:p-7 lg:p-10">
                <h3 className="font-serif text-3xl leading-tight text-foam sm:text-4xl lg:text-5xl">{f.title}</h3>
                <p className="mt-4 max-w-lg text-mist sm:text-base lg:text-lg">{f.body}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="absolute inset-x-5 bottom-6 hidden h-px bg-white/10 md:block" aria-hidden="true">
          <div className="hz-progress h-full origin-left scale-x-0 bg-mint" />
        </div>
      </div>
    </section>
  );
}
