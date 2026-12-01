"use client";

import { IllustrativeTag } from "@/components/subpage/IllustrativeTag";
import { forTeams, pagesUi } from "@/lib/content";
import { formatCount, gsap, tokens } from "@/lib/motion-pages";

const proveBody = forTeams.items[2]?.body ?? "";
const loadLabel = proveBody.includes("Load Debt") ? "Load Debt" : "";
const scaleLabel = /A\+ to D/.exec(proveBody)?.[0] ?? "";

export const DEBT_RUPEES = 1_840_000;

const CX = 100;
const CY = 108;
const R = 68;
const START = 135;
const SWEEP = 270;
const TO_A = 0.75;
const GOLD = [242, 196, 109];
const MINT = [86, 212, 207];
const GRADES = [
  { letter: "D", t: 0 },
  { letter: "C", t: 0.25 },
  { letter: "B", t: 0.5 },
  { letter: "A", t: 0.75 },
  { letter: "A+", t: 1 },
] as const;

function point(t: number, radius: number) {
  const deg = START + SWEEP * t;
  const rad = (deg * Math.PI) / 180;
  return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
}

function arcPath() {
  const start = point(0, R);
  const end = point(1, R);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${R} ${R} 0 1 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

const ARC = arcPath();
const TIP = point(0, R - 14);

function mix(t: number) {
  const rgb = GOLD.map((channel, index) => Math.round(channel + (MINT[index] - channel) * t));
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

const finalFigure = formatCount(DEBT_RUPEES, 0, "en-IN", pagesUi.rupee);

export function paintDebt(root: HTMLElement, progress: number) {
  const t = clamp01(progress);
  const num = root.querySelector<HTMLElement>("[data-debt]");
  if (num) num.textContent = formatCount(Math.round(DEBT_RUPEES * t), 0, "en-IN", pagesUi.rupee);
  const arc = root.querySelector<SVGPathElement>("[data-arc]");
  if (arc) {
    arc.setAttribute("stroke-dashoffset", String(100 - t * 75));
    arc.setAttribute("stroke", mix(t));
  }
  const needle = root.querySelector<SVGGElement>("[data-needle]");
  if (needle) needle.setAttribute("transform", `rotate(${SWEEP * TO_A * t} ${CX} ${CY})`);
  const active = ["D", "C", "B", "A"][Math.min(3, Math.round(t * 3))];
  root.querySelectorAll<SVGTextElement>("[data-grade]").forEach((node) => {
    node.setAttribute("fill", node.dataset.grade === active ? "#56d4cf" : "#9dc4be");
  });
}

export function DebtDial() {
  const tip = TIP;
  return (
    <div data-chart="debt" className="overflow-hidden">
      <div className="mb-4 flex justify-end">
        <IllustrativeTag />
      </div>
      <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div className="min-w-0">
          {loadLabel ? <p className="font-mono text-sm uppercase tracking-[0.14em] text-mint">{loadLabel}</p> : null}
          <p
            data-debt=""
            className="mt-2 font-serif text-5xl leading-none text-foam sm:text-6xl"
            style={{ minWidth: `${finalFigure.length}ch` }}
          >
            {finalFigure}
          </p>
        </div>
        <svg viewBox="0 0 200 186" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label={scaleLabel}>
          <path d={ARC} fill="none" stroke="rgba(157,196,190,.28)" strokeWidth="8" strokeLinecap="round" />
          <path
            data-arc=""
            d={ARC}
            fill="none"
            stroke="#56d4cf"
            strokeWidth="8"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={100}
            strokeDashoffset={25}
          />
          {GRADES.map((grade) => {
            const at = point(grade.t, R + 18);
            return (
              <text
                key={grade.letter}
                data-grade={grade.letter}
                x={at.x}
                y={at.y}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={grade.letter === "A" ? "#56d4cf" : "#9dc4be"}
                className="font-mono"
                fontSize="13"
              >
                {grade.letter}
              </text>
            );
          })}
          <g data-needle="" transform={`rotate(${SWEEP * TO_A} ${CX} ${CY})`}>
            <line x1={CX} y1={CY} x2={tip.x} y2={tip.y} stroke="#e8f6f4" strokeWidth="2" strokeLinecap="round" />
            <circle cx={CX} cy={CY} r="3.5" fill="#f2c46d" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export function settleDebt(root: HTMLElement) {
  paintDebt(root, 1);
}

export function primeDebt(root: HTMLElement) {
  paintDebt(root, 0);
}

function tweenDebt(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number, ease: string) {
  const state = { p: 0 };
  paintDebt(root, 0);
  tl.to(state, { p: 1, duration: span, ease, onUpdate: () => paintDebt(root, state.p) }, at);
}

export function scrubDebt(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number) {
  tweenDebt(root, tl, at, span, "none");
}

export function playDebt(root: HTMLElement) {
  const tl = gsap.timeline();
  tweenDebt(root, tl, 0, tokens.reveal.duration, tokens.reveal.ease);
  return tl;
}
