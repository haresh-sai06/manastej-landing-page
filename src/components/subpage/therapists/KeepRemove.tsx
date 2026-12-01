"use client";

import { pagesUi } from "@/lib/content";

export type NoteState = "idle" | "keep" | "remove";

function buttonClass(on: boolean, tone: "keep" | "remove") {
  if (!on) return "border-ink/20 bg-white text-ink";
  if (tone === "keep") return "border-teal bg-mint/40 text-ink";
  return "border-ink bg-ink text-foam";
}

export function KeepRemove({
  label,
  state,
  onToggle,
}: {
  label: string;
  state: NoteState;
  onToggle: (next: "keep" | "remove") => void;
}) {
  return (
    <div role="group" aria-label={label} className="mt-2 flex flex-wrap gap-2">
      <button
        type="button"
        aria-pressed={state === "keep"}
        onClick={() => onToggle("keep")}
        className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${buttonClass(state === "keep", "keep")}`}
      >
        {pagesUi.keep}
      </button>
      <button
        type="button"
        aria-pressed={state === "remove"}
        onClick={() => onToggle("remove")}
        className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold ${buttonClass(state === "remove", "remove")}`}
      >
        {pagesUi.remove}
      </button>
    </div>
  );
}
