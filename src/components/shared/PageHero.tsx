import type { CtaKey } from "@/lib/content";
import CtaButtons from "./CtaButtons";

/** Inner-page header: H1, lede and optional CTAs. Teal aurora, no gold. */
export default function PageHero({ title, lede, ctas }: { title: string; lede?: string; ctas?: CtaKey[] }) {
  return (
    <header className="relative overflow-hidden px-5 pb-16 pt-[calc(var(--strip-h)+8rem)] md:pb-24 md:pt-[calc(var(--strip-h)+10rem)]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(42,143,133,.35),rgba(5,19,17,0)_60%)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl text-center">
        <h1 data-rise className="text-balance font-serif text-5xl leading-[0.98] text-foam sm:text-6xl lg:text-7xl">{title}</h1>
        {lede && <p data-rise className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-mist md:text-xl">{lede}</p>}
        {ctas && ctas.length > 0 && <div data-rise><CtaButtons keys={ctas} className="mt-10" /></div>}
      </div>
    </header>
  );
}
