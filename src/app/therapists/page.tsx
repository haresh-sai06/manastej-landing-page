import type { Metadata } from "next";
import { seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Masthead } from "@/components/subpage/therapists/Masthead";
import { SignatureReport } from "@/components/subpage/therapists/SignatureReport";
import { Spreads } from "@/components/subpage/therapists/Spreads";
import { Transcript } from "@/components/subpage/therapists/Transcript";

export const metadata: Metadata = {
  title: seo.therapists.title,
  description: seo.therapists.description,
  alternates: { canonical: "/therapists" },
};

export default function TherapistsPage() {
  return (
    <Page>
      <Masthead />
      <div className="relative bg-cream text-ink scheme-light">
        <Transcript />
        <SignatureReport />
        <Spreads />
      </div>
    </Page>
  );
}
