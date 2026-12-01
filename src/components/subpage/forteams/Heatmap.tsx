"use client";

import { Fragment } from "react";
import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { pagesUi } from "@/lib/content";
import { gsap, tokens } from "@/lib/motion-pages";

type Team = {
  id: number;
  size: number;
  hidden: boolean;
  cells: number[];
  pct: number;
};

const TEAL = [0x2a, 0x8f, 0x85];
const GOLD = [0xf2, 0xc4, 0x6d];
const SIZES = [12, 5, 15, 9, 6, 11, 18, 7, 10, 16, 8, 13];
const TRENDING = new Set([0, 2, 5, 9]);
const COMPACT_INDEXES = [0, 1, 2, 4, 5, 7];
const CELL = 10;

function mulberry32(seed: number) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function mix(t: number) {
  const clamped = Math.min(1, Math.max(0, t));
  const rgb = TEAL.map((channel, index) => Math.round(channel + (GOLD[index] - channel) * clamped));
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function buildTeams(): Team[] {
  const rand = mulberry32(20261201);
  return SIZES.map((size, index) => {
    const trend = TRENDING.has(index) ? 0.07 : 0.01;
    const base = 0.22 + rand() * 0.38;
    const cells = Array.from({ length: 8 }, (_, week) => {
      const noise = (rand() - 0.5) * 0.16;
      return Math.min(1, Math.max(0.05, base + trend * week + noise));
    });
    const pct = Math.round(48 + cells[cells.length - 1] * 96);
    return { id: index + 1, size, hidden: size < 8, cells, pct };
  });
}

const ALL_TEAMS = buildTeams();

const compactTeams = COMPACT_INDEXES.map((index) => {
  const team = ALL_TEAMS[index];
  const cells = team.cells.slice(0, 6);
  return { ...team, cells, pct: Math.round(48 + cells[cells.length - 1] * 96) };
});

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function pressurePath(teams: Team[]) {
  const cols = teams[0]?.cells.length ?? 1;
  const rows = teams.length;
  const points = Array.from({ length: cols }, (_, col) => {
    let weight = 0;
    let acc = 0;
    teams.forEach((team, row) => {
      if (team.hidden) return;
      const sample = 0.2 + team.cells[col];
      acc += (row + 0.5) * sample;
      weight += sample;
    });
    return { x: (col + 0.5) * CELL, y: (weight ? acc / weight : rows / 2) * CELL };
  });
  if (!points.length) return "";
  let d = `M 0 ${points[0].y.toFixed(2)} L ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const next = points[i];
    const mx = (prev.x + next.x) / 2;
    const my = (prev.y + next.y) / 2;
    d += ` Q ${prev.x.toFixed(2)} ${prev.y.toFixed(2)} ${mx.toFixed(2)} ${my.toFixed(2)}`;
  }
  const last = points[points.length - 1];
  d += ` T ${(cols * CELL).toFixed(2)} ${last.y.toFixed(2)}`;
  return d;
}

function HeatGrid({ teams, dots, variant }: { teams: Team[]; dots: number; variant: "full" | "compact" }) {
  const weeks = teams[0]?.cells.length ?? 1;
  const path = pressurePath(teams);
  const fieldHeight = teams.length > 8 ? "clamp(300px, 42svh, 440px)" : "clamp(220px, 40svh, 360px)";
  return (
    <div data-heat-variant={variant} data-rows={teams.length} data-cols={weeks} className="overflow-hidden">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="font-mono text-sm uppercase tracking-[0.14em] text-mist">{pagesUi.week}</span>
        <IllustrativeTag />
      </div>
      <div
        className="relative grid items-stretch gap-x-2 gap-y-1"
        style={{
          height: fieldHeight,
          gridTemplateColumns: "2.6rem minmax(4.5rem, 6.5rem) minmax(0, 1fr)",
          gridTemplateRows: `auto repeat(${teams.length}, minmax(0, 1fr))`,
        }}
      >
        <span className="self-center font-mono text-sm uppercase leading-none tracking-[0.08em] text-mist">{pagesUi.team}</span>
        <span className="self-center font-mono text-sm uppercase leading-none tracking-[0.08em] text-mist">{pagesUi.capacity}</span>
        <div className="grid min-w-0 self-center" style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}>
          {Array.from({ length: weeks }, (_, week) => (
            <span key={week} className="text-center font-mono text-sm leading-none tracking-[0.06em] text-mist">
              {pad(week + 1)}
            </span>
          ))}
        </div>
        {teams.map((team) => (
          <Fragment key={team.id}>
            <span className="self-center font-mono text-sm leading-none tracking-[0.08em] text-mist">{pad(team.id)}</span>
            <span className={`self-center font-mono text-sm uppercase leading-none tracking-[0.06em] ${team.hidden ? "text-foam" : "text-foam/85"}`}>
              {team.hidden ? pagesUi.hidden : `${team.pct}%`}
            </span>
            <div
              className={`grid h-full min-h-0 gap-1 self-stretch overflow-hidden ${team.hidden ? "blur-[7px]" : ""}`}
              style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
            >
              {team.cells.map((value, col) => (
                <span
                  key={`${team.id}-${col}`}
                  data-heat-cell=""
                  className="block h-full min-h-[0.7rem] rounded-[4px]"
                  style={{ background: team.hidden ? "#245e58" : mix(value) }}
                />
              ))}
            </div>
          </Fragment>
        ))}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{ gridColumn: 3, gridRow: `2 / span ${teams.length}` }}
          aria-hidden="true"
        >
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${weeks * CELL} ${teams.length * CELL}`} preserveAspectRatio="none">
            <path
              data-heat-line=""
              d={path}
              fill="none"
              stroke="#f2c46d"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {Array.from({ length: dots }, (_, index) => (
            <span key={index} data-heat-dot="" className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-radiance opacity-0" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Heatmap() {
  return (
    <div data-chart="heat" className="overflow-hidden">
      <div className="heat-full">
        <HeatGrid teams={ALL_TEAMS} dots={24} variant="full" />
      </div>
      <div className="heat-compact">
        <HeatGrid teams={compactTeams} dots={12} variant="compact" />
      </div>
    </div>
  );
}

function fieldOf(root: HTMLElement, variant: "full" | "compact") {
  return root.querySelector<HTMLElement>(`[data-heat-variant="${variant}"]`);
}

export function settleHeat(root: HTMLElement) {
  root.querySelectorAll<SVGRectElement>("[data-heat-cell]").forEach((cell) => {
    cell.style.opacity = "1";
  });
  root.querySelectorAll<SVGPathElement>("[data-heat-line]").forEach((line) => {
    gsap.set(line, { drawSVG: "100%" });
  });
  gsap.set(root.querySelectorAll("[data-heat-dot]"), { opacity: 0 });
}

function drawField(field: HTMLElement, tl: gsap.core.Timeline, at: number, span: number, ease: string) {
  const cells = field.querySelectorAll<SVGRectElement>("[data-heat-cell]");
  const cols = Number(field.dataset.cols || 1);
  const rows = Number(field.dataset.rows || 1);
  const line = field.querySelector<SVGPathElement>("[data-heat-line]");
  const dots = [...field.querySelectorAll<HTMLElement>("[data-heat-dot]")];
  tl.fromTo(
    cells,
    { opacity: 0.4 },
    {
      opacity: 1,
      duration: span * 0.42,
      ease,
      stagger: { amount: span * 0.34, grid: [rows, cols], from: "start" },
    },
    at,
  );
  if (line) {
    tl.fromTo(line, { drawSVG: "0%" }, { drawSVG: "100%", duration: span * 0.62, ease: "none" }, at + span * 0.16);
  }
  dots.forEach((dot, index) => {
    if (!line) return;
    const end = (index + 1) / (dots.length + 1);
    const depart = at + span * 0.2 + (index / dots.length) * span * 0.36;
    tl.fromTo(
      dot,
      { opacity: 0 },
      {
        opacity: 1,
        duration: span * 0.22,
        ease: "none",
        immediateRender: false,
        motionPath: {
          path: line,
          align: line,
          alignOrigin: [0.5, 0.5],
          start: Math.max(0, end - 0.2),
          end,
        },
      },
      depart,
    );
    tl.to(dot, { opacity: 0, duration: span * 0.14, ease: "none" }, depart + span * 0.24);
  });
}

export function scrubHeat(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number) {
  const field = fieldOf(root, "full");
  if (field) drawField(field, tl, at, span, "none");
}

export function primeHeat(root: HTMLElement) {
  const field = fieldOf(root, "compact");
  if (!field) return;
  gsap.set(field.querySelectorAll("[data-heat-cell]"), { opacity: 0.4 });
  const line = field.querySelector("[data-heat-line]");
  if (line) gsap.set(line, { drawSVG: "0%" });
  gsap.set(field.querySelectorAll("[data-heat-dot]"), { opacity: 0 });
}

export function playHeat(root: HTMLElement) {
  const field = fieldOf(root, "compact");
  const tl = gsap.timeline();
  if (field) drawField(field, tl, 0, tokens.reveal.duration, tokens.reveal.ease);
  return tl;
}
