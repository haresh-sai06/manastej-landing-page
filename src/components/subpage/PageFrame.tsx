import type { ReactNode } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { SubpageShell } from "@/components/subpage/SubpageShell";

export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <Nav />
      <main id="main" className="relative bg-deep pt-16 text-foam md:pt-20">
        <SubpageShell>{children}</SubpageShell>
      </main>
      <Footer />
    </>
  );
}
