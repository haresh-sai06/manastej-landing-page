"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div ref={bar} className="absolute left-0 top-0 h-[2px] w-full origin-left bg-gradient-to-r from-teal via-mint to-radiance" style={{ transform: "scaleX(0)" }} />
      <nav
        aria-label="Home"
        className={`mx-auto mt-3 flex max-w-6xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 md:mt-4 ${
          scrolled ? "mx-3 border border-white/10 bg-ink/75 shadow-[0_10px_40px_-10px_rgba(0,0,0,.5)] backdrop-blur-xl md:mx-auto" : "mx-3 md:mx-auto"
        }`}
      >
        <Link href="/" className="flex items-center gap-2.5 rounded-full pl-1 pr-3" aria-label="Manastej home">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-teal">
            <Image src="/manastej-mark.webp" alt="" width={26} height={20} priority />
          </span>
          <span className="font-serif text-xl tracking-tight text-foam">Manastej</span>
        </Link>
      </nav>
    </header>
  );
}
