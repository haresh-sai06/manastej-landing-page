"use client";

import { memo, useEffect, useLayoutEffect, useRef } from "react";
import { countUp, formatCount } from "@/lib/motion-pages";

const useIso = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type CountUpProps = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
};

export const CountUp = memo(function CountUp({ to, prefix = "", suffix = "", decimals = 0, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const finalText = formatCount(to, decimals, "en-IN", prefix, suffix);

  useIso(() => {
    const el = ref.current;
    if (!el) return;
    return countUp(el, to, { prefix, suffix, decimals });
  }, [to, prefix, suffix, decimals]);

  return (
    <span
      ref={ref}
      className={className ? `inline-block tabular-nums ${className}` : "inline-block tabular-nums"}
      style={{ minWidth: `${finalText.length}ch` }}
      suppressHydrationWarning
    >
      {finalText}
    </span>
  );
});
