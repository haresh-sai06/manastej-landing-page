"use client";
import { useRef } from "react";
import { checks } from "@/lib/content";
import { useScene, riseIn } from "@/lib/motion";

// Add-on section after Privacy: "Privacy you can check" items + the "Who sees what" table.
export default function Checks() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add("(prefers-reduced-motion: no-preference)", () => riseIn(el));
  });
  return (
    <section id="checks" ref={root} aria-labelledby="checks-title" className="relative bg-ink text-foam">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-5 sm:py-24 lg:py-32">
        <p data-rise className="eyebrow mb-5 text-mint">{checks.label}</p>
        <h2 id="checks-title" data-rise className="max-w-4xl font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">
          {checks.title} <em className="text-mint">{checks.em}</em>
        </h2>

        <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-3">
          {checks.items.map((c, i) => (
            <article key={c.title} data-rise className="glass min-w-0 rounded-[28px] p-7">
              <span className="font-serif text-4xl text-mint/25">0{i + 1}</span>
              <h3 className="mt-4 font-serif text-3xl leading-tight text-foam">{c.title}</h3>
              <p className="mt-4 leading-relaxed text-mist">{c.body}</p>
            </article>
          ))}
        </div>

        <div data-rise className="glass mt-8 rounded-[28px] p-5 sm:mt-10 sm:p-8 lg:p-10">
          <h3 className="font-serif text-3xl text-foam sm:text-4xl">{checks.whoTitle}</h3>
          <table className="mt-6 w-full border-collapse text-left">
            <thead>
              <tr>
                {checks.whoHead.map((h) => (
                  <th key={h} scope="col" className="eyebrow pb-3 pr-4 text-mint">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {checks.who.map(([who, what]) => (
                <tr key={who} className="border-t border-white/10">
                  <th scope="row" className="w-2/5 py-4 pr-4 align-top font-serif text-xl text-foam sm:text-2xl">{who}</th>
                  <td className="py-4 align-top text-mist sm:text-lg">{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
