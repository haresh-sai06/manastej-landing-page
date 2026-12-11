import type { Metadata } from "next";
import { MvpTour } from "@/components/MvpTour";
import { MVP_META } from "@/content/mvp";

export const metadata: Metadata = {
  title: MVP_META.title,
  description: MVP_META.desc,
  alternates: { canonical: "/mvp" },
  openGraph: {
    title: MVP_META.title,
    description: MVP_META.desc,
    url: "/mvp",
  },
};

export default function Page() {
  return <MvpTour />;
}
