import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.blog.title,
  description: seo.blog.description,
  alternates: { canonical: "/blog" },
  openGraph: {
    title: seo.blog.title,
    description: seo.blog.description,
  },
};

export default function Page() {
  return <Site page="Blog" />;
}
