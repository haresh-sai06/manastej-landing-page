import type { Metadata } from "next";
import { individuals, crisis, seo } from "@/lib/content";
import PageHero from "@/components/shared/PageHero";
import CtaButtons from "@/components/shared/CtaButtons";
import Reveal from "@/components/shared/Reveal";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: seo.individuals.title,
  description: seo.individuals.description,
  alternates: { canonical: "/individuals" },
  openGraph: { title: seo.individuals.title, description: seo.individuals.description },
};

export default function IndividualsPage() {
  return (
    <>
      <Reveal as="main" id="main">
        <PageHero title={individuals.title} lede={individuals.lede} />
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <ul className="grid gap-4 sm:grid-cols-2">
            {individuals.items.map((it) => (
              <li key={it.title} data-rise className="glass rounded-[28px] p-7 md:p-9">
                <h2 className="font-serif text-3xl leading-tight text-foam md:text-4xl">{it.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-mist">{it.body}</p>
              </li>
            ))}
          </ul>
          <p data-rise className="mt-12 text-center text-lg text-foam">{individuals.pricing}</p>
          <div data-rise className="mt-8"><CtaButtons keys={individuals.ctas} /></div>
          <p data-rise className="mx-auto mt-12 max-w-xl rounded-2xl border border-mint/30 bg-pine/70 px-4 py-3 text-center text-base font-medium text-foam">
            <a href="tel:112" className="hover:underline">{crisis}</a>
          </p>
        </section>
      </Reveal>
      <Footer />
    </>
  );
}
