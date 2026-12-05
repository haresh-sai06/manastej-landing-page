import { redirect } from "next/navigation";

/** The new design has no standalone Features page; send old links home. */
export default function FeaturesPage() {
  redirect("/");
}
