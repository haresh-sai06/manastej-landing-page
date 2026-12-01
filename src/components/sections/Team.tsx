"use client";
import { useRef } from "react";
import Image from "next/image";
import { team } from "@/lib/content";
import { useScene, MQ, riseIn } from "@/lib/motion";

export default function Team() {
  const root = useRef<HTMLElement>(null);
  useScene(root, (mm, el) => {
    mm.add(MQ.any, () => riseIn(el));
  });
  return (
    <section ref={root} aria-labelledby="team-title" className="relative bg-deep pb-28 pt-[calc(var(--strip-h)+8rem)] text-foam md:pb-40 md:pt-[calc(var(--strip-h)+10rem)]">
      <div className="mx-auto max-w-6xl px-5">
        <h1 id="team-title" data-rise className="mx-auto max-w-3xl text-center font-serif text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">{team.title}</h1>
        <p data-rise className="mx-auto mt-6 max-w-2xl text-center text-lg text-mist md:text-xl">{team.lede}</p>
        <ul className="mt-16 grid gap-10 sm:grid-cols-2 md:mt-24 lg:grid-cols-3">
          {team.members.map((m) => (
            <li key={m.name} data-rise className="flex min-w-0 flex-col items-center text-center">
              <div className="relative aspect-[4/5] w-full max-w-[18rem]">
                {m.photo ? (
                  <Image src={m.photo} alt={`Portrait of ${m.name}`} fill sizes="(min-width: 1024px) 18rem, (min-width: 640px) 40vw, 80vw" className="object-contain object-bottom" />
                ) : (
                  // TODO(asset): photo pending. Monogram tile until the image is added in content.ts.
                  <div className="grid h-full w-full place-items-center rounded-[28px] bg-pine/70 ring-1 ring-mist/15" aria-hidden="true">
                    <span className="font-serif text-7xl text-mint/60">{m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  </div>
                )}
              </div>
              <h2 className="mt-6 break-words font-serif text-3xl leading-tight text-foam">{m.name}</h2>
              <p className="eyebrow mt-3 text-mint">{m.role}</p>
              <p className="mt-4 max-w-xs text-base leading-relaxed text-mist">{m.bio}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
