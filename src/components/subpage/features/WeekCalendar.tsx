"use client";

import { useRef } from "react";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { SplitHeading } from "@/components/subpage/SplitHeading";
import { CaptionRail, type RailCaption } from "@/components/subpage/features/CaptionRail";
import { artFor } from "@/components/subpage/features/SignatureGlyph";
import { featuresPage, nav, pagesUi, type Item } from "@/lib/content";
import { PAGE_MQ, ScrollTrigger, gsap, revealLines, tokens, usePageScene } from "@/lib/motion-pages";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"] as const;
const ROWS = 10;
const FLOW_HOURS = [8, 9, 10, 11, 12, 13, 14, 15];
const HOUR_MARKS = [8, 12, 16, 18];

const bookedMatch = /^(\d+)(.*)$/.exec(pagesUi.booked);
const BOOKED_START = Number(bookedMatch?.[1] ?? 37);
const BOOKED_REST = bookedMatch?.[2] ?? "";
const BOOKED_CALM = 34;
const DEBT_RUPEES = 18400;

const eyebrow = nav.find((item) => item.href === "/features")?.label ?? "";

type Hue = "teal" | "mint" | "foam";
type Geom = { day: number; start: number; span: number; stack?: number };
type DeskSpec = { id: string; hue: Hue; tremble: number; frames: [Geom, Geom, Geom, Geom, Geom] };
type FlowGeom = { start: number; span: number; stack?: number };
type FlowSpec = { id: string; hue: Hue; tremble: number; pile?: boolean; calmAt: number; frames: FlowGeom[] };

const HUE: Record<Hue, string> = {
  teal: "bg-[#2a8f85]",
  mint: "bg-[#56d4cf]",
  foam: "bg-foam/20",
};

function copy(geom: Geom): Geom {
  return { day: geom.day, start: geom.start, span: geom.span, stack: geom.stack };
}

function still(geom: Geom): DeskSpec["frames"] {
  return [copy(geom), copy(geom), copy(geom), copy(geom), copy(geom)];
}

function flowStill(start: number, span: number): FlowGeom[] {
  return Array.from({ length: 5 }, () => ({ start, span }));
}

const DESKTOP: DeskSpec[] = [
  { id: "m1", hue: "teal", tremble: 0, frames: still({ day: 0, start: 0, span: 4 }) },
  { id: "m2", hue: "mint", tremble: 0, frames: still({ day: 0, start: 4, span: 4 }) },
  { id: "t1", hue: "teal", tremble: 0, frames: still({ day: 1, start: 0, span: 3 }) },
  { id: "t2", hue: "foam", tremble: 0, frames: still({ day: 1, start: 3, span: 3 }) },
  { id: "t3", hue: "mint", tremble: 0, frames: still({ day: 1, start: 6, span: 2 }) },
  {
    id: "t4",
    hue: "teal",
    tremble: 1,
    frames: [
      { day: 1, start: 8, span: 2 },
      { day: 2, start: 1, span: 2 },
      { day: 2, start: 1, span: 2 },
      { day: 2, start: 1, span: 2 },
      { day: 2, start: 1, span: 2 },
    ],
  },
  { id: "w0", hue: "foam", tremble: 0, frames: still({ day: 2, start: 0, span: 1 }) },
  { id: "w1", hue: "mint", tremble: 0, frames: still({ day: 2, start: 3, span: 3 }) },
  { id: "w2", hue: "teal", tremble: 0, frames: still({ day: 2, start: 6, span: 2 }) },
  {
    id: "w3",
    hue: "foam",
    tremble: 1,
    frames: [
      { day: 2, start: 8, span: 2 },
      { day: 2, start: 8, span: 2 },
      { day: 3, start: 0, span: 2 },
      { day: 3, start: 0, span: 2 },
      { day: 3, start: 0, span: 2 },
    ],
  },
  { id: "th", hue: "mint", tremble: 0, frames: still({ day: 3, start: 4, span: 3 }) },
  { id: "f1", hue: "teal", tremble: 0, frames: still({ day: 4, start: 0, span: 4 }) },
  { id: "f2", hue: "mint", tremble: 0, frames: still({ day: 4, start: 4, span: 2 }) },
  {
    id: "f3",
    hue: "foam",
    tremble: 0.6,
    frames: [
      { day: 4, start: 8, span: 1 },
      { day: 4, start: 8, span: 1 },
      { day: 4, start: 8, span: 1 },
      { day: 4, start: 8, span: 1 },
      { day: 4, start: 8, span: 1, stack: 0 },
    ],
  },
  {
    id: "f4",
    hue: "teal",
    tremble: 0.55,
    frames: [
      { day: 4, start: 9, span: 1 },
      { day: 4, start: 9, span: 1 },
      { day: 4, start: 9, span: 1 },
      { day: 4, start: 9, span: 1 },
      { day: 4, start: 9, span: 1, stack: 1 },
    ],
  },
];

const FLOW: FlowSpec[] = [
  { id: "a", hue: "teal", tremble: 0, calmAt: 99, frames: flowStill(0, 1) },
  { id: "b", hue: "mint", tremble: 0, calmAt: 99, frames: flowStill(2, 2) },
  { id: "c", hue: "foam", tremble: 0, calmAt: 99, frames: flowStill(4, 1) },
  {
    id: "d",
    hue: "teal",
    tremble: 1,
    calmAt: 1,
    frames: [
      { start: 7, span: 1 },
      { start: 1, span: 1 },
      { start: 1, span: 1 },
      { start: 1, span: 1 },
      { start: 1, span: 1 },
    ],
  },
  {
    id: "e",
    hue: "foam",
    tremble: 1,
    calmAt: 2,
    frames: [
      { start: 6, span: 1 },
      { start: 6, span: 1 },
      { start: 5, span: 1 },
      { start: 5, span: 1 },
      { start: 5, span: 1 },
    ],
  },
  {
    id: "f",
    hue: "mint",
    tremble: 0.6,
    pile: true,
    calmAt: 4,
    frames: [
      { start: 7, span: 1 },
      { start: 7, span: 1 },
      { start: 7, span: 1 },
      { start: 7, span: 1 },
      { start: 7, span: 1, stack: 0 },
    ],
  },
];

function must(title: string, items: Item[]) {
  const found = items.find((item) => item.title === title);
  if (!found) throw new Error(title);
  return found;
}

const shield = must("Focus Shield and Pushback Copilot", featuresPage.signature);
const fair = must("Fair Assign", featuresPage.groups.find((group) => group.id === "fix-the-work")?.items ?? []);
const deadlines = must("Honest Deadlines", featuresPage.signature);
const debt = must("Load Debt", featuresPage.signature);

const CAPTIONS: RailCaption[] = [
  { id: "shield", title: shield.title, body: shield.body, art: artFor(shield.title) },
  { id: "fair", title: fair.title, body: fair.body },
  { id: "deadlines", title: deadlines.title, body: deadlines.body, art: artFor(deadlines.title) },
  { id: "debt", title: debt.title, body: debt.body, art: artFor(debt.title) },
  { id: "lede", body: featuresPage.lede },
];

const easeIO = gsap.parseEase("power3.inOut");

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function fadeWindow(time: number, start: number, end: number) {
  const edge = 0.1;
  if (time <= start || time >= end) return 0;
  if (time < start + edge) return (time - start) / edge;
  if (time > end - edge) return (end - time) / edge;
  return 1;
}

function undoPulse(time: number, start: number, end: number) {
  const rise = start + (end - start) * 0.18;
  const fall = start + (end - start) * 0.62;
  if (time <= start || time >= end) return 0;
  if (time < rise) return (time - start) / (rise - start);
  if (time > fall) return (end - time) / (end - fall);
  return 1;
}

function captionId(time: number, marks: number[]) {
  const ids = ["shield", "fair", "deadlines", "debt", "lede"];
  let index = 0;
  marks.forEach((mark, i) => {
    if (time >= mark - 0.04) index = i;
  });
  return ids[index] ?? "shield";
}

function DeskBlock({ spec }: { spec: DeskSpec }) {
  const geom = spec.frames[0];
  return (
    <div
      data-block={spec.id}
      data-flip-id={spec.id}
      className={`feat-block${spec.tremble ? " is-tremble" : ""}`}
      style={{
        top: `${(geom.start / ROWS) * 100}%`,
        height: `calc(${(geom.span / ROWS) * 100}% - 4px)`,
        left: 2,
        right: 2,
        ["--tremble" as string]: `${spec.tremble || 0}px`,
      }}
    >
      <div className={`feat-tremble-inner ring-1 ring-inset ring-white/10 ${HUE[spec.hue]}`} />
    </div>
  );
}

function FlowCalendar() {
  return (
    <div className="flow-calendar glass mx-auto mt-8 w-full max-w-md rounded-[28px] p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-mint">{pagesUi.week}</span>
        <IllustrativeTag />
      </div>
      <div className="grid grid-cols-[1.35rem_minmax(0,1fr)] gap-2">
        <div className="grid grid-rows-8 text-[10px] leading-none text-mist" aria-hidden="true">
          {FLOW_HOURS.map((hour) => (
            <span key={hour} className="tabular-nums">
              {hour}
            </span>
          ))}
        </div>
        <div className="relative min-w-0">
          <div data-flow-day className="flow-day">
            {FLOW.map((block) => {
              const start = block.frames[0];
              const end = block.frames[block.frames.length - 1];
              return (
                <div
                  key={block.id}
                  data-flow-block={block.id}
                  data-flip-id={`flow-${block.id}`}
                  data-calm={end.stack != null ? "stack" : "slot"}
                  className={`flow-block${block.pile ? " flow-pile" : ""}${block.tremble ? " is-tremble" : ""}`}
                  style={{
                    ["--row" as string]: `${start.start + 1} / span ${start.span}`,
                    ["--calm-row" as string]: end.stack != null ? "auto" : `${end.start + 1} / span ${end.span}`,
                    ["--stack" as string]: String(end.stack ?? 0),
                    ["--tremble" as string]: `${block.tremble || 0}px`,
                  }}
                >
                  <div className={`flow-block-fill ring-1 ring-inset ring-white/10 ${HUE[block.hue]}`} />
                </div>
              );
            })}
          </div>
          <div
            data-flow-line
            className="flow-line pointer-events-none absolute inset-x-0 z-10 border-t border-dashed"
            style={{ top: "75%" }}
          >
            <span className="absolute -top-2.5 right-0 bg-deep px-1 text-[10px] font-semibold text-current">{pagesUi.hourLine}</span>
          </div>
          <div data-flow-marker className="flow-marker pointer-events-none absolute inset-x-0 z-20 h-px bg-radiance" style={{ top: "18%" }} aria-hidden="true">
            <span className="absolute -left-0.5 -top-1 h-2 w-2 rotate-45 border border-radiance bg-deep" />
          </div>
          <div
            data-flow-ghost
            className="flow-ghost pointer-events-none absolute z-[1] rounded-lg border border-dashed border-radiance/80 bg-radiance/20"
            style={{ top: "75%", height: "22%", left: "6%", right: "6%" }}
            aria-hidden="true"
          />
          <span data-flow-chip="tomorrow" className="flow-chip pointer-events-none absolute left-0 top-7 z-20 max-w-full whitespace-nowrap rounded-full border border-white/15 bg-deep/90 px-2 py-1 text-[11px] text-foam">
            {pagesUi.tomorrow}
          </span>
          <span data-flow-chip="move" className="flow-chip pointer-events-none absolute left-0 z-20 max-w-full whitespace-nowrap rounded-full border border-white/15 bg-deep/90 px-2 py-1 text-[11px] text-foam" style={{ top: "58%" }}>
            {pagesUi.moveTo}
          </span>
        </div>
      </div>
      <div data-flow-stack className="relative mt-3 h-8" />
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="min-w-0 text-sm text-foam">
          <span className="flow-gauge-start">
            <span data-flow-gauge>{BOOKED_START}</span>
            {BOOKED_REST}
          </span>
          <span className="flow-gauge-calm">
            {BOOKED_CALM}
            {BOOKED_REST}
          </span>
        </p>
        <button type="button" tabIndex={-1} aria-hidden="true" data-flow-undo className="flow-undo min-h-11 shrink-0 rounded-full border border-white/20 px-4 text-sm font-semibold text-foam">
          {pagesUi.undo}
        </button>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <p className="font-serif text-2xl text-radiance">
          <span data-flow-rupee className="flow-rupee-live">
            {pagesUi.rupee}0
          </span>
          <span className="flow-rupee-final">
            {pagesUi.rupee}18,400
          </span>
        </p>
        <IllustrativeTag />
      </div>
    </div>
  );
}

type CapAnim = { el: HTMLElement; lines: Element[]; glyph: HTMLElement | null };

function buildDesktop(root: HTMLElement) {
  const pin = root.querySelector<HTMLElement>("[data-pin]");
  const board = root.querySelector<HTMLElement>("[data-board]");
  if (!pin || !board) return;
  const days = [...board.querySelectorAll<HTMLElement>("[data-day]")];
  const stack = board.querySelector<HTMLElement>("[data-stack]");
  const line = board.querySelector<HTMLElement>("[data-line]");
  const marker = board.querySelector<HTMLElement>("[data-marker]");
  const ghost = board.querySelector<HTMLElement>("[data-ghost]");
  const tomorrow = board.querySelector<HTMLElement>("[data-chip='tomorrow']");
  const moveChip = board.querySelector<HTMLElement>("[data-chip='move']");
  const debtWrap = board.querySelector<HTMLElement>("[data-debt]");
  const rupee = board.querySelector<HTMLElement>("[data-rupee]");
  const gauge = pin.querySelector<HTMLElement>("[data-gauge-num]");
  const undo = pin.querySelector<HTMLElement>("[data-undo]");
  const blockEls = [...board.querySelectorAll<HTMLElement>("[data-block]")];
  const byId = new Map(blockEls.map((el) => [el.dataset.block ?? "", el]));
  if (!stack || !line || !marker || !ghost || !tomorrow || !moveChip || !debtWrap || !rupee || !gauge || !undo || days.length !== 5) return;

  const splits: SplitText[] = [];
  const caps: CapAnim[] = [...pin.querySelectorAll<HTMLElement>("[data-caption]")].map((el) => {
    el.classList.remove("feat-cap-idle");
    const lines: Element[] = [];
    el.querySelectorAll<HTMLElement>("[data-cap-line]").forEach((node) => {
      if (!node.textContent?.trim()) return;
      const split = SplitText.create(node, { type: "lines", mask: "lines", aria: "auto", deepSlice: false });
      splits.push(split);
      lines.push(...split.lines);
    });
    return { el, lines, glyph: el.querySelector<HTMLElement>(".feat-glyph") };
  });

  const D = tokens.settle.duration;
  const hold = 0.18;
  const tShield = hold;
  const tFair = hold + D;
  const tDead = hold + D * 2;
  const tDebt = hold + D * 3;
  const tCalm = hold + D * 4;
  const end = tCalm + D * 0.55;
  const capMarks = [0, tFair, tDead, tDebt, tCalm];

  const tl = gsap.timeline({ paused: true });
  let trigger: ScrollTrigger | null = null;
  let lastW = 0;
  let lastH = 0;

  const resetEl = (el: HTMLElement) => {
    const tremble = el.style.getPropertyValue("--tremble");
    Flip.killFlipsOf(el, false);
    gsap.set(el, { clearProps: "all" });
    if (tremble) el.style.setProperty("--tremble", tremble);
  };

  const placeIn = (el: HTMLElement, geom: Geom) => {
    resetEl(el);
    if (geom.stack != null) {
      stack.appendChild(el);
      el.style.position = "absolute";
      el.style.left = "0px";
      el.style.width = "100%";
      el.style.top = `${geom.stack * 14}px`;
      el.style.height = "46%";
      el.style.zIndex = String(4 + geom.stack);
      return;
    }
    const day = days[geom.day];
    const first = day.querySelector<HTMLElement>(`[data-slot="${geom.day}-${geom.start}"]`);
    const last = day.querySelector<HTMLElement>(`[data-slot="${geom.day}-${geom.start + geom.span - 1}"]`);
    day.appendChild(el);
    const dayBox = day.getBoundingClientRect();
    const a = first?.getBoundingClientRect();
    const b = last?.getBoundingClientRect();
    el.style.position = "absolute";
    el.style.left = "2px";
    el.style.width = `${Math.max(8, dayBox.width - 4)}px`;
    el.style.top = a ? `${a.top - dayBox.top}px` : "0px";
    el.style.height = a && b ? `${Math.max(8, b.bottom - a.top)}px` : "12%";
    el.style.zIndex = "2";
  };

  const addFlip = (els: HTMLElement[], from: Geom[], to: Geom[], at: number) => {
    els.forEach((el, index) => placeIn(el, from[index]));
    const state = Flip.getState(els, { simple: true });
    els.forEach((el, index) => placeIn(el, to[index]));
    // Paused so the flip does not play on the global timeline before it is nested.
    // The end callback finalizes transforms, which pins a scrubbed flip at its destination.
    const flip = Flip.from(state, {
      duration: D,
      ease: "power3.inOut",
      absolute: true,
      simple: true,
      paused: true,
      clearProps: false,
    });
    flip.getChildren(true, true, true).forEach((child) => {
      const tween = child as gsap.core.Tween;
      const targets = typeof tween.targets === "function" ? tween.targets() : [];
      const hasElement = targets.some((target) => target instanceof Element);
      if (!hasElement && child.duration() === 0) child.kill();
    });
    tl.add(flip, at);
    // A paused child has timeScale 0, so the parent scrub skips it. Unpause after nesting.
    flip.paused(false);
    // Flip.revert() jumps to the end and kills the tween. ScrollTrigger refresh must not do that.
    flip.revert = () => {
      flip.progress(0, true);
      return flip;
    };
  };

  const specOf = (id: string) => DESKTOP.find((item) => item.id === id)!;

  const chipAt = (chip: HTMLElement, geom: Geom) => {
    const slot = days[geom.day]?.querySelector<HTMLElement>(`[data-slot="${geom.day}-${geom.start}"]`);
    if (!slot) return;
    const boardBox = board.getBoundingClientRect();
    const box = slot.getBoundingClientRect();
    chip.style.left = `${box.left - boardBox.left}px`;
    chip.style.top = `${Math.max(0, box.top - boardBox.top - 26)}px`;
  };

  const sync = (time: number) => {
    const debtP = easeIO(clamp01((time - tDebt) / D));
    const calmP = easeIO(clamp01((time - tCalm) / Math.max(0.2, end - tCalm)));
    const slide = easeIO(clamp01((time - tDead) / D));
    marker.style.left = `${16 + slide * 66}%`;
    marker.style.opacity = String(fadeWindow(time, tDead, tCalm));
    ghost.style.opacity = String(0.42 * fadeWindow(time, tDead, tDead + D));
    tomorrow.style.opacity = String(fadeWindow(time, tShield + 0.04, tFair));
    moveChip.style.opacity = String(fadeWindow(time, tFair + 0.04, tDead));
    rupee.textContent = `${pagesUi.rupee}${Math.round(debtP * DEBT_RUPEES).toLocaleString("en-IN")}`;
    debtWrap.style.opacity = String(clamp01((time - tDebt) / 0.12));
    gauge.textContent = String(Math.round(BOOKED_START + (BOOKED_CALM - BOOKED_START) * calmP));
    undo.style.opacity = String(undoPulse(time, tCalm, end));
    const calm = time >= tCalm;
    line.style.color = calm ? "#56d4cf" : "#f2c46d";
    line.style.borderColor = calm ? "#56d4cf" : "#f2c46d";
    const stopAt: Record<string, number> = { t4: tShield, w3: tFair, f3: tDebt, f4: tDebt };
    blockEls.forEach((el) => {
      const stop = stopAt[el.dataset.block ?? ""];
      if (stop == null) return;
      el.classList.toggle("is-tremble", time < stop);
    });
    const active = captionId(time, capMarks);
    caps.forEach((cap) => {
      cap.el.setAttribute("aria-hidden", cap.el.dataset.caption === active ? "false" : "true");
    });
    pin.dataset.progress = (time / end).toFixed(3);
  };
  // Scrub advances the timeline on the ticker, between ScrollTrigger scroll events.
  tl.eventCallback("onUpdate", () => sync(tl.time()));

  const wireCaptions = () => {
    const swap = 0.12;
    caps.forEach((cap, index) => {
      gsap.set(cap.lines, { yPercent: index === 0 ? 0 : 110 });
      if (cap.glyph) gsap.set(cap.glyph, { opacity: index === 0 ? 1 : 0 });
      const start = capMarks[index] ?? 0;
      const next = capMarks[index + 1];
      if (index > 0 && cap.lines.length) {
        tl.fromTo(
          cap.lines,
          { yPercent: 110 },
          { yPercent: 0, duration: swap, stagger: 0.015, ease: "expo.out", immediateRender: false },
          Math.max(0, start - swap * 0.2),
        );
        if (cap.glyph) {
          tl.fromTo(cap.glyph, { opacity: 0 }, { opacity: 1, duration: swap, immediateRender: false }, Math.max(0, start - swap * 0.2));
        }
      }
      if (next != null && cap.lines.length) {
        tl.to(cap.lines, { yPercent: -110, duration: swap * 0.85, stagger: 0.01, ease: "power3.inOut" }, next - swap);
        if (cap.glyph) tl.to(cap.glyph, { opacity: 0, duration: swap * 0.85 }, next - swap);
      }
    });
  };

  const rebuild = () => {
    if (!pin.isConnected) return;
    const box = board.getBoundingClientRect();
    if (box.width < 8) return;
    // Scroll-linked refreshes must not rebuild the scrub timeline; only a real size change does.
    if (tl.totalDuration() > 0 && Math.abs(box.width - lastW) < 1 && Math.abs(box.height - lastH) < 1) return;
    lastW = box.width;
    lastH = box.height;
    const refreshing = Boolean((ScrollTrigger as unknown as { isRefreshing?: boolean }).isRefreshing);
    const progress = trigger && !refreshing ? trigger.progress : 0;
    blockEls.forEach((el) => Flip.killFlipsOf(el, false));
    Flip.killFlipsOf(ghost, false);
    tl.clear();
    DESKTOP.forEach((spec) => {
      const el = byId.get(spec.id);
      if (!el) return;
      const moves = spec.frames.some((frame, index) => index > 0 && (frame.day !== spec.frames[0].day || frame.start !== spec.frames[0].start || frame.stack != null));
      if (!moves) placeIn(el, spec.frames[0]);
    });
    const t4 = specOf("t4");
    const w3 = specOf("w3");
    const f3 = specOf("f3");
    const f4 = specOf("f4");
    addFlip([byId.get("t4")!], [t4.frames[0]], [t4.frames[1]], tShield);
    addFlip([byId.get("w3")!], [w3.frames[1]], [w3.frames[2]], tFair);
    addFlip([ghost], [{ day: 2, start: 8, span: 2 }], [{ day: 3, start: 8, span: 2 }], tDead);
    addFlip([byId.get("f3")!, byId.get("f4")!], [f3.frames[3], f4.frames[3]], [f3.frames[4], f4.frames[4]], tDebt);
    const boundary = days[0].querySelector<HTMLElement>("[data-slot='0-8']");
    if (boundary) {
      const boardBox = board.getBoundingClientRect();
      line.style.top = `${boundary.getBoundingClientRect().top - boardBox.top}px`;
    }
    const stackBox = stack.getBoundingClientRect();
    const boardBox = board.getBoundingClientRect();
    debtWrap.style.left = `${stackBox.left - boardBox.left}px`;
    debtWrap.style.top = `${Math.max(0, stackBox.top - boardBox.top - 36)}px`;
    chipAt(tomorrow, t4.frames[1]);
    chipAt(moveChip, w3.frames[2]);
    wireCaptions();
    tl.set({}, {}, end);
    if (!refreshing) tl.progress(progress);
    sync(tl.time());
  };

  const onRefresh = () => sync(tl.time());
  ScrollTrigger.addEventListener("refreshInit", rebuild);
  ScrollTrigger.addEventListener("refresh", onRefresh);
  rebuild();

  trigger = ScrollTrigger.create({
    trigger: pin,
    start: "top top",
    end: () => `+=${Math.round(window.innerHeight * 4)}`,
    pin: true,
    scrub: tokens.scrub.soft,
    animation: tl,
    // invalidateOnRefresh reverts the timeline, and Flip's revert locks blocks at the destination.
    anticipatePin: 1,
    onUpdate: () => sync(tl.time()),
  });
  sync(tl.time());

  return () => {
    ScrollTrigger.removeEventListener("refreshInit", rebuild);
    ScrollTrigger.removeEventListener("refresh", onRefresh);
    trigger?.kill();
    splits.forEach((split) => split.revert());
  };
}

function buildMobile(root: HTMLElement) {
  const day = root.querySelector<HTMLElement>("[data-flow-day]");
  const stack = root.querySelector<HTMLElement>("[data-flow-stack]");
  if (!day || !stack) return;
  const blocks = [...root.querySelectorAll<HTMLElement>("[data-flow-block]")];
  const byId = new Map(blocks.map((el) => [el.dataset.flowBlock ?? "", el]));
  let applied = 0;
  let raf = 0;
  let pending = 0;
  let gen = 0;

  const apply = (frame: number) => {
    const index = Math.min(frame, 4);
    FLOW.forEach((spec) => {
      const el = byId.get(spec.id);
      if (!el) return;
      const geom = spec.frames[index];
      el.classList.toggle("is-tremble", spec.tremble > 0 && frame < spec.calmAt);
      if (geom.stack != null) {
        stack.appendChild(el);
        el.style.position = "absolute";
        el.style.left = "0px";
        el.style.right = "0px";
        el.style.width = "auto";
        el.style.top = `${geom.stack * 10}px`;
        el.style.height = "1.35rem";
        el.style.gridRow = "auto";
        el.style.setProperty("--row", "auto");
        el.style.margin = "0";
        return;
      }
      if (el.parentElement !== day) day.appendChild(el);
      const row = `${geom.start + 1} / span ${geom.span}`;
      el.style.position = "";
      el.style.left = "";
      el.style.right = "";
      el.style.top = "";
      el.style.height = "";
      el.style.width = "";
      el.style.margin = "";
      el.style.gridRow = row;
      el.style.setProperty("--row", row);
    });
  };

  const paint = (frame: number, jumped: boolean) => {
    const tomorrow = root.querySelector<HTMLElement>("[data-flow-chip='tomorrow']");
    const move = root.querySelector<HTMLElement>("[data-flow-chip='move']");
    const ghost = root.querySelector<HTMLElement>("[data-flow-ghost]");
    const marker = root.querySelector<HTMLElement>("[data-flow-marker]");
    const line = root.querySelector<HTMLElement>("[data-flow-line]");
    const gauge = root.querySelector<HTMLElement>("[data-flow-gauge]");
    const rupee = root.querySelector<HTMLElement>("[data-flow-rupee]");
    const undo = root.querySelector<HTMLElement>("[data-flow-undo]");
    const fade = (el: HTMLElement | null, opacity: number) => {
      if (!el) return;
      gsap.to(el, { opacity, duration: jumped ? 0 : tokens.settle.duration, ease: "power3.inOut", overwrite: "auto" });
    };
    fade(tomorrow, frame === 1 ? 1 : 0);
    fade(move, frame === 2 ? 1 : 0);
    if (frame === 3 && !jumped && ghost && marker) {
      gsap.fromTo(ghost, { opacity: 0 }, { opacity: 0.45, duration: 0.28, yoyo: true, repeat: 1, ease: "power3.inOut" });
      gsap.fromTo(marker, { top: "18%", opacity: 0 }, { top: "78%", opacity: 1, duration: tokens.settle.duration, ease: "power3.inOut" });
      gsap.to(marker, { opacity: 0, duration: 0.2, delay: tokens.settle.duration });
    }
    if (frame >= 4 && rupee) {
      rupee.style.opacity = "1";
      if (jumped) rupee.textContent = `${pagesUi.rupee}18,400`;
      else {
        const state = { n: 0 };
        gsap.to(state, {
          n: DEBT_RUPEES,
          duration: tokens.settle.duration,
          ease: "power3.inOut",
          onUpdate: () => {
            rupee.textContent = `${pagesUi.rupee}${Math.round(state.n).toLocaleString("en-IN")}`;
          },
        });
      }
    }
    if (frame >= 5) {
      if (gauge) gauge.textContent = String(BOOKED_CALM);
      if (line) {
        line.style.color = "#56d4cf";
        line.style.borderColor = "#56d4cf";
      }
      blocks.forEach((el) => el.classList.remove("is-tremble"));
      if (undo) {
        if (jumped) gsap.set(undo, { opacity: 0 });
        else gsap.fromTo(undo, { opacity: 0 }, { opacity: 1, duration: 0.25, yoyo: true, repeat: 1, ease: "power3.inOut" });
      }
    }
  };

  const releaseFlipStyles = () => {
    blocks.forEach((el) => {
      gsap.set(el, {
        clearProps: "transform,x,y,scale,rotate,skew,width,height,top,left,right,position,maxWidth,maxHeight,minWidth,minHeight",
      });
    });
  };

  const playTo = (frame: number) => {
    if (frame <= applied) return;
    const token = ++gen;
    const jumped = frame - applied > 1;
    const state = Flip.getState(blocks, { simple: true });
    apply(frame);
    applied = frame;
    Flip.from(state, {
      duration: tokens.settle.duration,
      ease: "power3.inOut",
      absolute: true,
      simple: true,
      prune: true,
      clearProps: false,
      onComplete: () => {
        if (token !== gen) return;
        releaseFlipStyles();
        apply(frame);
      },
    });
    paint(frame, jumped);
  };

  const request = (frame: number) => {
    pending = Math.max(pending, frame);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => playTo(pending));
  };

  const triggers = [...root.querySelectorAll<HTMLElement>("[data-flow-caption]")].map((cap, index) =>
    ScrollTrigger.create({
      trigger: cap,
      start: "top bottom",
      once: true,
      invalidateOnRefresh: true,
      onEnter: () => request(index + 1),
    }),
  );

  return () => {
    cancelAnimationFrame(raf);
    triggers.forEach((trigger) => trigger.kill());
  };
}

export function WeekCalendar() {
  const rootRef = useRef<HTMLElement>(null);

  usePageScene(rootRef, (mm, el) => {
    mm.add(PAGE_MQ.desktop, () => {
      const pin = el.querySelector<HTMLElement>(".feat-pin");
      if (pin) revealLines(pin);
      return buildDesktop(el);
    });
    mm.add(PAGE_MQ.mobile, () => {
      const flow = el.querySelector<HTMLElement>(".feat-flow");
      if (flow) revealLines(flow);
      return buildMobile(el);
    });
  });

  return (
    <section ref={rootRef} className="relative">
      <div className="feat-pin">
        <div data-pin className="flex h-[100svh] items-center overflow-hidden px-4 pb-3 pt-20 sm:px-5">
          <div className="mx-auto grid h-[calc(100svh-5.5rem)] w-full max-w-6xl min-h-0 grid-cols-2 items-center gap-6">
            <div className="min-w-0">
              <p className="eyebrow mb-4 text-mint">{eyebrow}</p>
              <SplitHeading as="h1" text={featuresPage.title} className="max-w-xl" />
              <p className="mt-4 max-w-md text-base leading-relaxed text-mist sm:text-lg">{featuresPage.lede}</p>
              <CaptionRail captions={CAPTIONS} />
            </div>
            <div className="flex h-full min-h-0 min-w-0 flex-col justify-center">
              <div className="glass flex h-full max-h-full min-h-0 flex-col rounded-[28px] p-3 sm:p-4">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="eyebrow text-mint">{pagesUi.week}</span>
                  <IllustrativeTag />
                </div>
                <div className="grid min-h-0 flex-1 grid-cols-[1.35rem_minmax(0,1fr)] grid-rows-[auto_minmax(180px,1fr)] gap-x-1">
                  <div />
                  <div className="grid grid-cols-5 pb-1 text-center text-[11px] font-semibold tracking-wide text-mist">
                    {DAYS.map((day) => (
                      <div key={day}>{day}</div>
                    ))}
                  </div>
                  <div className="relative" aria-hidden="true">
                    {HOUR_MARKS.map((hour) => (
                      <span
                        key={hour}
                        className="absolute right-0 -translate-y-1/2 text-[10px] tabular-nums text-mist"
                        style={{ top: `${((hour - 8) / ROWS) * 100}%` }}
                      >
                        {hour}
                      </span>
                    ))}
                  </div>
                  <div data-board className="feat-board relative h-full min-h-[180px]">
                    <div className="grid h-full grid-cols-5">
                      {DAYS.map((label, day) => (
                        <div key={label} data-day={day} className="relative h-full">
                          <div className="pointer-events-none grid h-full grid-rows-10 gap-y-1">
                            {Array.from({ length: ROWS }, (_, hour) => (
                              <div key={hour} data-slot={`${day}-${hour}`} />
                            ))}
                          </div>
                          {DESKTOP.filter((spec) => spec.frames[0].day === day).map((spec) => (
                            <DeskBlock key={spec.id} spec={spec} />
                          ))}
                        </div>
                      ))}
                    </div>
                    <div data-stack className="pointer-events-none absolute bottom-[7%] right-[3%] h-[28%] w-[32%]" />
                    <div
                      data-line
                      className="pointer-events-none absolute inset-x-0 z-30 border-t border-dashed"
                      style={{ top: "80%", color: "#f2c46d", borderColor: "#f2c46d" }}
                    >
                      <span className="absolute -top-2.5 right-0 bg-deep px-1 text-[10px] font-semibold text-current">{pagesUi.hourLine}</span>
                    </div>
                    <div data-marker className="pointer-events-none absolute bottom-0 top-0 z-20 w-px bg-radiance opacity-0" style={{ left: "16%" }} aria-hidden="true">
                      <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border border-radiance bg-deep" />
                    </div>
                    <div data-ghost data-flip-id="ghost" className="feat-block opacity-0" aria-hidden="true">
                      <div className="feat-tremble-inner border border-dashed border-radiance/80 bg-radiance/15" />
                    </div>
                    <span data-chip="tomorrow" className="pointer-events-none absolute z-40 whitespace-nowrap rounded-full border border-white/15 bg-deep/90 px-2 py-1 text-[11px] text-foam opacity-0">
                      {pagesUi.tomorrow}
                    </span>
                    <span data-chip="move" className="pointer-events-none absolute z-40 whitespace-nowrap rounded-full border border-white/15 bg-deep/90 px-2 py-1 text-[11px] text-foam opacity-0">
                      {pagesUi.moveTo}
                    </span>
                    <div data-debt className="pointer-events-none absolute z-40 opacity-0">
                      <p className="font-serif text-xl text-radiance sm:text-2xl">
                        <span data-rupee>
                          {pagesUi.rupee}0
                        </span>
                      </p>
                      <IllustrativeTag className="mt-1" />
                    </div>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between gap-3">
                  <p className="text-sm text-foam">
                    <span data-gauge-num>{BOOKED_START}</span>
                    {BOOKED_REST}
                  </p>
                  <button type="button" tabIndex={-1} aria-hidden="true" data-undo className="min-h-11 shrink-0 rounded-full border border-white/20 px-4 text-sm font-semibold text-foam opacity-0">
                    {pagesUi.undo}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="feat-flow mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20">
        <p className="eyebrow mb-5 text-mint">{eyebrow}</p>
        <SplitHeading as="h1" text={featuresPage.title} className="max-w-4xl" />
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">{featuresPage.lede}</p>
        <FlowCalendar />
        <CaptionRail captions={CAPTIONS} stacked={false} />
      </div>
    </section>
  );
}
