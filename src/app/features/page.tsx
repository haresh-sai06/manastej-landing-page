import type { Metadata } from "next";
import { featuresPage, seo } from "@/lib/content";
import Features from "@/components/sections/Features";
import FeatureGroup from "@/components/shared/FeatureGroup";
import CtaButtons from "@/components/shared/CtaButtons";
import Reveal from "@/components/shared/Reveal";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: seo.features.title,
  description: seo.features.description,
  alternates: { canonical: "/features" },
  openGraph: { title: seo.features.title, description: seo.features.description },
};

export default function FeaturesPage() {
  return (
    <>
      <main id="main" className="pt-[var(--strip-h)]">
        {/* Signature features: six large cards at the top, on the existing horizontal track */}
        <Features
          id="signature"
          asH1
          title={featuresPage.title}
          intro={featuresPage.lede}
          items={featuresPage.signature}
          art={[...featuresPage.signatureArt]}
        />
        <Reveal className="pb-10">
          {featuresPage.groups.map((g) => (
            <FeatureGroup key={g.id} id={g.id} title={g.title} items={g.items} />
          ))}
          <div data-rise className="mx-auto max-w-6xl px-5 pb-16">
            <CtaButtons keys={featuresPage.ctas} />
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
