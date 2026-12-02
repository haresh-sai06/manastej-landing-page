import Team from "@/components/sections/Team";
import Nav from "@/components/Nav";
import { Footer } from "@/components/PageBlocks";

// Reuses main's Team section as is. TODO(seo): the doc gives no title/description for /team.
export default function TeamPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Team />
      </main>
      <Footer />
    </>
  );
}
