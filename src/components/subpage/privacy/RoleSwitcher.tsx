"use client";

import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { Flip } from "gsap/Flip";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { pagesUi, privacyPage } from "@/lib/content";
import { gsap, prefersReducedMotion, tokens } from "@/lib/motion-pages";

if (typeof window !== "undefined") gsap.registerPlugin(Flip);

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type PanelId = "hours" | "totals" | "sessions" | "health" | "journal";
type Mode = "clear" | "dim" | "lock";

const PANELS: PanelId[] = ["hours", "totals", "sessions", "health", "journal"];

// Sessions stands for therapy, so the employer lock covers health, therapy and journal.
function modeOf(id: PanelId, role: string): Mode {
  if (role === "You") return "clear";
  if (role === "Your team lead") return id === "hours" ? "clear" : "dim";
  if (role === "HR") return id === "totals" ? "clear" : "dim";
  if (role === "Your therapist") return id === "sessions" ? "clear" : "dim";
  if (role === "Your employer") {
    if (id === "sessions" || id === "health" || id === "journal") return "lock";
    return "dim";
  }
  return "dim";
}

function ordered(role: string) {
  const clear = PANELS.filter((id) => modeOf(id, role) === "clear");
  if (clear.length === 1) return [clear[0], ...PANELS.filter((id) => id !== clear[0])];
  return PANELS;
}

function Bars() {
  const widths = [78, 52, 88, 36, 64];
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2">
      {widths.map((width) => (
        <span key={width} className="block h-2 rounded-full bg-mint/80" style={{ width: `${width}%` }} />
      ))}
    </div>
  );
}

function Ring() {
  return (
    <svg viewBox="0 0 80 80" className="h-24 w-24" aria-hidden="true">
      <circle cx="40" cy="40" r="26" fill="none" stroke="rgba(157,196,190,.28)" strokeWidth="8" />
      <circle
        cx="40"
        cy="40"
        r="26"
        fill="none"
        stroke="#56d4cf"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray="108 164"
        transform="rotate(-90 40 40)"
      />
    </svg>
  );
}

function Sessions() {
  return (
    <div className="grid w-full grid-cols-4 gap-2">
      {Array.from({ length: 8 }, (_, index) => (
        <span key={index} className={`h-8 rounded-md ${index % 3 === 0 ? "bg-mint/30" : "bg-mint/75"}`} />
      ))}
    </div>
  );
}

function Health() {
  return (
    <div className="relative h-24 w-24">
      <span className="absolute inset-0 rounded-full border border-mint/30" />
      <span className="absolute inset-3 rounded-full border border-mint/50" />
      <span className="absolute inset-6 rounded-full bg-mint/40" />
    </div>
  );
}

function Cluster() {
  return (
    <div className="flex max-w-[9rem] flex-wrap justify-center gap-1.5">
      {Array.from({ length: 14 }, (_, index) => (
        <span key={index} className="h-2.5 w-2.5 rounded-full bg-mint" style={{ opacity: 0.35 + (index % 5) * 0.13 }} />
      ))}
    </div>
  );
}

function Graphic({ id }: { id: PanelId }) {
  if (id === "hours") return <Bars />;
  if (id === "totals") return <Ring />;
  if (id === "sessions") return <Sessions />;
  if (id === "health") return <Health />;
  return <Cluster />;
}

function Lock() {
  return (
    <span className="absolute inset-0 grid place-items-center" aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-7 w-7 text-foam">
        <rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}

export function RoleSwitcher() {
  const roles = privacyPage.who;
  const [active, setActive] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const flipState = useRef<Flip.FlipState | null>(null);
  const role = roles[active][0];
  const sentence = roles[active][1];
  const panels = ordered(role);

  function select(next: number) {
    if (next === active) return;
    const grid = gridRef.current;
    if (grid && !prefersReducedMotion()) {
      flipState.current = Flip.getState(grid.querySelectorAll("[data-panel]"));
    }
    setActive(next);
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const key = event.key;
    if (key !== "ArrowRight" && key !== "ArrowLeft" && key !== "ArrowUp" && key !== "ArrowDown" && key !== "Home" && key !== "End") return;
    event.preventDefault();
    const count = roles.length;
    const focused = tabRefs.current.findIndex((tab) => tab === document.activeElement);
    const from = focused >= 0 ? focused : active;
    let next = from;
    if (key === "ArrowRight" || key === "ArrowDown") next = (from + 1) % count;
    if (key === "ArrowLeft" || key === "ArrowUp") next = (from - 1 + count) % count;
    if (key === "Home") next = 0;
    if (key === "End") next = count - 1;
    select(next);
    const tab = tabRefs.current[next];
    tab?.focus();
    if (!tab) return;
    const scroller = event.currentTarget;
    const left = tab.offsetLeft - (scroller.clientWidth - tab.clientWidth) / 2;
    scroller.scrollTo({ left: Math.max(0, left) });
  }

  useIso(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const state = flipState.current;
    flipState.current = null;
    if (state) {
      const hold = grid.offsetHeight;
      grid.style.minHeight = `${hold}px`;
      Flip.from(state, {
        duration: tokens.settle.duration,
        ease: tokens.settle.ease,
        absolute: true,
        nested: true,
        prune: true,
        onComplete: () => {
          grid.style.minHeight = "";
        },
      });
    }
    grid.querySelectorAll<HTMLElement>("[data-graphic]").forEach((graphic) => {
      const mode = graphic.closest<HTMLElement>("[data-panel]")?.dataset.mode;
      const vars = {
        filter: mode === "clear" ? "blur(0px)" : "blur(8px)",
        opacity: mode === "clear" ? 1 : 0.38,
      };
      if (state) gsap.to(graphic, { ...vars, duration: tokens.settle.duration, ease: tokens.settle.ease });
      else gsap.set(graphic, vars);
    });
  }, [active]);

  useIso(() => {
    const grid = gridRef.current;
    const node = grid?.querySelector<HTMLElement>("[data-panel='totals'] [data-jitter]");
    if (!node) return;
    if (role !== "HR" || prefersReducedMotion()) {
      gsap.set(node, { x: 0, y: 0 });
      return;
    }
    let tween: gsap.core.Tween | null = null;
    const loop = () => {
      tween = gsap.to(node, {
        x: gsap.utils.random(-2, 2),
        y: gsap.utils.random(-1.5, 1.5),
        duration: tokens.breath.duration,
        ease: tokens.breath.ease,
        onComplete: loop,
      });
    };
    loop();
    return () => {
      tween?.kill();
      gsap.set(node, { x: 0, y: 0 });
    };
  }, [role]);

  return (
    <section className="relative" aria-labelledby="who-sees-title">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        <h2 id="who-sees-title" className="max-w-4xl font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">
          {privacyPage.whoTitle}
        </h2>
        <div className="mt-8 mb-3 flex items-center gap-6">
          <p id="view-as-label" className="eyebrow text-mint">
            {pagesUi.viewAs}
          </p>
          <p className="eyebrow text-mist">{privacyPage.whoHead[0]}</p>
        </div>
        <div
          role="tablist"
          aria-labelledby="view-as-label"
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          className="flex w-full min-w-0 max-w-full gap-1 overflow-x-auto overscroll-x-contain snap-x snap-mandatory rounded-full bg-white/5 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {roles.map(([name], index) => {
            const selected = index === active;
            return (
              <button
                key={name}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`who-tab-${index}`}
                aria-selected={selected}
                aria-controls="who-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                className={`snap-start min-h-11 shrink-0 touch-manipulation whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold ${
                  selected ? "bg-foam text-ink" : "text-foam hover:bg-white/5"
                }`}
              >
                {name}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="who-panel" aria-labelledby={`who-tab-${active}`} className="mt-6">
          <div className="glass rounded-[28px] p-5 sm:p-7">
            <IllustrativeTag />
            <div ref={gridRef} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3" aria-hidden="true">
              {panels.map((id) => {
                const mode = modeOf(id, role);
                const solo = mode === "clear" && role !== "You";
                return (
                  <div
                    key={id}
                    data-panel={id}
                    data-mode={mode}
                    className={`relative min-h-28 overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] p-4 ${
                      solo ? "z-10 col-span-2 row-span-2 min-h-56 sm:col-span-2" : ""
                    }`}
                  >
                    <div data-graphic="" className="flex h-full items-center justify-center">
                      <div data-jitter="" className="flex h-full w-full items-center justify-center">
                        <Graphic id={id} />
                      </div>
                    </div>
                    {mode === "lock" && <Lock />}
                  </div>
                );
              })}
            </div>
          </div>
          <p className="eyebrow mb-2 mt-6 text-mist">{privacyPage.whoHead[1]}</p>
          <p aria-live="polite" aria-atomic="true" className="max-w-xl text-lg leading-relaxed text-foam">
            {sentence}
          </p>
        </div>
      </div>
    </section>
  );
}
