import type { Metadata } from "next";
import { privacyPage, seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Block, Cards } from "@/components/PageBlocks";

export const metadata: Metadata = {
  title: seo.privacy.title,
  description: seo.privacy.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Page>
      <Block h1 title={privacyPage.title}>
        <Cards items={privacyPage.sections} />
      </Block>
      <Block title={privacyPage.whoTitle}>
        <Cards items={privacyPage.who.map(([title, body]) => ({ title, body }))} />
      </Block>
      <Block title={privacyPage.controls.title} lede={privacyPage.controls.body} />
    </Page>
  );
}
