import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.privacy.title,
  description: seo.privacy.description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: seo.privacy.title,
    description: seo.privacy.description,
  },
};

export default function Page() {
  return <Site page="Privacy" />;
}
