import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.Home.title,
  description: seo.Home.description,
  alternates: { canonical: "/" },
};

export default function Page() {
  return <Site page="Home" />;
}
