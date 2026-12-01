import Team from "@/components/sections/Team";
import Footer from "@/components/shared/Footer";

// TODO(seo): the doc gives no title or meta description for /team, so it inherits the homepage values.

export default function TeamPage() {
  return (
    <>
      <main id="main">
        <Team />
      </main>
      <Footer />
    </>
  );
}
