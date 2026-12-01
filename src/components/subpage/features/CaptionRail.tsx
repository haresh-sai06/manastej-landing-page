import { SignatureGlyph, type SignatureKey } from "@/components/subpage/features/SignatureGlyph";

export type RailCaption = {
  id: string;
  title?: string;
  body: string;
  art?: SignatureKey;
};

export function CaptionRail({ captions, stacked = true }: { captions: RailCaption[]; stacked?: boolean }) {
  return (
    <div className={stacked ? "feat-rail mt-5" : "mt-8 flex flex-col gap-8"}>
      {captions.map((caption, index) => (
        <article
          key={caption.id}
          data-caption={caption.id}
          data-flow-caption={stacked ? undefined : caption.id}
          className={stacked ? `feat-cap${index === 0 ? "" : " feat-cap-idle"}` : "min-w-0 scroll-mt-24"}
          aria-hidden={stacked && index > 0 ? true : undefined}
        >
          <div className="flex items-start gap-3">
            {caption.art ? (
              <SignatureGlyph name={caption.art} className="feat-glyph mt-1 h-8 w-8 shrink-0" />
            ) : (
              <span className="feat-glyph mt-1 h-8 w-8 shrink-0" aria-hidden="true" />
            )}
            <div className="min-w-0">
              {caption.title ? (
                <p data-cap-line className="font-serif text-2xl leading-tight text-foam sm:text-3xl">
                  {caption.title}
                </p>
              ) : null}
              <p data-cap-line className={`${caption.title ? "mt-2" : ""} text-sm leading-relaxed text-mist sm:text-base`}>
                {caption.body}
              </p>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
