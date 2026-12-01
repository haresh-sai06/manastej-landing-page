"use client";
import { useRef } from "react";
import { footer } from "@/lib/content";
import { useScene, gsap, MQ } from "@/lib/motion";
import Footer from "@/components/shared/Footer";

/** Closing "dawn" band carrying the doc's footer line, then the shared footer. Teal only. */
export default function Join() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    // Non-pinned scrub (transform/opacity only), so it also runs on phones. Off with reduced motion.
    mm.add(MQ.any, () => {
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: el.querySelector(".jn-scene"), start: "top bottom", end: "bottom bottom", scrub: 0.6 } });
      tl.fromTo(el.querySelector(".jn-sun"), { yPercent: 60, scale: 0.7 }, { yPercent: 0, scale: 1 }, 0)
        .fromTo(el.querySelector(".jn-sky"), { opacity: 0 }, { opacity: 1 }, 0)
        .fromTo(el.querySelectorAll(".jn-copy > *"), { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06 }, 0.25)
        .fromTo(el.querySelector(".jn-hill-a"), { yPercent: 30 }, { yPercent: 0 }, 0)
        .fromTo(el.querySelector(".jn-hill-b"), { yPercent: 60 }, { yPercent: 0 }, 0);
    });
  });

  return (
    <>
    <section id="contact" ref={root} aria-label={footer.tagline} className="relative overflow-hidden bg-ink">
      <div className="jn-scene relative min-h-[70svh] md:min-h-[90svh]">
        <div className="jn-sky absolute inset-0 bg-[linear-gradient(180deg,#051311_0%,#0a211e_40%,#1e6b63_75%,#3db8ad_115%)]" aria-hidden="true" />
        <div className="jn-sun absolute left-1/2 top-[56%] h-[70vmin] w-[70vmin] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#e8f6f4_0%,#56d4cf_30%,rgba(86,212,207,.25)_55%,transparent_70%)]" aria-hidden="true" />
        <svg className="jn-hill-a absolute inset-x-0 bottom-0 h-[38%] w-full" viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 220C240 140 420 120 720 190s520 40 720-30V400H0Z" fill="#0f2f2b" /></svg>
        <svg className="jn-hill-b absolute inset-x-0 bottom-0 h-[28%] w-full" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true"><path d="M0 160c260 70 520 80 760 20s480-60 680 10V300H0Z" fill="#051311" /></svg>
        <div className="jn-copy relative z-10 mx-auto flex min-h-[70svh] max-w-4xl flex-col items-center justify-center px-5 pb-[24vh] pt-24 text-center md:min-h-[90svh]">
          <p className="font-serif text-4xl leading-[0.98] text-foam sm:text-5xl lg:text-8xl">{footer.tagline}</p>
        </div>
      </div>
    </section>
    <Footer showTagline={false} />
    </>
  );
}
