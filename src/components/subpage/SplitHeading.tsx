import { createElement, type ReactNode } from "react";

type SplitHeadingProps = {
  as?: "h1" | "h2" | "h3";
  text: string;
  accent?: string;
  accentClass?: string;
  className?: string;
};

const DEFAULT_CLASS = "font-serif text-4xl leading-[0.98] sm:text-5xl lg:text-7xl";

function withAccent(text: string, accent: string | undefined, accentClass: string): ReactNode {
  if (!accent) return text;
  const index = text.indexOf(accent);
  if (index < 0) return text;
  return (
    <>
      {text.slice(0, index)}
      <em data-accent="" className={accentClass}>
        {accent}
      </em>
      {text.slice(index + accent.length)}
    </>
  );
}

export function SplitHeading({ as = "h2", text, accent, accentClass = "text-mint", className }: SplitHeadingProps) {
  return createElement(
    as,
    {
      "data-split": "",
      className: className ? `${DEFAULT_CLASS} ${className}` : DEFAULT_CLASS,
    },
    withAccent(text, accent, accentClass),
  );
}
