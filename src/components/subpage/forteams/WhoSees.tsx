import { forTeamsChecks } from "@/lib/content";

// Checks content moved from the homepage. Same glass cards and wrapping table, on the for-teams page.
export function WhoSees() {
  return (
    <section aria-labelledby="who-sees-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
      <p className="font-mono text-sm tracking-[0.18em] text-mint">{forTeamsChecks.label}</p>
      <h2 id="who-sees-title" className="mt-5 max-w-4xl font-serif text-4xl leading-[0.98] text-foam sm:text-5xl lg:text-7xl">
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

      <div className="glass mt-8 min-w-0 rounded-[28px] p-5 sm:mt-10 sm:p-8 lg:p-10">
        <h3 className="font-serif text-3xl text-foam sm:text-4xl">{forTeamsChecks.whoTitle}</h3>
        <table className="mt-6 w-full table-fixed border-collapse text-left">
          <thead>
            <tr>
              {forTeamsChecks.whoHead.map((h, i) => (
                <th key={h} scope="col" className={`break-words pb-3 pr-4 text-left font-mono text-sm tracking-[0.18em] text-mint ${i === 0 ? "w-2/5" : ""}`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {forTeamsChecks.who.map(([who, what]) => (
              <tr key={who} className="border-t border-white/10">
                <th scope="row" className="w-2/5 break-words py-4 pr-4 align-top font-serif text-xl text-foam sm:text-2xl">{who}</th>
                <td className="break-words py-4 align-top text-mist sm:text-lg">{what}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
