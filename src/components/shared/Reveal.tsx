"use client";
import { useRef } from "react";
import { useScene, MQ, riseIn } from "@/lib/motion";

/** Light, once-only rise-in for [data-rise] children on any viewport (off with reduced motion). */
export default function Reveal({ children, className = "", as: Tag = "div", id }: { children: React.ReactNode; className?: string; as?: "div" | "section" | "main"; id?: string }) {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.any, () => riseIn(el));
  });
  return (
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    <Tag ref={root as any} className={className} id={id}>
      {children}
    </Tag>
  );
}
