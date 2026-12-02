import { forTeamsChecks } from "@/lib/content";

// Check cards moved from the homepage. The who-sees table now lives on /privacy; the switcher follows this section.
export function WhoSees() {
  return (
    <section aria-labelledby="privacy-check-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
      <p className="font-mono text-sm tracking-[0.18em] text-mint">{forTeamsChecks.label}</p>
      <h2 id="privacy-check-title" className="mt-5 max-w-4xl font-serif text-4xl leading-[0.98] text-foam sm:text-5xl lg:text-7xl">
        {forTeamsChecks.title} <em className="text-mint">{forTeamsChecks.em}</em>
      </h2>

      <div className="mt-12 grid gap-4 sm:gap-5 lg:grid-cols-3">
        {forTeamsChecks.items.map((item, i) => (
          <article key={item.title} className="glass min-w-0 rounded-[28px] p-7">
            <span className="font-serif text-4xl text-mint/25">0{i + 1}</span>
            <h3 className="mt-4 font-serif text-3xl leading-tight text-foam">{item.title}</h3>
            <p className="mt-4 leading-relaxed text-mist">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
