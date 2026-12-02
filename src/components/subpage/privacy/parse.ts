/** Turn "What we never collect" into chips without adding words. */
export function chipsFromNever(body: string): string[] {
  const parts = body.replace(/\.\s*$/, "").split(", ");
  const last = parts.pop() ?? "";
  const pieces = [...parts, ...last.split(" or ")];
  return pieces
    .map((piece) => {
      const trimmed = piece.trim();
      if (!trimmed) return "";
      return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
    })
    .filter(Boolean);
}

/** Turn "What we use" into receipt lines. Do not split on "and" inside a piece. */
export function linesFromUse(body: string): string[] {
  const parts = body.replace(/\.\s*$/, "").split(", ");
  return parts.map((part, index) => (index === parts.length - 1 ? part.replace(/^and /, "") : part));
}

/** Pull the retention count out of an existing sentence such as "after 90 days". */
export function daysIn(body: string): number | null {
  const match = body.match(/(\d+)\s*days/);
  return match ? Number(match[1]) : null;
}
