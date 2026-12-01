import type { ReactNode } from "react";
import type { CtaKey, Item } from "@/lib/content";
import { ctas } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export { default as Footer } from "@/components/Footer";

/* Markup below reuses main's existing section styling only (Orgs/About/Join): bg-deep section,
   eyebrow + serif heading, `glass` cards, and the Join section's foam pill button. No new visual patterns. */

export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="relative bg-deep pt-16 text-foam md:pt-20">{children}</main>
      <Footer />
    </>
  );
}

export function Block({ id, eyebrow, title, h1, lede, children }: { id?: string; eyebrow?: string; title?: string; h1?: boolean; lede?: string; children?: ReactNode }) {
  const H = h1 ? "h1" : "h2";
  return (
    <section id={id} className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        {eyebrow && <p className="eyebrow mb-5 text-mint">{eyebrow}</p>}
        {title && <H className="max-w-4xl font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">{title}</H>}
        {lede && <p className="mt-6 max-w-xl text-lg text-mist">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export function Cards({ items }: { items: Item[] }) {
  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {items.map((a, i) => (
        <article key={a.title} className="glass min-w-0 rounded-[28px] p-7">
          <span className="font-serif text-4xl text-mint/25">0{i + 1}</span>
          <h3 className="mt-4 font-serif text-3xl leading-tight text-foam">{a.title}</h3>
          <p className="mt-4 leading-relaxed text-mist">{a.body}</p>
        </article>
      ))}
    </div>
  );
}

export function Lines({ lines }: { lines: string[] }) {
  return (
    <div className="mt-12 grid gap-4 sm:gap-5">
      {lines.map((l, i) => (
        <article key={l} className="glass min-w-0 rounded-[28px] p-7">
          <span className="font-serif text-4xl text-mint/25">0{i + 1}</span>
          <p className="mt-4 font-serif text-2xl leading-tight text-foam sm:text-3xl">{l}</p>
        </article>
      ))}
    </div>
  );
}

export function Cta({ keys }: { keys: CtaKey[] }) {
  return (
    <div className="mt-10 flex flex-wrap gap-3">
      {keys.map((k) => (
        <a key={k} href={ctas[k].href} className="inline-flex max-w-full items-center justify-center gap-3 rounded-full bg-foam px-6 py-4 font-semibold text-ink shadow-[0_20px_60px_-15px_rgba(242,196,109,.6)]">
          {ctas[k].label} <span aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  );
}

export function Text({ children }: { children: ReactNode }) {
  return <p className="mt-6 max-w-2xl text-lg text-mist">{children}</p>;
}
