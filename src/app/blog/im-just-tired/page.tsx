import type { Metadata } from "next";
import { Site } from "@/components/Site";
import { seo } from "@/lib/seo";

export const metadata: Metadata = {
  title: seo.Article.title,
  description: seo.Article.description,
  alternates: { canonical: "/blog/im-just-tired" },
  openGraph: {
    type: "article",
    title: seo.Article.title,
    description: seo.Article.description,
    url: "/blog/im-just-tired",
  },
};

export default function Page() {
  return <Site page="Article" />;
}
