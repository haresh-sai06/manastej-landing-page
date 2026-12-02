import { privacy } from "@/lib/content";

const TITLES = ["Your journal stays yours", "You can take it back"] as const;

/** Homepage privacy promises that need their own heading on /privacy. */
export function PrivacyKeeps() {
  const items = TITLES.flatMap((title) => {
    const item = privacy.items.find((entry) => entry.title === title);
    return item ? [item] : [];
  });

  return (
    <section className="relative">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-16 sm:gap-5 sm:px-5 sm:py-20 lg:grid-cols-2 lg:py-24">
        {items.map((item) => (
          <article key={item.title} className="glass min-w-0 rounded-[28px] p-7">
            <h2 className="font-serif text-3xl leading-tight text-foam sm:text-4xl">{item.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-mist">{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
