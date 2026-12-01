import type { Metadata } from "next";
import { therapists, seo } from "@/lib/content";
import PageHero from "@/components/shared/PageHero";
import CtaButtons from "@/components/shared/CtaButtons";
import Reveal from "@/components/shared/Reveal";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: seo.therapists.title,
  description: seo.therapists.description,
  alternates: { canonical: "/therapists" },
  openGraph: { title: seo.therapists.title, description: seo.therapists.description },
};

export default function TherapistsPage() {
  return (
    <>
      <Reveal as="main" id="main">
        <PageHero title={therapists.title} lede={therapists.lede} />
        <section className="mx-auto max-w-4xl px-5 pb-16">
          <ol className="flex flex-col gap-4">
            {therapists.points.map((p, i) => (
              <li key={p} data-rise className="glass flex items-start gap-5 rounded-3xl p-6 md:p-8">
                <span className="font-serif text-4xl leading-none text-mint/50" aria-hidden="true">0{i + 1}</span>
                <p className="font-serif text-2xl leading-snug text-foam md:text-3xl">{p}</p>
              </li>
            ))}
          </ol>
          <div data-rise className="mt-12"><CtaButtons keys={therapists.ctas} /></div>
        </section>
      </Reveal>
      <Footer />
    </>
  );
}
