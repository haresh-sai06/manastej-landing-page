"use client";

import dynamic from "next/dynamic";
import { Component, useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion, useIsLowPower } from "@/lib/motion-pages";

const ShaderCanvas = dynamic(() => import("./ShaderCanvas"), { ssr: false });

const POSTER = [
  "radial-gradient(120% 55% at 50% 112%, rgba(242,196,109,.55), rgba(242,196,109,0) 46%)",
  "radial-gradient(80% 60% at 72% 8%, rgba(86,212,207,.45), rgba(86,212,207,0) 58%)",
  "linear-gradient(185deg, #0a211e 0%, #2a8f85 48%, #0a211e 100%)",
].join(", ");

let canvasSlots = 0;

type ShaderHeroProps = {
  preset: "water" | "aura";
  className?: string;
  calm?: boolean;
};

class ShaderBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

export function ShaderHero({ preset, className, calm = false }: ShaderHeroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  const low = useIsLowPower();

  useEffect(() => {
    const el = rootRef.current;
    if (!el || low) return;

    let intersecting = false;
    let claimed = false;
    const wide = window.matchMedia("(min-width: 768px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const release = () => {
      if (!claimed) return;
      claimed = false;
      canvasSlots = Math.max(0, canvasSlots - 1);
    };

    const evaluate = () => {
      const cores = navigator.hardwareConcurrency;
      const allow =
        intersecting &&
        document.visibilityState === "visible" &&
        wide.matches &&
        !reduce.matches &&
        !prefersReducedMotion() &&
        typeof cores === "number" &&
        cores > 4;
      if (allow && !claimed) {
        if (canvasSlots >= 1) {
          setShow(false);
          return;
        }
        canvasSlots += 1;
        claimed = true;
      }
      if (!allow && claimed) release();
      setShow(allow && claimed);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        intersecting = Boolean(entry?.isIntersecting);
        evaluate();
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    document.addEventListener("visibilitychange", evaluate);
    wide.addEventListener("change", evaluate);
    reduce.addEventListener("change", evaluate);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", evaluate);
      wide.removeEventListener("change", evaluate);
      reduce.removeEventListener("change", evaluate);
      release();
    };
  }, [low]);

  return (
    <div
      ref={rootRef}
      data-shader-hero=""
      aria-hidden="true"
      className={`relative isolate h-full min-h-[28rem] w-full overflow-hidden ${className ?? ""}`}
    >
      <div className="absolute inset-0" style={{ background: POSTER }} />
      {show ? (
        <ShaderBoundary>
          <ShaderCanvas preset={preset} calm={calm} />
        </ShaderBoundary>
      ) : null}
    </div>
  );
}
