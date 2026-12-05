"use client";

import { useEffect } from "react";
import { FOOTER_HTML, HEADER_HTML, PAGE_HTML, type SitePage } from "@/content/html";
import { initSite } from "@/lib/site";

export function Site({ page }: { page: SitePage }) {
  useEffect(() => initSite(page), [page]);

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: HEADER_HTML }} />
      <main dangerouslySetInnerHTML={{ __html: PAGE_HTML[page] }} />
      <div dangerouslySetInnerHTML={{ __html: FOOTER_HTML }} />
    </>
  );
}
