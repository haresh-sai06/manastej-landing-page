import type { Item } from "@/lib/content";

/** A doc H2 followed by "Name: sentence" items, as a responsive card grid. */
export default function FeatureGroup({ id, title, items }: { id?: string; title: string; items: Item[] }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <h2 id={id ? `${id}-title` : undefined} data-rise className="max-w-3xl font-serif text-4xl leading-[1.02] text-foam sm:text-5xl">{title}</h2>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.title} data-rise className="glass rounded-3xl p-6">
            <h3 className="font-serif text-2xl leading-tight text-foam">{it.title}</h3>
            <p className="mt-3 leading-relaxed text-mist">{it.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
