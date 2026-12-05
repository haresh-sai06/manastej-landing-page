"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { join, contactEmail, contactPhone, contactPhoneHref } from "@/lib/content";

const groups = [
  {
    heading: "Product",
    items: [
      { href: "#features", label: "Features" },
      { href: "#audience", label: "For Teams" },
      { href: "#audience", label: "Individuals" },
      { href: "#audience", label: "Therapists" },
    ],
  },
  {
    heading: "Company",
    items: [
      { href: "#team", label: "Team" },
      { href: "/privacy", label: "Privacy" },
    ],
  },
  {
    heading: "Homepage",
    items: [
      { href: "#about", label: "The app" },
      { href: "#technology", label: "Care" },
      { href: "#audience", label: "Who It's For" },
      { href: "#faq", label: "Questions" },
    ],
  },
];

// Same visual language as main's footer (border-t, brand + tagline, mist links, contact + ©),
// with grouped columns so the extra page links stay tidy on desktop and mobile.
export default function Footer() {
  const home = usePathname() === "/";
  const hrefFor = (href: string) => (href.startsWith("#") && !home ? `/${href}` : href);

  return (
    <footer className="relative border-t border-white/5 bg-ink text-foam">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.2fr_0.85fr_0.7fr_0.9fr_auto] lg:items-start lg:gap-8 lg:py-14">
        <div className="flex items-center gap-3 sm:col-span-2 lg:col-span-1 lg:items-start">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal">
            <Image src="/manastej-mark.webp" alt="" width={30} height={23} />
          </span>
          <div>
            <p className="font-serif text-2xl text-foam">Manastej</p>
            <p className="text-xs text-mist">{join.closing}</p>
          </div>
        </div>

        {groups.map((g) => (
          <nav key={g.heading} aria-label={g.heading}>
            <p className="eyebrow mb-4 text-mint">{g.heading}</p>
            <ul className="flex flex-col gap-2.5 text-sm text-mist">
              {g.items.map((n) => (
                <li key={`${n.label}-${n.href}`}>
                  <a href={hrefFor(n.href)} className="hover:text-foam">{n.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="text-xs text-mist/70 sm:col-span-2 lg:col-span-1 lg:pt-0 lg:text-right">
          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 lg:justify-end">
            <a href={`mailto:${contactEmail}`} className="whitespace-nowrap hover:text-foam">{contactEmail}</a>
            <span className="opacity-40" aria-hidden="true">·</span>
            <a href={contactPhoneHref} className="whitespace-nowrap hover:text-foam">{contactPhone}</a>
          </p>
          <p className="mt-2">© 2026</p>
        </div>
      </div>
    </footer>
  );
}
