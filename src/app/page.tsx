import Hero from "@/components/sections/Hero";
import Problem from "@/components/sections/Problem";
import Shield from "@/components/sections/Orgs";
import Features from "@/components/sections/Features";
import About from "@/components/sections/About";
import Privacy from "@/components/sections/Privacy";
import Audience from "@/components/sections/Audience";
import Faq from "@/components/sections/Faq";
import Join from "@/components/sections/Join";
import { care } from "@/lib/content";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Problem />
        <Shield />
        <Features
          id="care"
          label={care.label}
          title={care.title}
          intro={care.intro}
          box={care.box}
          items={care.items}
          art={[...care.art]}
        />
        <About />
        <Privacy />
        <Audience />
        <Faq />
      </main>
      <Join />
    </>
  );
}
