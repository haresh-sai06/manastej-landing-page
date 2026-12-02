import { subpageCtas, featuresPage, therapists } from "@/lib/content";

const care = featuresPage.groups.find((group) => group.id === "care-when-its-hard");
const helperBody = care?.items.find((item) => item.title === "Clinical Ledger")?.body ?? "";
const controlBody = care?.items.find((item) => item.title === "Therapist in control")?.body ?? "";

function listAfter(body: string, pattern: RegExp) {
  const match = body.match(pattern);
  if (!match?.[1]) return [];
  return match[1]
    .split(/,\s+| and | or /)
    .map((part) => part.trim())
    .filter(Boolean);
}

/** "Founding Therapist" from "Become a founding therapist", one title-cased word per line. */
export function mastheadWords(label: string) {
  const prefix = "Become a ";
  const rest = label.startsWith(prefix) ? label.slice(prefix.length) : label;
  return rest
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1));
}

export function phraseIn(source: string, phrase: string) {
  const index = source.indexOf(phrase);
  return index >= 0 ? source.slice(index, index + phrase.length) : "";
}

export const nameplate = mastheadWords(subpageCtas.therapist.label);
export const dateline = phraseIn(therapists.lede, "Manastej care network");
export const languages = listAfter(helperBody, /in (.+?), and marks/);
export const moments = listAfter(helperBody, /moments like (.+?) for the therapist/);

const soap = controlBody.match(/\bSOAP\b/);
export const soapLetters = soap ? soap[0].split("") : [];

const place = therapists.points[4].match(/^Your (.+?) in one place, on (.+)\.$/);
export const practiceNouns = place ? place[1].split(/,\s+| and /).map((part) => part.trim()).filter(Boolean) : [];
export const devices = place ? place[2].split(" and ").map((part) => part.trim()).filter(Boolean) : [];

export function wordIn(source: string, word: string) {
  const index = source.toLowerCase().indexOf(word.toLowerCase());
  return index >= 0 ? source.slice(index, index + word.length) : "";
}

export const sleptLabel = wordIn(therapists.points[2], "slept");
export const feltLabel = wordIn(therapists.points[2], "felt");

/** Word-shaped bar widths (percent of the line). Sums stay under 100 so gaps fit. */
export const BAR_LINES = [
  [22, 16, 18],
  [12, 24, 10, 16],
  [28, 18],
  [10, 14, 12, 16, 8],
  [24, 14, 18],
  [16, 26, 12],
  [18, 10, 20, 14],
  [22, 18, 12],
];

export const LINE_TIMES = ["00:04", "06:18", "11:40", "17:05", "22:33", "28:16", "34:02", "41:27"];

/** Three marked rows, all inside the first six so phones keep every marker. */
export const MARKED_LINES = [1, 3, 5];

export const markedNotes = MARKED_LINES.map((line, index) => ({
  line,
  word: moments[index] ?? "",
})).filter((item) => item.line < BAR_LINES.length && item.word);

export const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

export const SIGNATURE_PATH =
  "M16 60 C 22 60, 26 38, 36 46 C 46 54, 42 68, 32 60 C 52 26, 74 76, 102 44 C 118 26, 128 34, 142 52 C 158 74, 172 28, 198 40 C 222 52, 232 70, 250 46 C 272 16, 292 34, 312 22";
