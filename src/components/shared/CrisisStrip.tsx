import { crisis } from "@/lib/content";

/** Thin strip above the header on every page (doc: "In crisis? Call 112"). */
export default function CrisisStrip() {
  return (
    <div className="crisis-strip flex items-center justify-center bg-pine px-3 text-center text-sm font-medium text-foam">
      <a href="tel:112" className="hover:underline">{crisis}</a>
    </div>
  );
}
