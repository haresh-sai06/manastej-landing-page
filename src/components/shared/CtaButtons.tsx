import { ctas, type CtaKey } from "@/lib/content";

/** The three doc CTAs. Hrefs come from content.ts (TODO(form-link) there). */
export function CtaLink({ k, variant = "primary", className = "" }: { k: CtaKey; variant?: "primary" | "ghost"; className?: string }) {
  const c = ctas[k];
  const base = "inline-flex items-center justify-center rounded-full px-6 py-3.5 text-sm font-semibold sm:text-base transition-transform active:scale-[.98]";
  const look =
    variant === "primary"
      ? "bg-mint text-ink hover:scale-[1.04] shadow-[0_0_24px_rgba(86,212,207,.25)]"
      : "border border-white/20 text-foam hover:bg-white/5";
  return (
    <a href={c.href} className={`${base} ${look} ${className}`}>
      {c.label}
    </a>
  );
}

export default function CtaButtons({ keys, className = "" }: { keys: CtaKey[]; className?: string }) {
  return (
    <div className={`flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center ${className}`}>
      {keys.map((k, i) => (
        <CtaLink key={k} k={k} variant={i === 0 ? "primary" : "ghost"} />
      ))}
    </div>
  );
}
