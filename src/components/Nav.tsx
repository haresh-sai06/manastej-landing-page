"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, ctas } from "@/lib/content";
import CrisisStrip from "@/components/shared/CrisisStrip";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <CrisisStrip />
      <div className="relative">
        <div ref={bar} className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-teal via-teal-2 to-mint" style={{ transform: "scaleX(0)" }} />
      </div>
      <nav
        aria-label="Primary"
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 md:mt-4 ${
          scrolled || open ? "mx-3 border border-white/10 bg-ink/75 shadow-[0_10px_40px_-10px_rgba(0,0,0,.5)] backdrop-blur-xl md:mx-auto" : "mx-3 md:mx-auto"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 rounded-full pl-1 pr-3" aria-label="Manastej home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-teal">
            <Image src="/manastej-mark.webp" alt="" width={26} height={20} priority />
          </span>
          <span className="font-serif text-xl tracking-tight text-foam">Manastej</span>
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <Link
                href={n.href}
                aria-current={pathname === n.href ? "page" : undefined}
                className={`rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-white/5 hover:text-foam ${pathname === n.href ? "text-foam" : "text-mist"}`}
              >
                {n.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={ctas.demo.href} className="hidden rounded-full bg-foam px-4 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] sm:inline-block">
            {ctas.demo.label}
          </a>
          <button
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 h-px w-4 bg-foam transition-transform ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-foam transition-opacity ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-px w-4 bg-foam transition-transform ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </span>
          </button>
        </div>
      </nav>
      <div
        id="mobile-menu"
        className={`mx-3 mt-2 max-h-[min(80svh,560px)] overflow-y-auto overscroll-contain rounded-3xl border border-white/10 bg-ink/90 backdrop-blur-xl transition-all duration-500 lg:hidden ${open ? "opacity-100" : "pointer-events-none max-h-0 opacity-0"}`}
      >
        <ul className="p-3">
          {nav.map((n) => (
            <li key={n.href}>
              <Link href={n.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="block rounded-2xl px-4 py-3 font-serif text-2xl text-foam hover:bg-white/5">
                {n.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={ctas.demo.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mt-2 block rounded-2xl bg-foam px-4 py-3 text-center font-semibold text-ink">
              {ctas.demo.label}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
