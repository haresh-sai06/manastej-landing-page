"use client";

import { memo, useRef, useState } from "react";
import Image from "next/image";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { Leaf } from "@/components/Leaf";
import { featuresPage, guilt, individuals, problem } from "@/lib/content";
import { PAGE_MQ, ScrollTrigger, gsap, tokens, usePageScene } from "@/lib/motion-pages";
import { BreatheCircle, useTideCalm } from "@/components/subpage/individuals/BreatheCircle";

if (typeof window !== "undefined") gsap.registerPlugin(MotionPathPlugin);

const ROUTE =
  "M168 148C310 154 328 248 184 292C52 334 68 430 196 478C318 526 292 612 176 648";
const STOP_AT = [0.12, 0.38, 0.64, 0.88];

const care = featuresPage.groups.find((group) => group.id === "care-when-its-hard");
const pocket = featuresPage.groups.find((group) => group.id === "the-mobile-app");

function byTitle<T extends { title: string }>(items: T[] | undefined, title: string) {
  return items?.find((item) => item.title === title);
}

const garden = byTitle(pocket?.items, "Teju's garden");
const keepsakes = byTitle(pocket?.items, "Keepsakes, not streaks");
const voyages = byTitle(pocket?.items, "Tideways voyages");
const ashaNight = problem.failures[0]?.body;

const PLACE_NAMES = ["Stillwater Cove", "Driftwood Workshop", "Signal Hill"] as const;

/** Clauses are exact slices of the Tideways voyages sentence, with the linking for/to removed. */
function tideDestinations(body: string) {
  return PLACE_NAMES.map((name, index) => {
    const start = body.indexOf(name);
    if (start < 0) return { name, clause: "" };
    const next = PLACE_NAMES[index + 1];
    const end = next ? body.indexOf(next) : body.length;
    let clause = body.slice(start + name.length, end < 0 ? body.length : end);
    clause = clause.replace(/,\s*or\s*$/i, "").replace(/[,.\s]+$/g, "").trim();
    clause = clause.replace(/^(?:for|to)\s+/, "");
    return { name, clause };
  });
}

const destinations = voyages ? tideDestinations(voyages.body) : [];
const breathChoices = (destinations[0]?.clause.match(/\d+/g) ?? []).map(Number).filter((n) => n > 0);

function Lighthouse({ id, dense }: { id: string; dense?: boolean }) {
  return (
    <svg viewBox="0 0 110 100" className={dense ? "h-8 w-8 shrink-0" : "h-16 w-16"} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0.5" x2="1" y2="0.5">
          <stop offset="0" stopColor="#f2c46d" stopOpacity="0.8" />
          <stop offset="1" stopColor="#f2c46d" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="tide-beam">
        <path d="M40 32 L102 8 L108 22 Z" fill={`url(#${id})`} />
      </g>
      <path d="M32 94 L37 46 H47 L52 94 Z" fill="#e8f6f4" />
      <path d="M30 46 H54 L49 36 H35 Z" fill="#f2c46d" />
      <rect x="38" y="26" width="8" height="10" rx="1" fill="#56d4cf" />
      <path d="M26 94 H58" stroke="#9dc4be" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function HarbourWaves({ dense }: { dense?: boolean }) {
  return (
    <svg viewBox="0 0 168 52" className={dense ? "h-6 w-20 shrink-0" : "h-12 w-40"} aria-hidden="true">
      <path
        data-wave="a"
        className="tide-wave-pair"
        d="M2 16C22 2 42 30 62 16C82 2 102 30 122 16C142 2 158 16 166 16"
        fill="none"
        stroke="#56d4cf"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        data-wave="b"
        className="tide-wave-pair"
        d="M2 36C22 50 42 22 62 36C82 50 102 22 122 36C142 50 158 36 166 36"
        fill="none"
        stroke="#f2c46d"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        data-wave="m"
        className="tide-wave-one"
        d="M2 26C22 14 42 38 62 26C82 14 102 38 122 26C142 14 158 26 166 26"
        fill="none"
        stroke="#e8f6f4"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ClinicFrame({ dense }: { dense?: boolean }) {
  return (
    <div className={`relative shrink-0 rounded-2xl border border-mist/35 ${dense ? "h-8 w-16" : "h-24 w-36"}`} aria-hidden="true">
      <span className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-mint/30 ${dense ? "left-1.5 h-5 w-5" : "left-3 h-10 w-10"}`} />
      <span className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-radiance/40 ${dense ? "right-1.5 h-5 w-5" : "right-3 h-10 w-10"}`} />
    </div>
  );
}

function GardenArt({ dense }: { dense?: boolean }) {
  return (
    <div className={`relative w-full ${dense ? "h-8" : "h-36"}`} aria-hidden="true">
      <span data-leaf="" className="absolute left-1 top-0">
        <Leaf className="tide-leaf anim-floaty h-6 w-6 text-mint" />
      </span>
      <span data-leaf="" className="absolute right-2 top-2">
        <Leaf className="tide-leaf anim-floaty h-5 w-5 text-teal-2" style={{ animationDelay: "-1.1s" }} />
      </span>
      <span data-leaf="" className="absolute bottom-6 left-8">
        <Leaf className="tide-leaf anim-floaty h-4 w-4 text-radiance" style={{ animationDelay: "-2s" }} />
      </span>
      <span className="absolute bottom-1 left-1/2 h-5 w-28 -translate-x-1/2 rounded-[50%] bg-teal/55" />
      <Image
        src="/teju/teju.webp"
        alt=""
        width={603}
        height={640}
        className={`absolute bottom-0 left-1/2 h-auto -translate-x-1/2 ${dense ? "w-[40px]" : "w-[96px]"}`}
      />
    </div>
  );
}

function StopArt({ index, beamId, dense }: { index: number; beamId: string; dense?: boolean }) {
  if (index === 0) return <Lighthouse id={beamId} dense={dense} />;
  if (index === 1) return <HarbourWaves dense={dense} />;
  if (index === 2) return <ClinicFrame dense={dense} />;
  return <GardenArt dense={dense} />;
}

function FeatureBlock({ title, body, bodyClass, accent, dense }: { title: string; body: string; bodyClass: string; accent?: boolean; dense?: boolean }) {
  return (
    <>
      <h4 className={`${dense ? "mt-1 text-[13px] leading-tight" : "mt-4 text-lg"} font-serif ${accent ? "text-radiance" : "text-foam"}`}>{title}</h4>
      <p className={bodyClass}>{body}</p>
    </>
  );
}

function StopCopy({ index, beamId, dense }: { index: number; beamId: string; dense?: boolean }) {
  const item = individuals.items[index];
  const extra = index < 3 ? byTitle(care?.items, item.title) : undefined;
  const body = dense ? "mt-0.5 text-[12px] leading-tight text-mist" : "mt-3 text-sm leading-relaxed text-mist sm:text-base";
  const title = dense ? "font-serif text-base leading-tight text-foam" : "mt-4 font-serif text-3xl leading-tight text-foam";
  if (index === 3 && dense) {
    return (
      <div className="grid grid-cols-4 items-start gap-x-3">
        <div className="min-w-0">
          <GardenArt dense />
          <h3 className={title}>{item.title}</h3>
          <p className={body}>{item.body}</p>
          <FeatureBlock title={`${guilt.title} ${guilt.em}`} body={guilt.body} bodyClass={body} accent dense />
        </div>
        {garden ? (
          <div className="min-w-0 [&>h4:first-child]:mt-0">
            <FeatureBlock title={garden.title} body={garden.body} bodyClass={body} dense />
          </div>
        ) : null}
        {keepsakes ? (
          <div className="min-w-0 [&>h4:first-child]:mt-0">
            <FeatureBlock title={keepsakes.title} body={keepsakes.body} bodyClass={body} dense />
          </div>
        ) : null}
        {voyages ? (
          <div className="min-w-0 [&>h4:first-child]:mt-0">
            <FeatureBlock title={voyages.title} body={voyages.body} bodyClass={body} dense />
          </div>
        ) : null}
      </div>
    );
  }
  if (index === 3) {
    return (
      <>
        <div className="min-w-0">
          <GardenArt />
          <h3 className={title}>{item.title}</h3>
          <p className={body}>{item.body}</p>
          <FeatureBlock title={`${guilt.title} ${guilt.em}`} body={guilt.body} bodyClass={body} accent />
        </div>
        <div className="min-w-0">
          {garden ? <FeatureBlock title={garden.title} body={garden.body} bodyClass={body} /> : null}
          {keepsakes ? <FeatureBlock title={keepsakes.title} body={keepsakes.body} bodyClass={body} /> : null}
          {voyages ? <FeatureBlock title={voyages.title} body={voyages.body} bodyClass={body} /> : null}
        </div>
      </>
    );
  }
  return (
    <div className="min-w-0">
      {dense ? (
        <div className="flex items-center gap-2.5">
          <StopArt index={index} beamId={beamId} dense />
          <h3 className={title}>{item.title}</h3>
        </div>
      ) : (
        <>
          <StopArt index={index} beamId={beamId} />
          <h3 className={title}>{item.title}</h3>
        </>
      )}
      <p className={body}>{item.body}</p>
      {extra ? <p className={body}>{extra.body}</p> : null}
      {index === 0 && ashaNight ? <p className={body}>{ashaNight}</p> : null}
    </div>
  );
}

function DestinationChips({ dense }: { dense?: boolean }) {
  if (!destinations.length) return null;
  return (
    <ul className={`flex flex-col sm:flex-row sm:flex-wrap ${dense ? "mt-1 gap-1" : "mt-4 gap-2"}`}>
      {destinations.map((spot) => (
        <li key={spot.name} className={`glass min-w-0 sm:max-w-xs sm:flex-1 ${dense ? "rounded-2xl px-2.5 py-1" : "rounded-[20px] px-3 py-2"}`}>
          <p className={`font-serif leading-tight text-foam ${dense ? "text-sm" : "text-base"}`}>{spot.name}</p>
          {spot.clause ? <p className={`text-mist ${dense ? "mt-0.5 text-[12px] leading-snug" : "mt-1 text-sm leading-snug"}`}>{spot.clause}</p> : null}
        </li>
      ))}
    </ul>
  );
}

function Ripple() {
  return (
    <span className="pointer-events-none absolute -bottom-3 left-1/2 w-24 -translate-x-1/2" aria-hidden="true">
      <span data-ripple="" className="block h-7 origin-center rounded-full border border-mint/55 opacity-0" />
    </span>
  );
}

function StillwaterHold() {
  const spot = destinations[0];
  const choices = breathChoices;
  const [selected, setSelected] = useState(choices[0] ?? 0);
  const [holding, setHolding] = useState(false);
  if (!spot) return null;

  const pick = (index: number, key: string) => {
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowDown" && key !== "ArrowUp") return null;
    const delta = key === "ArrowRight" || key === "ArrowDown" ? 1 : -1;
    return (index + delta + choices.length) % choices.length;
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-1 py-6 text-center sm:py-10">
      <h2 className="font-serif text-4xl leading-[0.98] text-foam sm:text-5xl">{spot.name}</h2>
      {choices.length ? (
        <div role="radiogroup" aria-label={spot.clause || spot.name} className="relative z-[60] mt-6 inline-flex max-w-full rounded-full border border-white/15 p-1">
          {choices.map((seconds, index) => {
            const on = selected === seconds;
            return (
              <button
                key={seconds}
                type="button"
                role="radio"
                aria-checked={on}
                disabled={holding}
                onClick={() => setSelected(seconds)}
                onKeyDown={(event) => {
                  const next = pick(index, event.key);
                  if (next == null) return;
                  event.preventDefault();
                  setSelected(choices[next]);
                  const buttons = event.currentTarget.parentElement?.querySelectorAll("button");
                  buttons?.[next]?.focus();
                }}
                className={`min-h-11 min-w-14 rounded-full px-4 text-sm font-semibold ${on ? "bg-foam text-ink" : "text-foam hover:bg-white/5"}`}
              >
                {seconds}
              </button>
            );
          })}
        </div>
      ) : null}
      {spot.clause ? <p className="mt-4 max-w-md text-base leading-relaxed text-mist">{spot.clause}</p> : null}
      <div className="mt-8">
        <BreatheCircle seconds={selected} onHoldChange={setHolding} />
      </div>
    </div>
  );
}

function Ferry({ width }: { width: number }) {
  const { calm } = useTideCalm();
  const height = Math.round((width * 180) / 292);
  return (
    <div className={calm ? "tide-calm" : undefined}>
      <div className="tide-bob">
        <Image src="/teju/teju-ferry.webp" alt="" width={292} height={180} className="h-auto max-w-full" style={{ width, height }} />
      </div>
    </div>
  );
}

function revealPanel(el: HTMLElement, opacity = 1) {
  if (el.dataset.on === "1") return;
  el.dataset.on = "1";
  gsap.to(el, { y: 0, opacity, duration: tokens.reveal.duration, ease: tokens.reveal.ease, overwrite: true });
  const ripple = el.querySelector<HTMLElement>("[data-ripple]");
  if (ripple) {
    gsap.fromTo(
      ripple,
      { scale: 0.4, opacity: 0.55 },
      { scale: 1.85, opacity: 0, duration: tokens.reveal.duration, ease: tokens.reveal.ease, overwrite: true },
    );
  }
  const waveA = el.querySelector<SVGPathElement>("[data-wave='a']");
  const waveB = el.querySelector<SVGPathElement>("[data-wave='b']");
  const waveM = el.querySelector<SVGPathElement>("[data-wave='m']");
  if (waveA && waveB && waveM && el.dataset.merged !== "1") {
    el.dataset.merged = "1";
    gsap
      .timeline()
      .to(waveA, { y: 10, duration: tokens.breath.duration, ease: tokens.breath.ease }, 0)
      .to(waveB, { y: -10, duration: tokens.breath.duration, ease: tokens.breath.ease }, 0)
      .to([waveA, waveB], { opacity: 0, duration: tokens.settle.duration, ease: tokens.settle.ease })
      .to(waveM, { opacity: 1, duration: tokens.settle.duration, ease: tokens.settle.ease }, "<");
  }
  const leaves = el.querySelectorAll<HTMLElement>("[data-leaf]");
  if (leaves.length && el.dataset.settled !== "1") {
    el.dataset.settled = "1";
    gsap.from(leaves, {
      y: -28,
      duration: tokens.reveal.duration,
      ease: tokens.reveal.ease,
      stagger: tokens.reveal.stagger,
    });
  }
}

function clampBoat(boat: HTMLElement) {
  const rot = Number(gsap.getProperty(boat, "rotation"));
  if (!Number.isFinite(rot) || (rot <= 8 && rot >= -8)) return;
  gsap.set(boat, { rotation: Math.max(-8, Math.min(8, rot)) });
}

function placeOnRoute(el: HTMLElement, route: SVGPathElement, progress: number) {
  gsap.set(el, {
    motionPath: {
      path: route,
      align: route,
      alignOrigin: [0.5, 0.5],
      end: progress,
    },
  });
}

export const Voyage = memo(function Voyage() {
  const rootRef = useRef<HTMLElement>(null);

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.desktop, () => {
      const pin = el.querySelector<HTMLElement>("[data-pin]");
      const route = el.querySelector<SVGPathElement>("#tide-route");
      const boat = el.querySelector<HTMLElement>("[data-boat='stage']");
      const buoys = el.querySelectorAll<HTMLElement>("[data-buoy]");
      const panels = el.querySelectorAll<HTMLElement>("[data-reveal='stage']");
      if (!pin || !route || !boat || !panels.length) return;

      gsap.set(panels, { y: 40, opacity: 0 });

      const placeBuoys = () => {
        buoys.forEach((buoy, index) => placeOnRoute(buoy, route, STOP_AT[index] ?? 0));
      };
      placeBuoys();

      const sync = (progress: number) => {
        let latest = -1;
        STOP_AT.forEach((at, index) => {
          if (progress >= at) latest = index;
        });
        panels.forEach((panel, index) => {
          if (panel.dataset.on !== "1" && index > latest) return;
          const opacity = index === latest ? 1 : 0.7;
          const mark = opacity === 1 ? "full" : "dim";
          if (panel.dataset.on !== "1") {
            revealPanel(panel, opacity);
            panel.dataset.dim = mark;
            return;
          }
          if (panel.dataset.dim === mark) return;
          panel.dataset.dim = mark;
          gsap.to(panel, { opacity, duration: tokens.settle.duration, ease: tokens.settle.ease, overwrite: "auto" });
        });
      };

      const tween = gsap.to(boat, {
        ease: "none",
        immediateRender: true,
        motionPath: {
          path: route,
          align: route,
          alignOrigin: [0.5, 0.62],
          autoRotate: true,
        },
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.6)}`,
          pin: true,
          scrub: tokens.scrub.soft,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => sync(self.progress),
        },
      });

      const clampTick = () => clampBoat(boat);
      gsap.ticker.add(clampTick);
      const onRefresh = () => placeBuoys();
      ScrollTrigger.addEventListener("refresh", onRefresh);
      sync(tween.scrollTrigger?.progress ?? 0);

      return () => {
        gsap.ticker.remove(clampTick);
        ScrollTrigger.removeEventListener("refresh", onRefresh);
      };
    });

    mm.add(PAGE_MQ.mobile, () => {
      const field = el.querySelector<HTMLElement>("[data-flow-field]");
      const boat = el.querySelector<HTMLElement>("[data-boat='flow']");
      const panels = el.querySelectorAll<HTMLElement>("[data-reveal='flow']");
      if (!field || !boat || !panels.length) return;
      gsap.set(panels, { y: 40, opacity: 0 });
      panels.forEach((panel, index) => {
        ScrollTrigger.create({
          trigger: panel,
          start: "top 78%",
          once: true,
          invalidateOnRefresh: true,
          onEnter: () => {
            revealPanel(panel);
            const top = panel.getBoundingClientRect().top - field.getBoundingClientRect().top;
            gsap.to(boat, {
              y: Math.max(0, top),
              duration: tokens.reveal.duration,
              ease: tokens.reveal.ease,
              overwrite: true,
            });
            for (let earlier = 0; earlier < index; earlier += 1) {
              gsap.to(panels[earlier], { opacity: 0.7, duration: tokens.settle.duration, ease: tokens.settle.ease, overwrite: "auto" });
            }
          },
        });
      });
    });
  });

  return (
    <section ref={rootRef} className="relative bg-deep text-foam">
      <div className="tide-desktop">
        <div data-pin="" className="relative h-[100svh] overflow-hidden bg-gradient-to-b from-deep via-pine to-deep">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1200 750" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
            <path d={ROUTE} fill="none" stroke="rgba(86,212,207,.16)" strokeWidth="12" strokeLinecap="round" />
            <path id="tide-route" d={ROUTE} fill="none" stroke="rgba(157,196,190,.75)" strokeWidth="1.6" strokeDasharray="2 8" strokeLinecap="round" />
          </svg>
          {individuals.items.map((item, index) => (
            <div
              key={item.title}
              data-buoy=""
              className="absolute left-0 top-0 z-20 grid h-9 w-9 place-items-center rounded-full border border-mint/50 bg-deep/80 font-serif text-sm text-mint"
            >
              0{index + 1}
            </div>
          ))}
          <div data-boat="stage" className="absolute left-0 top-0 z-20 h-[74px] w-[120px]">
            <Ferry width={120} />
          </div>
          <div className="pointer-events-none relative z-30 ml-[34%] flex h-full flex-col justify-center gap-1 pb-1.5 pl-1 pr-3 pt-[4.5rem]">
            {individuals.items.map((item, index) => (
              <div key={item.title} data-reveal="stage" className="pointer-events-auto relative min-w-0 shrink-0">
                <Ripple />
                <article className="glass rounded-[28px] px-3.5 py-1.5">
                  <StopCopy index={index} beamId={`tide-beam-${index}`} dense />
                </article>
                {index === 3 ? <DestinationChips dense /> : null}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="tide-breathe-desktop">
        <StillwaterHold />
      </div>

      <div className="tide-flow">
        <div data-flow-field="" className="relative mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20">
          <div aria-hidden="true" className="absolute bottom-16 left-[3.25rem] top-16 border-l border-dashed border-mint/40" />
          <div data-boat="flow" className="absolute left-1 top-0 z-10">
            <Ferry width={84} />
          </div>
          <div className="relative space-y-8 pl-24 sm:pl-28">
            {individuals.items.slice(0, 3).map((item, index) => (
              <div key={item.title} data-reveal="flow" className="relative">
                <Ripple />
                <article className="glass rounded-[28px] p-7">
                  <StopCopy index={index} beamId={`tide-beam-flow-${index}`} />
                </article>
              </div>
            ))}
            <StillwaterHold />
            <div data-reveal="flow" className="relative">
              <Ripple />
              <article className="glass rounded-[28px] p-7">
                <div className="grid items-start gap-4 sm:grid-cols-2">
                  <StopCopy index={3} beamId="tide-beam-flow-3" />
                </div>
              </article>
              <DestinationChips />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
