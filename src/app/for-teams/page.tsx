import type { Metadata } from "next";
import { forTeams, seo } from "@/lib/content";
import PageHero from "@/components/shared/PageHero";
import CtaButtons from "@/components/shared/CtaButtons";
import Reveal from "@/components/shared/Reveal";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: seo.forTeams.title,
  description: seo.forTeams.description,
  alternates: { canonical: "/for-teams" },
  openGraph: { title: seo.forTeams.title, description: seo.forTeams.description },
};

export default function ForTeamsPage() {
  return (
    <>
      <Reveal as="main" id="main">
        <PageHero title={forTeams.title} lede={forTeams.lede} />
        <section className="mx-auto max-w-6xl px-5 pb-16">
          <ul className="grid gap-4 sm:grid-cols-2">
            {forTeams.items.map((it, i) => (
              <li key={it.title} data-rise className="glass rounded-[28px] p-7 md:p-9">
                <span className="font-serif text-4xl text-mint/30" aria-hidden="true">0{i + 1}</span>
                <h2 className="mt-4 font-serif text-3xl leading-tight text-foam md:text-4xl">{it.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-mist">{it.body}</p>
              </li>
            ))}
          </ul>
          <p data-rise className="mt-12 max-w-3xl font-serif text-2xl leading-snug text-foam md:text-3xl">{forTeams.stat}</p>
          <div data-rise className="mt-10"><CtaButtons keys={forTeams.ctas} className="sm:justify-start" /></div>
        </section>
      </Reveal>
      <Footer />
    </>
  );
}
