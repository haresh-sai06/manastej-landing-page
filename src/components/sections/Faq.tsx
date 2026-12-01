import { faq } from "@/lib/content";

/** Homepage "Questions". Native <details> so it works without JavaScript and stays light on phones. */
export default function Faq() {
  return (
    <section id="questions" aria-labelledby="faq-title" className="relative bg-deep py-20 text-foam sm:py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-5">
        <h2 id="faq-title" className="font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl">{faq.title}</h2>
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faq.items.map((f) => (
            <details key={f.q} className="faq group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-serif text-2xl leading-snug text-foam marker:hidden sm:text-3xl">
                {f.q}
                <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-mint/30 text-mint transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-mist">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
