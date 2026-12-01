import type { Metadata } from "next";
import { privacyPage, seo } from "@/lib/content";
import PageHero from "@/components/shared/PageHero";
import Reveal from "@/components/shared/Reveal";
import Footer from "@/components/shared/Footer";

export const metadata: Metadata = {
  title: seo.privacy.title,
  description: seo.privacy.description,
  alternates: { canonical: "/privacy" },
  openGraph: { title: seo.privacy.title, description: seo.privacy.description },
};

export default function PrivacyPage() {
  return (
    <>
      <Reveal as="main" id="main">
        <PageHero title={privacyPage.title} />
        <section className="mx-auto max-w-4xl px-5 pb-16">
          <div className="grid gap-4 sm:grid-cols-2">
            {privacyPage.sections.map((s) => (
              <div key={s.title} data-rise className="glass rounded-[28px] p-7">
                <h2 className="font-serif text-3xl text-foam">{s.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-mist">{s.body}</p>
              </div>
            ))}
          </div>

          <h2 data-rise className="mt-16 font-serif text-4xl text-foam">{privacyPage.whoTitle}</h2>
          <div data-rise className="mt-6 overflow-hidden rounded-[28px] border border-mint/15">
            <table className="who-table w-full border-collapse text-left text-base">
              <thead className="bg-pine/70 text-mint">
                <tr>
                  <th scope="col" className="px-5 py-4 font-semibold">{privacyPage.whoHead[0]}</th>
                  <th scope="col" className="px-5 py-4 font-semibold">{privacyPage.whoHead[1]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {privacyPage.who.map(([who, what]) => (
                  <tr key={who}>
                    <th scope="row" data-label={privacyPage.whoHead[0]} className="px-5 py-4 font-serif text-xl font-normal text-foam">{who}</th>
                    <td data-label={privacyPage.whoHead[1]} className="px-5 py-4 text-mist">{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div data-rise className="glass mt-16 rounded-[28px] p-7">
            <h2 className="font-serif text-3xl text-foam">{privacyPage.controls.title}</h2>
            <p className="mt-3 text-lg leading-relaxed text-mist">{privacyPage.controls.body}</p>
          </div>
          {/* TODO(copy): "AI and your data" and the Privacy policy / Terms of use links go here once confirmed. */}
        </section>
      </Reveal>
      <Footer />
    </>
  );
}
