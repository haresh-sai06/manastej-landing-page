import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo["Blog"].title,
  description: seo["Blog"].description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: seo["Blog"].title,
    description: seo["Blog"].description,
    url: "/blog",
  },
};

export default function Page() {
  return <Site page="Blog" />;
}
