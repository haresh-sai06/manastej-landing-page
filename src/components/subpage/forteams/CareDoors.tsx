"use client";

import { forTeams, individuals } from "@/lib/content";
import { gsap, tokens } from "@/lib/motion-pages";

const careBody = forTeams.items[3]?.body ?? "";
const doors = individuals.items.filter((item) => careBody.includes(item.title));
const privateWord = /\bprivately\b/.exec(careBody)?.[0] ?? "";

function LockGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" strokeLinecap="round" />
    </svg>
  );
}

export function CareDoors() {
  return (
    <div data-chart="doors" className="overflow-hidden">
      <div className="grid grid-cols-3 gap-2 sm:gap-4" style={{ perspective: "1200px" }}>
        {doors.map((door) => (
          <div key={door.title} className="min-w-0" style={{ perspective: "1200px" }}>
            <article data-door="" className="teams-door h-52 sm:h-64 lg:h-[18rem]">
              <div className="glass relative flex h-full flex-col items-center justify-end overflow-hidden rounded-t-full px-2 pb-6">
                <span
                  data-glow=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 bottom-0 rounded-t-full opacity-0"
                  style={{ background: "radial-gradient(circle at 50% 78%, rgba(242,196,109,.55), transparent 68%)" }}
                />
                <h3 className="relative text-center font-serif text-base leading-tight text-foam sm:text-2xl">{door.title}</h3>
              </div>
            </article>
          </div>
        ))}
      </div>
      {privateWord ? (
        <p className="mt-6 flex items-center justify-center gap-2 font-mono text-sm tracking-[0.16em] text-mist">
          <LockGlyph />
          {privateWord}
        </p>
      ) : null}
    </div>
  );
}

function doorNodes(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>("[data-door]")];
}

export function settleDoors(root: HTMLElement) {
  doorNodes(root).forEach((door) => {
    gsap.set(door, { rotateY: 0, overwrite: "auto" });
    const glow = door.querySelector("[data-glow]");
    if (glow) gsap.set(glow, { opacity: 0, overwrite: "auto" });
  });
}

function tweenDoors(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number) {
  const doors = doorNodes(root);
  doors.forEach((door, index) => {
    const glow = door.querySelector("[data-glow]");
    const openAt = at + index * span * 0.08;
    const closeAt = at + span * 0.52 + index * span * 0.06;
    tl.to(door, { rotateY: -12, duration: span * 0.36, ease: tokens.breath.ease, transformOrigin: "left center" }, openAt);
    if (glow) tl.to(glow, { opacity: 1, duration: span * 0.36, ease: tokens.breath.ease }, openAt);
    tl.to(door, { rotateY: 0, duration: span * 0.34, ease: tokens.breath.ease }, closeAt);
    if (glow) tl.to(glow, { opacity: 0, duration: span * 0.34, ease: tokens.breath.ease }, closeAt);
  });
}

export function scrubDoors(root: HTMLElement, tl: gsap.core.Timeline, at: number, span: number) {
  tweenDoors(root, tl, at, span);
}

export function playDoors(root: HTMLElement) {
  const tl = gsap.timeline();
  tweenDoors(root, tl, 0, tokens.breath.duration + tokens.settle.duration);
  return tl;
}
