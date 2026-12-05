import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.team.title,
  description: seo.team.description,
  alternates: { canonical: "/team" },
  openGraph: {
    title: seo.team.title,
    description: seo.team.description,
  },
};

export default function Page() {
  return <Site page="Team" />;
}
