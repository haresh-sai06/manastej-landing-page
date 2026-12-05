import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.home.title,
  description: seo.home.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: seo.home.title,
    description: seo.home.description,
  },
};

export default function Page() {
  return <Site page="Home" />;
}
