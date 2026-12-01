import type { Metadata } from "next";
import { seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { IndividualsExperience } from "@/components/subpage/individuals/TidewaysHero";

export const metadata: Metadata = {
  title: seo.individuals.title,
  description: seo.individuals.description,
  alternates: { canonical: "/individuals" },
};

export default function IndividualsPage() {
  return (
    <Page>
      <IndividualsExperience />
    </Page>
  );
}
