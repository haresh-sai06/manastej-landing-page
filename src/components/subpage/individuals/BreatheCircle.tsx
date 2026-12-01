"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { pagesUi } from "@/lib/content";
import { gsap, prefersReducedMotion, tokens } from "@/lib/motion-pages";

const BREATH_SPAN = 4;
const SIZE = 180;
const RING_R = 84;
const RING_C = 2 * Math.PI * RING_R;

export type TideCalmValue = {
  calm: boolean;
  setCalm: (calm: boolean) => void;
};

export const TideCalmContext = createContext<TideCalmValue | null>(null);

export function useTideCalm() {
  const value = useContext(TideCalmContext);
  if (!value) throw new Error("Tide calm context is missing");
  return value;
}

type BreatheCircleProps = {
  seconds: number;
  onHoldChange?: (holding: boolean) => void;
};

export function BreatheCircle({ seconds, onHoldChange }: BreatheCircleProps) {
  const { setCalm } = useTideCalm();
  const orbRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const holdRef = useRef(false);
  const secondsRef = useRef(seconds);
  const labelTimer = useRef(0);
  const [label, setLabel] = useState(pagesUi.holdToBreathe);
  const [pressed, setPressed] = useState(false);

  secondsRef.current = seconds;

  useEffect(() => {
    const ring = ringRef.current;
    const orb = orbRef.current;
    if (ring) gsap.set(ring, { strokeDashoffset: RING_C });
    return () => {
      window.clearTimeout(labelTimer.current);
      holdRef.current = false;
      setCalm(false);
      if (orb) gsap.killTweensOf(orb);
      if (ring) gsap.killTweensOf(ring);
    };
  }, [setCalm]);

  const start = () => {
    if (holdRef.current) return;
    holdRef.current = true;
    setPressed(true);
    onHoldChange?.(true);
    setLabel(pagesUi.breatheIn);
    setCalm(true);
    window.clearTimeout(labelTimer.current);
    const orb = orbRef.current;
    const ring = ringRef.current;
    if (!orb || !ring) return;
    if (prefersReducedMotion()) {
      gsap.set(orb, { scale: 1.12 });
      gsap.set(ring, { strokeDashoffset: 0 });
      return;
    }
    gsap.to(orb, { scale: 1.12, duration: BREATH_SPAN, ease: tokens.breath.ease, overwrite: true });
    gsap.to(ring, { strokeDashoffset: 0, duration: secondsRef.current, ease: "none", overwrite: true });
  };

  const end = () => {
    if (!holdRef.current) return;
    holdRef.current = false;
    setPressed(false);
    onHoldChange?.(false);
    setLabel(pagesUi.breatheOut);
    setCalm(false);
    const orb = orbRef.current;
    const ring = ringRef.current;
    if (!orb || !ring) return;
    window.clearTimeout(labelTimer.current);
    const restore = () => setLabel((current) => (current === pagesUi.breatheOut ? pagesUi.holdToBreathe : current));
    if (prefersReducedMotion()) {
      gsap.set(orb, { scale: 1 });
      gsap.set(ring, { strokeDashoffset: RING_C });
    } else {
      gsap.to(orb, { scale: 1, duration: BREATH_SPAN, ease: tokens.breath.ease, overwrite: true });
      gsap.to(ring, {
        strokeDashoffset: RING_C,
        duration: tokens.settle.duration,
        ease: tokens.settle.ease,
        overwrite: true,
      });
    }
    labelTimer.current = window.setTimeout(restore, BREATH_SPAN * 1000);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={pressed}
      aria-label={label}
      data-breathe=""
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        start();
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          /* The pointer can already be gone on a very fast tap. */
        }
      }}
      onPointerUp={end}
      onPointerCancel={end}
      onContextMenu={(event) => event.preventDefault()}
      onKeyDown={(event) => {
        if (event.repeat) return;
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          start();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") {
          event.preventDefault();
          end();
        }
      }}
      onBlur={end}
      className="relative z-[60] grid h-[180px] w-[180px] select-none place-items-center rounded-full outline-none"
      style={{ touchAction: "none" }}
    >
      <div
        ref={orbRef}
        className="absolute inset-0 rounded-full border-2 border-foam bg-white/5"
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RING_R} fill="none" stroke="rgba(232,246,244,.22)" strokeWidth="2" />
          <circle
            ref={ringRef}
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={RING_R}
            fill="none"
            stroke="#f2c46d"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={RING_C}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </svg>
      </div>
      <span className="relative max-w-[8.5rem] px-4 text-center text-sm font-semibold text-foam">{label}</span>
    </div>
  );
}
