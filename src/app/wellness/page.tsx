import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo["Wellness"].title,
  description: seo["Wellness"].description,
  alternates: { canonical: "/wellness" },
  openGraph: {
    title: seo["Wellness"].title,
    description: seo["Wellness"].description,
    url: "/wellness",
  },
};

export default function Page() {
  return <Site page="Wellness" />;
}
