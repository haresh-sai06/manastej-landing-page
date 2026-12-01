"use client";
import Image from "next/image";
import { useRef } from "react";
import { hero } from "@/lib/content";
import { useScene, gsap, MQ } from "@/lib/motion";
import { Leaf } from "@/components/Leaf";
import CtaButtons from "@/components/shared/CtaButtons";

const leaves = [
  { x: "8%", y: "22%", s: 34, r: -20, d: 1.8, c: "text-mint" },
  { x: "86%", y: "18%", s: 26, r: 40, d: 2.2, c: "text-teal-2" },
  { x: "78%", y: "72%", s: 44, r: 120, d: 2.6, c: "text-mint" },
  { x: "14%", y: "78%", s: 22, r: 200, d: 1.4, c: "text-teal-2" },
  { x: "62%", y: "10%", s: 18, r: 80, d: 1.2, c: "text-mist" },
  { x: "30%", y: "64%", s: 16, r: -60, d: 3.0, c: "text-teal" },
  { x: "92%", y: "48%", s: 20, r: 10, d: 2.0, c: "text-mist" },
  { x: "4%", y: "50%", s: 28, r: 150, d: 2.4, c: "text-mint" },
];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useScene(root, (mm, el) => {
    mm.add(MQ.motion, () => {
      // Intro: masked rise
      gsap.to(el.querySelectorAll("[data-intro]"), { opacity: 1, y: 0, duration: 1.4, ease: "expo.out", stagger: 0.09, delay: 0.15 });
      gsap.from(el.querySelector(".hero-mark"), { scale: 0.82, duration: 2.2, ease: "expo.out" });
      gsap.from(el.querySelectorAll(".hero-ring"), { scale: 0.3, opacity: 0, duration: 2.4, ease: "expo.out", stagger: 0.12 });

      // Pinned multi-layer depth scene (sticky stage inside a 170vh track)
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.to(".layer-aurora", { yPercent: -12, scale: 1.15 }, 0)
        .to(".hero-ring", { scale: (i) => 1.6 + i * 0.35, opacity: 0, stagger: 0.02 }, 0)
        .to(".hero-mark", { scale: 2.4, yPercent: -10, opacity: 0 }, 0)
        .to(".hero-copy", { yPercent: -30, opacity: 0 }, 0.35)
        .to(".leaf", { y: (i) => -260 * leaves[i].d, rotate: (i) => leaves[i].r + 140, ease: "none" }, 0);

      // Pointer parallax on depth layers (desktop pointers only)
      if (matchMedia("(hover: hover)").matches) {
        const layers = gsap.utils.toArray<HTMLElement>("[data-depth]", el);
        const setters = layers.map((l) => ({
          x: gsap.quickTo(l, "x", { duration: 1.2, ease: "power3" }),
          y: gsap.quickTo(l, "y", { duration: 1.2, ease: "power3" }),
          d: parseFloat(l.dataset.depth || "0"),
        }));
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
          setters.forEach((s) => { s.x(nx * s.d * 60); s.y(ny * s.d * 40); });
        };
        addEventListener("pointermove", onMove);
        return () => removeEventListener("pointermove", onMove);
      }
    });
    // Phones and tablets: a lighter intro only (short rise + fade, no pinning, no scroll scene).
    mm.add(MQ.mobile, () => {
      gsap.to(el.querySelectorAll("[data-intro]"), { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, delay: 0.1 });
      gsap.from(el.querySelector(".hero-mark"), { scale: 0.9, opacity: 0, duration: 1.2, ease: "expo.out" });
    });
  });

  return (
    <section id="home" ref={root} className="relative h-[170vh]" aria-labelledby="hero-title">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* L0 aurora */}
        <div className="layer-aurora absolute inset-0 -z-0" aria-hidden="true">
          <div className="absolute left-1/2 top-1/2 h-[90vmax] w-[90vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(42,143,133,.45),rgba(5,19,17,0)_60%)]" />
          <div className="absolute -left-[10%] top-[10%] h-[50vmax] w-[50vmax] rounded-full bg-[radial-gradient(circle,rgba(86,212,207,.18),transparent_65%)]" />
          <div className="absolute -right-[15%] bottom-[-10%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle,rgba(61,184,173,.14),transparent_60%)]" />
        </div>
        {/* L2 radiance rings (phones get two rings with the CSS pulse only) */}
        <div className="hero-rings pointer-events-none absolute inset-x-0 top-[calc(24%+var(--strip-h))] grid place-items-center md:top-[31%]" aria-hidden="true">
          <div data-depth="0.4" className="relative grid place-items-center">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`hero-ring absolute ${i > 1 ? "hidden md:block" : ""}`} style={{ width: `${30 + i * 18}vmin`, height: `${30 + i * 18}vmin` }}>
                <span className="hero-ring-line absolute inset-0 rounded-full" style={{ animationDuration: `${10 + i * 2}s`, animationDelay: `${i * -2.5}s` }} />
              </span>
            ))}
          </div>
        </div>
        {/* L3 brain mark */}
        <div className="pointer-events-none absolute inset-x-0 top-[calc(24%+var(--strip-h))] grid -translate-y-1/2 place-items-center md:top-[calc(31%-3rem)]" aria-hidden="true">
          <div data-depth="0.7" className="hero-mark relative">
            <div className="anim-breathe absolute inset-[-40%] rounded-full bg-[radial-gradient(circle,rgba(86,212,207,.35),transparent_62%)]" />
            <Image src="/manastej-mark.webp" alt="" width={400} height={308} priority className="relative w-[40vw] max-w-[260px] opacity-95 md:w-[22vmin] drop-shadow-[0_0_40px_rgba(86,212,207,.45)]" />
          </div>
        </div>
        {/* L4 leaves (foreground, fastest) */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {leaves.map((l, i) => (
            <div key={i} data-depth={l.d * 0.6} className={`absolute ${i % 2 ? "" : "leaf-float"}`} style={{ left: l.x, top: l.y, animationDelay: `${i * -1.3}s` }}>
              <Leaf className={`leaf ${l.c}`} style={{ width: l.s, height: l.s, transform: `rotate(${l.r}deg)` }} />
            </div>
          ))}
        </div>

        {/* Copy */}
        <div className="hero-copy relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-between px-5 pb-7 pt-[calc(24svh+min(16vw,6.5rem)+0.75rem+var(--strip-h))] text-center md:pb-12 md:pt-[calc(31svh-3rem+9vmin+1.25rem)]">
          <div className="hero-message relative flex w-full flex-col items-center">
            <p data-intro className="hero-badge eyebrow mb-4 inline-flex items-center gap-2 rounded-full border border-mint/25 bg-ink/40 px-3 py-1.5 text-mint md:mb-5">
              <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-mint" /> {hero.badge}
            </p>
            <h1 id="hero-title" data-intro className="max-w-4xl text-balance font-serif text-[clamp(2.6rem,7.5vw,5.75rem)] leading-[0.98] tracking-[-0.02em] text-foam">
              {hero.title}
            </h1>
            <p data-intro className="mt-5 max-w-2xl text-pretty text-base text-foam/90 sm:text-lg md:mt-6 md:text-xl">{hero.lede}</p>
          </div>
          <div data-intro className="mt-auto w-full pt-8">
            <CtaButtons keys={hero.ctas} className="mx-auto max-w-sm sm:max-w-none" />
            <p className="mx-auto mt-4 max-w-xl text-sm text-mist">{hero.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
