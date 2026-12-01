import Image from "next/image";
import Link from "next/link";
import { footer, contactEmail, contactPhone, contactPhoneHref, crisis } from "@/lib/content";

export default function Footer({ showTagline = true }: { showTagline?: boolean }) {
  return (
    <footer className="relative border-t border-white/5 bg-ink text-sm">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-teal"><Image src="/manastej-mark.webp" alt="" width={30} height={23} /></span>
          <div>
            <p className="font-serif text-2xl text-foam">Manastej</p>
            {showTagline && <p className="text-sm text-mist">{footer.tagline}</p>}
          </div>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-mist">
            {footer.links.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-foam">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2 text-mist md:text-right">
          <p>
            <a href={`mailto:${contactEmail}`} className="hover:text-foam">{contactEmail}</a>
            <span className="mx-1.5 opacity-40" aria-hidden="true">·</span>
            <a href={contactPhoneHref} className="whitespace-nowrap hover:text-foam">{contactPhone}</a>
          </p>
          <p className="font-medium text-foam"><a href="tel:112" className="hover:underline">{crisis}</a></p>
          {/* TODO(legal): Privacy policy · Terms of use · company legal name and registered address go here once ready. */}
        </div>
      </div>
    </footer>
  );
}
