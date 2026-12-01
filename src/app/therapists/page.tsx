import type { Metadata } from "next";
import { therapists, seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Block, Lines, Cta } from "@/components/PageBlocks";

export const metadata: Metadata = {
  title: seo.therapists.title,
  description: seo.therapists.description,
  alternates: { canonical: "/therapists" },
};

export default function TherapistsPage() {
  return (
    <Page>
      <Block h1 title={therapists.title} lede={therapists.lede}>
        <Lines lines={therapists.points} />
        <Cta keys={therapists.ctas} />
      </Block>
    </Page>
  );
}
