import type { Metadata } from "next";
import { seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { PressureStage } from "@/components/subpage/forteams/PressureStage";
import { WhoSees } from "@/components/subpage/forteams/WhoSees";
import { RoleSwitcher } from "@/components/subpage/privacy/RoleSwitcher";

export const metadata: Metadata = {
  title: seo.forTeams.title,
  description: seo.forTeams.description,
  alternates: { canonical: "/for-teams" },
};

export default function ForTeamsPage() {
  return (
    <Page>
      <PressureStage />
      <WhoSees />
      <RoleSwitcher />
    </Page>
  );
}
