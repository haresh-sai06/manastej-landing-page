"use client";

import { useEffect, type ReactNode } from "react";
import { ScrollTrigger } from "@/lib/motion-pages";
import { SubpageScroll } from "./SubpageScroll";
import { TideWipe } from "./TideWipe";

export function SubpageShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    let alive = true;
    const refresh = () => {
      if (alive) ScrollTrigger.refresh();
    };
    document.fonts?.ready.then(refresh);
    if (document.readyState === "complete") refresh();
    else window.addEventListener("load", refresh, { once: true });
    return () => {
      alive = false;
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <>
      <SubpageScroll />
      <TideWipe />
      {children}
    </>
  );
}
