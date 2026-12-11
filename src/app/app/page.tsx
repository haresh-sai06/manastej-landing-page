import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.App.title,
  description: seo.App.description,
  alternates: { canonical: "/app" },
  openGraph: {
    title: seo.App.title,
    description: seo.App.description,
    url: "/app",
  },
};

export default function Page() {
  return <Site page="App" />;
}
