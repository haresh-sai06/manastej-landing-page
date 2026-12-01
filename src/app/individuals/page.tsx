import type { Metadata } from "next";
import { individuals, seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Block, Cards, Cta, Text } from "@/components/PageBlocks";

export const metadata: Metadata = {
  title: seo.individuals.title,
  description: seo.individuals.description,
  alternates: { canonical: "/individuals" },
};

export default function IndividualsPage() {
  return (
    <Page>
      <Block h1 title={individuals.title} lede={individuals.lede}>
        <Cards items={individuals.items} />
        <Text>{individuals.pricing}</Text>
        <Cta keys={individuals.ctas} />
      </Block>
    </Page>
  );
}
