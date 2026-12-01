"use client";

import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { pagesUi } from "@/lib/content";
import { gsap, tokens } from "@/lib/motion-pages";

const SCALE = 150;

const BARS = [
  { id: "a", start: 124, end: 100 },
  { id: "b", start: 116, end: 100 },
  { id: "c", start: 120, end: 100 },
  { id: "d", start: 76, end: 100 },
  { id: "e", start: 64, end: 100 },
  { id: "f", start: 98, end: 98 },
] as const;

const MOVES = [
  { id: "a", amount: 24, dest: "d", land: 76 },
  { id: "b", amount: 16, dest: "e", land: 64 },
  { id: "c", amount: 20, dest: "e", land: 80 },
] as const;

const SWATCH = ["#2a8f85", "#56d4cf", "#3db8ad", "#f2c46d", "#9dc4be", "#4c6f69"];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function paintRebalance(root: HTMLElement, progress: number) {
  const board = root.querySelector<HTMLElement>("[data-board]");
  if (!board) return;
  const filled = clamp01(progress);

  BARS.forEach((bar) => {
    const fill = root.querySelector<HTMLElement>(`[data-fill="${bar.id}"]`);
    const label = root.querySelector<HTMLElement>(`[data-cap="${bar.id}"]`);
    const value = Math.round(bar.start + (bar.end - bar.start) * filled);
    const base = Math.min(value, 100);
    if (fill) fill.style.width = `${(base / SCALE) * 100}%`;
    if (label) label.textContent = `${pagesUi.capacity} ${value}%`;
  });

  const boardBox = board.getBoundingClientRect();
  if (boardBox.width < 2) return;

  MOVES.forEach((move) => {
    const chip = root.querySelector<HTMLElement>(`[data-chip="${move.id}"]`);
    const src = root.querySelector<HTMLElement>(`[data-track="${move.id}"]`);
    const dest = root.querySelector<HTMLElement>(`[data-track="${move.dest}"]`);
    if (!chip || !src || !dest) return;
    const srcBox = src.getBoundingClientRect();
    const destBox = dest.getBoundingClientRect();
    const x1 = srcBox.left - boardBox.left + (100 / SCALE) * srcBox.width;
    const y1 = srcBox.top - boardBox.top;
    const x2 = destBox.left - boardBox.left + (move.land / SCALE) * destBox.width;
    const y2 = destBox.top - boardBox.top;
    const width = (move.amount / SCALE) * srcBox.width;
    chip.style.width = `${Math.max(2, width)}px`;
    chip.style.height = `${srcBox.height}px`;
    chip.style.transform = `translate(${x1 + (x2 - x1) * progress}px, ${y1 + (y2 - y1) * progress}px)`;
    const fade = filled < 0.84 ? 1 : 1 - (filled - 0.84) / 0.16;
    chip.style.opacity = String(Math.max(0, fade));
  });
}

export function Rebalance() {
  return (
    <div data-chart="rebalance" className="overflow-hidden">
      <div className="mb-4 flex items-center justify-between gap-3">
        <span className="font-mono text-sm uppercase tracking-[0.14em] text-mist">{pagesUi.capacity}</span>
        <IllustrativeTag />
      </div>
      <div data-board="" className="relative">
      <ol className="space-y-3">
        {BARS.map((bar, index) => (
          <li key={bar.id} className="grid grid-cols-[2.25rem_minmax(0,1fr)_8.75rem] items-center gap-3">
            <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/[0.04]">
              <span className="h-3.5 w-3.5 rounded-full" style={{ background: SWATCH[index] }} />
            </span>
            <div data-track={bar.id} className="relative h-3 rounded-full bg-white/10">
              <span
                data-fill={bar.id}
                className="absolute inset-y-0 left-0 rounded-full bg-teal"
                style={{ width: `${(Math.min(bar.end, 100) / SCALE) * 100}%` }}
              />
              <span aria-hidden="true" className="absolute inset-y-[-6px] w-px bg-foam/40" style={{ left: `${(100 / SCALE) * 100}%` }} />
            </div>
            <span data-cap={bar.id} className="font-mono text-sm uppercase tracking-[0.06em] text-mist">
              {pagesUi.capacity} {bar.end}%
            </span>
          </li>
        ))}
      </ol>
        {MOVES.map((move) => (
          <span key={move.id} data-chip={move.id} className="pointer-events-none absolute left-0 top-0 z-10 rounded-full bg-radiance opacity-0" />
        ))}
        <div className="pointer-events-none absolute inset-0 grid grid-cols-[2.25rem_minmax(0,1fr)_8.75rem] gap-3">
          <span />
          <span className="relative">
            <span data-marker="" className="absolute -top-3 bottom-0 w-px bg-radiance" style={{ left: "84%" }}>
              <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 bg-radiance" />
            </span>
          </span>
          <span />
        </div>
      </div>
    </div>
  );
}

function markerTo(root: HTMLElement, left: string) {
  const marker = root.querySelector<HTMLElement>("[data-marker]");
  if (marker) marker.style.left = left;
}

export function settleRebalance(root: HTMLElement) {
  paintRebalance(root, 1);
  markerTo(root, "84%");
  root.querySelectorAll<HTMLElement>("[data-chip]").forEach((chip) => {
    chip.style.opacity = "0";
  });
}

export function primeRebalance(root: HTMLElement) {
  paintRebalance(root, 0);
  markerTo(root, "22%");
}

function tweenRebalance(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number, ease: string) {
  const state = { p: 0 };
  paintRebalance(root, 0);
  markerTo(root, "22%");
  tl.to(
    state,
    {
      p: 1,
      duration: span,
      ease,
      onUpdate: () => {
      root.dataset.progress = String(state.p);
      paintRebalance(root, state.p);
    },
    },
    at,
  );
  const marker = root.querySelector("[data-marker]");
  if (marker) {
    tl.fromTo(marker, { left: "22%" }, { left: "84%", duration: span, ease: "none", immediateRender: false }, at);
  }
  return state;
}

export function scrubRebalance(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number) {
  return tweenRebalance(root, tl, at, span, "back.out(1.4)");
}

export function playRebalance(root: HTMLElement) {
  const tl = gsap.timeline();
  tweenRebalance(root, tl, 0, tokens.reveal.duration, "back.out(1.4)");
  return tl;
}
