import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.individuals.title,
  description: seo.individuals.description,
  alternates: { canonical: "/individuals" },
  openGraph: {
    title: seo.individuals.title,
    description: seo.individuals.description,
  },
};

export default function Page() {
  return <Site page="Wellness" />;
}
