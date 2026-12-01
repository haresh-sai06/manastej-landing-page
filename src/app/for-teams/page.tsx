import type { Metadata } from "next";
import { forTeams, seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Block, Cards, Cta, Text } from "@/components/PageBlocks";

export const metadata: Metadata = {
  title: seo.forTeams.title,
  description: seo.forTeams.description,
  alternates: { canonical: "/for-teams" },
};

export default function ForTeamsPage() {
  return (
    <Page>
      <Block h1 title={forTeams.title} lede={forTeams.lede}>
        <Cards items={forTeams.items} />
        <Text>{forTeams.stat}</Text>
        <Cta keys={forTeams.ctas} />
      </Block>
    </Page>
  );
}
