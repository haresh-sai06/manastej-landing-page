import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo["Therapists"].title,
  description: seo["Therapists"].description,
  alternates: { canonical: "/therapists" },
  openGraph: {
    title: seo["Therapists"].title,
    description: seo["Therapists"].description,
    url: "/therapists",
  },
};

export default function Page() {
  return <Site page="Therapists" />;
}
