"use client";

import { useEffect } from "react";
import { MVP_HTML, MVP_SCRIPT, MVP_STYLE } from "@/content/mvp";

export function MvpTour() {
  useEffect(() => {
    if (!MVP_SCRIPT) return;
    const fn = new Function(MVP_SCRIPT);
    fn();
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: MVP_STYLE }} />
      <div dangerouslySetInnerHTML={{ __html: MVP_HTML }} />
    </>
  );
}
