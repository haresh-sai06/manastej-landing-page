import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.therapists.title,
  description: seo.therapists.description,
  alternates: { canonical: "/therapists" },
  openGraph: {
    title: seo.therapists.title,
    description: seo.therapists.description,
  },
};

export default function Page() {
  return <Site page="Therapists" />;
}
