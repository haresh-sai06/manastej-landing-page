import { featuresPage } from "@/lib/content";

export type SignatureKey = (typeof featuresPage.signatureArt)[number];

const stroke = {
  mist: "#9dc4be",
  mint: "#56d4cf",
  gold: "#f2c46d",
};

function Glyph({ name }: { name: SignatureKey }) {
  switch (name) {
    case "deadline":
      return (
        <>
          <path d="M16 4v24" stroke={stroke.gold} strokeWidth="1.6" />
          <path d="M16 8l4 4-4 4-4-4 4-4Z" stroke={stroke.gold} strokeWidth="1.6" strokeLinejoin="round" />
        </>
      );
    case "debt":
      return (
        <>
          <path d="M7 20h18M7 15h14M7 10h10" stroke={stroke.mint} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="23" cy="10" r="2.2" stroke={stroke.gold} strokeWidth="1.6" />
        </>
      );
    case "shield":
      return (
        <path
          d="M16 4.5l8.5 3.2v7.4c0 5.2-3.4 8.8-8.5 11.4-5.1-2.6-8.5-6.2-8.5-11.4V7.7L16 4.5Z"
          stroke={stroke.mint}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      );
    case "radar":
      return (
        <>
          <path d="M16 16l7-7" stroke={stroke.gold} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3" stroke={stroke.mint} strokeWidth="1.6" />
          <path d="M16 7.5a8.5 8.5 0 0 1 8.5 8.5" stroke={stroke.mint} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6.5 16a9.5 9.5 0 0 1 16.2-6.7" stroke={stroke.mist} strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case "session":
      return (
        <>
          <circle cx="10" cy="16" r="4.2" stroke={stroke.mint} strokeWidth="1.6" />
          <circle cx="22" cy="16" r="4.2" stroke={stroke.gold} strokeWidth="1.6" />
          <path d="M14.2 16h3.6" stroke={stroke.mist} strokeWidth="1.6" strokeLinecap="round" />
        </>
      );
    case "garden":
      return (
        <>
          <path d="M16 27V14" stroke={stroke.mint} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M16 18c-5-.4-7.2-4.2-7.2-7 4 0 6.8 2.4 7.2 7Z" stroke={stroke.mint} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M16 15.5c4.2-.6 6.4-4 6.4-6.6-3.6 0-6.2 2.2-6.4 6.6Z" stroke={stroke.gold} strokeWidth="1.6" strokeLinejoin="round" />
        </>
      );
    default:
      return null;
  }
}

export function artFor(title: string): SignatureKey | undefined {
  const index = featuresPage.signature.findIndex((item) => item.title === title);
  return index >= 0 ? featuresPage.signatureArt[index] : undefined;
}

export function SignatureGlyph({ name, className }: { name: SignatureKey; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className ?? "h-8 w-8"} fill="none" aria-hidden="true">
      <Glyph name={name} />
    </svg>
  );
}
