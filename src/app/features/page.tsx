import type { Metadata } from "next";
import { featuresPage, seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Block, Cards, Cta } from "@/components/PageBlocks";

export const metadata: Metadata = {
  title: seo.features.title,
  description: seo.features.description,
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <Page>
      <Block h1 title={featuresPage.title} lede={featuresPage.lede}>
        <Cards items={featuresPage.signature} />
      </Block>
      {featuresPage.groups.map((g) => (
        <Block key={g.id} id={g.id} title={g.title}>
          <Cards items={g.items} />
        </Block>
      ))}
      <Block><Cta keys={featuresPage.ctas} /></Block>
    </Page>
  );
}
