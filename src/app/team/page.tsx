import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo["Team"].title,
  description: seo["Team"].description,
  alternates: { canonical: "/team" },
  openGraph: {
    title: seo["Team"].title,
    description: seo["Team"].description,
    url: "/team",
  },
};

export default function Page() {
  return <Site page="Team" />;
}
