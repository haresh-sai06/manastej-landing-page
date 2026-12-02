"use client";

import { useRef } from "react";
import { Cta } from "@/components/PageBlocks";
import { CountUp } from "@/components/subpage/CountUp";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { forTeams, type Item } from "@/lib/content";
import { PAGE_MQ, ScrollTrigger, gsap, revealLines, usePageScene } from "@/lib/motion-pages";
import { CareDoors, playDoors, scrubDoors, settleDoors } from "./CareDoors";
import { DebtDial, playDebt, primeDebt, scrubDebt, settleDebt } from "./DebtDial";
import { Heatmap, playHeat, primeHeat, scrubHeat, settleHeat } from "./Heatmap";
import { Rebalance, paintRebalance, playRebalance, primeRebalance, scrubRebalance, settleRebalance } from "./Rebalance";

const FEATURES = [
  "Fair Assign",
  "Load Budgets",
  "Impact Simulator",
  "VUCA",
  "Load Debt",
  "Asha",
  "Mann Ka Dost",
  "Humdard",
] as const;

const ACCENT = "before it becomes a resignation.";
const OVERLAP = 0.24;
const COUNT = forTeams.items.length;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function featureTags(body: string) {
  return FEATURES.filter((name) => body.includes(name));
}

function billionsInStat() {
  const match = /\$(\d+)\s+billion/.exec(forTeams.stat);
  return match ? Number(match[1]) : 0;
}

function TagRow({ body }: { body: string }) {
  const tags = featureTags(body);
  if (!tags.length) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-white/15 px-3 py-1 font-mono text-sm tracking-[0.1em] text-mint">
          {tag}
        </li>
      ))}
    </ul>
  );
}

function Chart({ index }: { index: number }) {
  if (index === 0) return <Heatmap />;
  if (index === 1) return <Rebalance />;
  if (index === 2) return <DebtDial />;
  return <CareDoors />;
}

function PanelCopy({ item, index }: { item: Item; index: number }) {
  return (
    <div className="min-w-0">
      <p className="teams-fraction font-mono text-sm tracking-[0.18em] text-mint">
        {pad(index + 1)}/{pad(COUNT)}
      </p>
      <h2 className="mt-2 font-serif text-4xl leading-[0.98] text-foam xl:text-5xl">{item.title}</h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-mist">{item.body}</p>
      {index === COUNT - 1 ? null : <TagRow body={item.body} />}
    </div>
  );
}

function syncPanels(panels: HTMLElement[], steps: HTMLElement[]) {
  let active = 0;
  let best = -1;
  panels.forEach((panel, index) => {
    const opacity = Number(gsap.getProperty(panel, "opacity"));
    if (opacity >= best) {
      best = opacity;
      active = index;
    }
    const on = opacity > 0.08;
    panel.setAttribute("aria-hidden", on ? "false" : "true");
    panel.toggleAttribute("inert", !on);
    panel.style.pointerEvents = on ? "auto" : "none";
  });
  steps.forEach((step, index) => {
    const on = index === active;
    step.setAttribute("data-active", on ? "1" : "0");
    if (on) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
}

function chartWindow(index: number) {
  const at = index === 0 ? 0.04 : index - OVERLAP + 0.06;
  const end = index + 1 - (index === COUNT - 1 ? 0.04 : OVERLAP) - 0.02;
  return { at, span: Math.max(0.4, end - at) };
}

function buildPin(root: HTMLElement) {
  const stage = root.querySelector<HTMLElement>("[data-stage]");
  const wrap = root.querySelector<HTMLElement>("[data-panels]");
  const panels = [...root.querySelectorAll<HTMLElement>("[data-panel]")];
  const titles = [...root.querySelectorAll<HTMLElement>("[data-rail-title]")];
  const steps = [...root.querySelectorAll<HTMLElement>("[data-rail-step]")];
  const bar = root.querySelector<HTMLElement>("[data-rail-bar]");
  if (!stage || !wrap || panels.length !== COUNT || titles.length !== COUNT) return;

  stage.classList.add("is-live");
  gsap.set(wrap, { position: "relative", height: "100%" });
  gsap.set(panels, { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", opacity: 0, zIndex: 1 });
  gsap.set(panels[0], { opacity: 1, zIndex: 2 });
  gsap.set(titles, { opacity: 0 });
  if (titles[0]) gsap.set(titles[0], { opacity: 1 });
  if (bar) gsap.set(bar, { scaleY: 0, transformOrigin: "top center" });
  void stage.offsetHeight;

  const tl = gsap.timeline({ paused: true });
  panels.forEach((panel, index) => {
    const fadeInAt = index - OVERLAP;
    const fadeOutAt = index + 1 - OVERLAP;
    if (index > 0) {
      tl.fromTo(panel, { opacity: 0 }, { opacity: 1, duration: OVERLAP, ease: "none", immediateRender: false }, fadeInAt);
      tl.set(panel, { zIndex: 2 + index }, fadeInAt);
      tl.fromTo(titles[index], { opacity: 0 }, { opacity: 1, duration: OVERLAP, ease: "none", immediateRender: false }, fadeInAt);
    }
    if (index < COUNT - 1) {
      tl.to(panel, { opacity: 0, duration: OVERLAP, ease: "none" }, fadeOutAt);
      tl.to(titles[index], { opacity: 0, duration: OVERLAP, ease: "none" }, fadeOutAt);
    }
  });
  if (bar) tl.to(bar, { scaleY: 1, duration: COUNT, ease: "none" }, 0);

  const heat = stage.querySelector<HTMLElement>("[data-chart='heat']");
  const rebalance = stage.querySelector<HTMLElement>("[data-chart='rebalance']");
  const debt = stage.querySelector<HTMLElement>("[data-chart='debt']");
  const doors = stage.querySelector<HTMLElement>("[data-chart='doors']");
  const slots = [0, 1, 2, 3].map(chartWindow);
  if (heat) scrubHeat(heat, tl, slots[0].at, slots[0].span);
  if (rebalance) scrubRebalance(rebalance, tl, slots[1].at, slots[1].span);
  if (debt) scrubDebt(debt, tl, slots[2].at, slots[2].span);
  if (doors) scrubDoors(doors, tl, slots[3].at, slots[3].span);
  tl.set({}, {}, COUNT);

  const sync = () => syncPanels(panels, steps);
  tl.eventCallback("onUpdate", sync);

  const trigger = ScrollTrigger.create({
    trigger: stage,
    start: "top top",
    end: () => `+=${Math.round(window.innerHeight * 4.5)}`,
    pin: true,
    scrub: 0.7,
    animation: tl,
    anticipatePin: 1,
    onUpdate: sync,
  });
  sync();

  const onRefresh = () => {
    if (!rebalance) return;
    paintRebalance(rebalance, Number(rebalance.dataset.progress || "0"));
  };
  ScrollTrigger.addEventListener("refresh", onRefresh);

  return () => {
    stage.classList.remove("is-live");
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    trigger.kill();
    panels.forEach((panel) => {
      panel.removeAttribute("aria-hidden");
      panel.removeAttribute("inert");
      panel.style.pointerEvents = "";
    });
  };
}

function buildFlow(root: HTMLElement) {
  const panels = [...root.querySelectorAll<HTMLElement>("[data-panel]")];
  const tweens: gsap.core.Animation[] = [];
  panels.forEach((panel) => {
    const chart = panel.querySelector<HTMLElement>("[data-chart]");
    const kind = chart?.dataset.chart;
    if (!chart || !kind) return;
    if (kind === "heat") primeHeat(chart);
    else if (kind === "rebalance") primeRebalance(chart);
    else if (kind === "debt") primeDebt(chart);
  });

  const triggers = panels.map((panel) =>
    ScrollTrigger.create({
      trigger: panel,
      start: "top 90%",
      once: true,
      onEnter: () => {
        const chart = panel.querySelector<HTMLElement>("[data-chart]");
        const kind = chart?.dataset.chart;
        if (!chart || !kind) return;
        if (kind === "heat") tweens.push(playHeat(chart));
        else if (kind === "rebalance") tweens.push(playRebalance(chart));
        else if (kind === "debt") tweens.push(playDebt(chart));
        else tweens.push(playDoors(chart));
      },
    }),
  );

  return () => {
    triggers.forEach((trigger) => trigger.kill());
    tweens.forEach((tween) => tween.kill());
  };
}

function settleAll(root: HTMLElement) {
  const heat = root.querySelector<HTMLElement>("[data-chart='heat']");
  const rebalance = root.querySelector<HTMLElement>("[data-chart='rebalance']");
  const debt = root.querySelector<HTMLElement>("[data-chart='debt']");
  const doors = root.querySelector<HTMLElement>("[data-chart='doors']");
  if (heat) settleHeat(heat);
  if (rebalance) settleRebalance(rebalance);
  if (debt) settleDebt(debt);
  if (doors) settleDoors(doors);
}

export function PressureStage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const billions = billionsInStat();

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.desktop, () => {
      revealLines(el);
      return buildPin(el);
    });
    mm.add(PAGE_MQ.mobile, () => {
      revealLines(el);
      return buildFlow(el);
    });
    mm.add(PAGE_MQ.reduced, () => {
      settleAll(el);
    });
  });

  return (
    <div ref={rootRef}>
      <section data-hero="" className="relative -mt-16 flex min-h-[70svh] items-end overflow-hidden md:-mt-20">
        <div aria-hidden="true" className="teams-grid pointer-events-none absolute inset-0" />
        <div aria-hidden="true" className="teams-drift pointer-events-none absolute inset-0" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-32 sm:px-5 sm:pb-20 sm:pt-40">
          <SplitHeading as="h1" text={forTeams.title} accent={ACCENT} accentClass="text-mint" className="max-w-5xl" />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{forTeams.lede}</p>
          <Cta keys={forTeams.ctas} />
        </div>
      </section>

      <div data-stage="" className="teams-stage mx-auto max-w-6xl px-4 sm:px-5">
        <aside className="teams-rail">
          <ol className="space-y-3">
            {forTeams.items.map((item, index) => (
              <li key={item.title} data-rail-step={index} data-active={index === 0 ? "1" : "0"}>
                <span className="font-mono text-sm tracking-[0.18em]">{pad(index + 1)}</span>
              </li>
            ))}
          </ol>
          <div className="relative mt-6 min-h-[4.5rem]">
            {forTeams.items.map((item, index) => (
              <p
                key={item.title}
                data-rail-title={index}
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 font-serif text-lg leading-tight text-foam ${index === 0 ? "" : "opacity-0"}`}
              >
                {item.title}
              </p>
            ))}
          </div>
          <div className="relative mt-6 h-28 w-px bg-white/15" aria-hidden="true">
            <div data-rail-bar="" className="absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-mint" />
          </div>
        </aside>
        <div data-panels="" className="min-w-0">
          {forTeams.items.map((item, index) => (
            <article key={item.title} data-panel={index} className="teams-panel bg-deep py-14">
              <div className="flex h-full min-h-0 flex-col justify-center gap-5">
                <PanelCopy item={item} index={index} />
                <div className={index === 2 ? "-mt-8 sm:-mt-10" : undefined}>
                  <Chart index={index} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        {billions > 0 ? (
          <p className="font-serif text-6xl leading-none text-radiance sm:text-7xl lg:text-8xl">
            <CountUp to={billions} prefix="$" suffix=" billion" className="font-serif text-6xl text-radiance sm:text-7xl lg:text-8xl" />
          </p>
        ) : null}
        <div className="mt-6">
          <SplitHeading as="h2" text={forTeams.stat} className="max-w-5xl" />
        </div>
        <Cta keys={forTeams.ctas} />
      </section>
    </div>
  );
}
