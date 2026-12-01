import type { Metadata } from "next";
import { seo } from "@/lib/content";
import { Page } from "@/components/subpage/PageFrame";
import { Chapters } from "@/components/subpage/features/Chapters";
import { WeekCalendar } from "@/components/subpage/features/WeekCalendar";

export const metadata: Metadata = {
  title: seo.features.title,
  description: seo.features.description,
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <Page>
      <WeekCalendar />
      <Chapters />
    </Page>
  );
}
