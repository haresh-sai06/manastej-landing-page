"use client";

import Link from "next/link";
import { useEffect } from "react";
import { FOOTER_HTML, PAGE_HTML, type SitePage } from "@/content/html";
import { PAGE_PATH } from "@/lib/routes";
import { initSite } from "@/lib/site";

const DEMO_HREF =
  "mailto:founder@manastej.com?subject=Product%20demo%20request%20-%20Manastej&body=Hi%20Manastej%20team%2C%0D%0A%0D%0AI%20would%20like%20to%20request%20a%20product%20demo%20of%20Manastej.%0D%0A%0D%0AName%3A%0D%0ACompany%3A%0D%0ARole%3A%0D%0ATeam%20size%3A%0D%0APhone%3A%0D%0APreferred%20date%20and%20time%3A%0D%0A%0D%0AThank%20you.";

const IG_URL = "https://www.instagram.com/manastej_healing/";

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
      <a className="skip" href="#main">Skip to content</a>
      <header id="hdr">
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="Manastej home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.webp" alt="Manastej logo" width={40} height={40} />
            Manas<em className="tej">Tej</em>
          </Link>
          <nav className="links" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.page}
                href={item.href}
                data-nav={item.page}
                className={page === item.page ? "act" : undefined}
                aria-current={page === item.page ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
            <a
              className="igl"
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Manastej on Instagram (@manastej_healing)"
              title="@manastej_healing"
            >
              <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a className="btn bm bs" href={DEMO_HREF}>
              Book a demo <span className="arr">→</span>
            </a>
          </nav>
          <button type="button" className="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="mob">
            <svg width="20" height="14" fill="none" stroke="currentColor" strokeWidth="2">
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
          <a href={IG_URL} target="_blank" rel="noopener noreferrer">
            Instagram · @manastej_healing
          </a>
          <a className="btn bm" href={DEMO_HREF}>
            Book a demo <span className="arr">→</span>
          </a>
        </div>
      </header>
      <main id="main" dangerouslySetInnerHTML={{ __html: PAGE_HTML[page] }} />
      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
    </>
  );
}
