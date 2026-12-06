"use client";

import Link from "next/link";
import { useEffect } from "react";
import { FOOTER_HTML, PAGE_HTML, type SitePage } from "@/content/html";
import { PAGE_PATH } from "@/lib/routes";
import { initSite } from "@/lib/site";

const DEMO_HREF =
  "mailto:founder@manastej.com?subject=Product%20demo%20request%20-%20Manastej&body=Hi%20Manastej%20team%2C%0D%0A%0D%0AI%20would%20like%20to%20request%20a%20product%20demo%20of%20Manastej.%0D%0A%0D%0AName%3A%0D%0ACompany%3A%0D%0ARole%3A%0D%0ATeam%20size%3A%0D%0APhone%3A%0D%0APreferred%20date%20and%20time%3A%0D%0A%0D%0AThank%20you.";

const NAV: { href: string; page: SitePage; label: string }[] = [
  { href: PAGE_PATH.Home, page: "Home", label: "Home" },
  { href: PAGE_PATH.Wellness, page: "Wellness", label: "Mental wellness" },
  { href: PAGE_PATH["For HR"], page: "For HR", label: "For HR" },
  { href: PAGE_PATH.Therapists, page: "Therapists", label: "For therapists" },
  { href: PAGE_PATH.Team, page: "Team", label: "Team" },
  { href: PAGE_PATH.Blog, page: "Blog", label: "Blog" },
];

export function Site({ page }: { page: SitePage }) {
  useEffect(() => initSite(page), [page]);

  return (
    <>
      <div id="prog" />
      <header id="hdr">
        <div className="nav-bar">
          <Link className="brand" href="/" aria-label="Manastej home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.webp" alt="Manastej logo" width={40} height={40} />
            Manas<em className="tej">Tej</em>
          </Link>
          <nav className="links" aria-label="Primary">
            {NAV.map((item) => (
              <Link key={item.page} href={item.href} data-nav={item.page} className={page === item.page ? "act" : undefined}>
                {item.label}
              </Link>
            ))}
            <div className="nav-cta">
              <a className="signin" href="mailto:info@manastej.com">
                Sign in
              </a>
              <a className="btn bm bs" href={DEMO_HREF}>
                Book a demo <span className="arr">→</span>
              </a>
            </div>
          </nav>
          <button type="button" className="burger" id="burger" aria-label="Menu" aria-expanded="false">
            <svg width="20" height="14" fill="none" stroke="#122C2A" strokeWidth="2">
              <path d="M0 1h20M0 7h20M0 13h20" />
            </svg>
          </button>
        </div>
        <div className="mob" id="mob">
          {NAV.map((item) => (
            <Link key={item.page} href={item.href}>
              {item.label}
            </Link>
          ))}
          <a href="mailto:info@manastej.com">Sign in</a>
          <a className="btn bp" href={DEMO_HREF}>
            Book a demo
          </a>
        </div>
      </header>
      <main dangerouslySetInnerHTML={{ __html: PAGE_HTML[page] }} />
      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
    </>
  );
}
