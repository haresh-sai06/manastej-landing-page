import { pagesUi } from "@/lib/content";

export function IllustrativeTag({ className, tone = "dark" }: { className?: string; tone?: "dark" | "paper" }) {
  const toneClass = tone === "paper" ? "border-ink/25 text-ink" : "border-white/15 text-mist";
  return (
    <span className={`eyebrow inline-flex rounded-full border px-3 py-1 ${toneClass} ${className ?? ""}`}>
      {pagesUi.illustrative}
    </span>
  );
}
