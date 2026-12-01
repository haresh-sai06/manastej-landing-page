import { pagesUi } from "@/lib/content";

export function IllustrativeTag({ className }: { className?: string }) {
  return (
    <span className={`eyebrow inline-flex rounded-full border border-white/15 px-3 py-1 text-mist ${className ?? ""}`}>
      {pagesUi.illustrative}
    </span>
  );
}
