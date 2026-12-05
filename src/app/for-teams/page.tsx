import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.forTeams.title,
  description: seo.forTeams.description,
  alternates: { canonical: "/for-teams" },
  openGraph: {
    title: seo.forTeams.title,
    description: seo.forTeams.description,
  },
};

export default function Page() {
  return <Site page="For HR" />;
}
