import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import { SubpageShell } from "@/components/subpage/SubpageShell";

export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <main id="main" className="relative bg-deep pt-8 text-foam md:pt-10">
        <SubpageShell>{children}</SubpageShell>
      </main>
      <Footer />
    </>
  );
}
