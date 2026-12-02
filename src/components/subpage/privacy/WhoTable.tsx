import { WhoSeesTable } from "@/components/subpage/WhoSeesTable";
import { privacyPage } from "@/lib/content";

/** Plain who-sees table. Replaces the role switcher on /privacy. */
export function WhoTable() {
  return (
    <section aria-labelledby="who-sees-table-title" className="relative">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-20 lg:py-24">
        <h2 id="who-sees-table-title" className="max-w-4xl font-serif text-4xl leading-[0.98] text-foam sm:text-5xl lg:text-7xl">
          {privacyPage.whoTitle}
        </h2>
        <div className="mt-8 min-w-0 sm:mt-10">
          <WhoSeesTable head={privacyPage.whoHead} rows={privacyPage.who} />
        </div>
      </div>
    </section>
  );
}
