"use client";

import Link from "next/link";
import { useEffect } from "react";
import { FOOTER_HTML, PAGE_HTML } from "@/content/html";
import { initSite } from "@/lib/site";

export function Site() {
  useEffect(() => initSite(), []);

  return (
    <>
      <div id="prog" />
      <header id="hdr">
        <div className="wrap nav">
          <Link className="brand" href="/" aria-label="Manastej home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/logo.webp" alt="Manastej logo" width={40} height={40} />
            Manas<em className="tej">Tej</em>
          </Link>
        </div>
      </header>
      <main dangerouslySetInnerHTML={{ __html: PAGE_HTML.Home }} />
      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
    </>
  );
}
