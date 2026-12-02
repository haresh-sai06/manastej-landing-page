import type { Metadata } from "next";
import { seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { PrivacyHero } from "@/components/subpage/privacy/PrivacyHero";
import { NeverCollect } from "@/components/subpage/privacy/NeverCollect";
import { WhoTable } from "@/components/subpage/privacy/WhoTable";
import { DataReceipt } from "@/components/subpage/privacy/DataReceipt";
import { PrivacyKeeps } from "@/components/subpage/privacy/PrivacyKeeps";
import { PrivacyClose } from "@/components/subpage/privacy/PrivacyClose";

export const metadata: Metadata = {
  title: seo.privacy.title,
  description: seo.privacy.description,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <Page>
      <PrivacyHero />
      <NeverCollect />
      <WhoTable />
      <DataReceipt />
      <PrivacyKeeps />
      <PrivacyClose />
    </Page>
  );
}
