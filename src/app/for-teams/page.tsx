import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo["For HR"].title,
  description: seo["For HR"].description,
  alternates: { canonical: "/for-teams" },
  openGraph: {
    title: seo["For HR"].title,
    description: seo["For HR"].description,
    url: "/for-teams",
  },
};

export default function Page() {
  return <Site page="For HR" />;
}
