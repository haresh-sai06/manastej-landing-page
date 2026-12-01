/** Abstract, decorative illustrations (teal only). Pure SVG/CSS, no data implied.
 *  Line drawings start when their card scrolls into view (see `.art-seen` in globals.css). */
export type ArtKind = "chat" | "call" | "session" | "plan" | "deadline" | "debt" | "shield" | "radar" | "garden";

const C = { mint: "#56d4cf", teal2: "#3db8ad", teal: "#2a8f85", foam: "#e8f6f4", mist: "#9dc4be" };
const draw = (len: number, delay = 0) => ({ strokeDasharray: len, strokeDashoffset: len, animation: `draw 3s ${delay}s ease-out forwards` });

export function FeatureArt({ kind }: { kind: ArtKind }) {
  const common = "absolute inset-0 h-full w-full";
  switch (kind) {
    case "chat": // Two conversation bubbles
      return (
        <svg viewBox="0 0 400 200" className={common} aria-hidden="true">
          <path d="M90 60h140a20 20 0 0 1 20 20v30a20 20 0 0 1-20 20h-90l-30 22v-22H90a20 20 0 0 1-20-20V80a20 20 0 0 1 20-20Z" fill="rgba(86,212,207,.12)" stroke={C.mint} strokeOpacity=".6" />
          <path d="M310 100H200a18 18 0 0 0-18 18v18a18 18 0 0 0 18 18h70l26 18v-18h14a18 18 0 0 0 18-18v-18a18 18 0 0 0-18-18Z" fill="rgba(61,184,173,.12)" stroke={C.teal2} strokeOpacity=".7" />
        </svg>
      );
    case "call": // Two connected presences
      return (
        <svg viewBox="0 0 400 200" className={common} aria-hidden="true">
          <circle cx="130" cy="100" r="52" fill="none" stroke={C.mint} strokeOpacity=".6" />
          <circle cx="270" cy="100" r="52" fill="none" stroke={C.teal2} strokeOpacity=".7" />
          <path d="M182 100h36" stroke={C.foam} strokeDasharray="4 6" />
        </svg>
      );
    case "session": // Flowing transcript lines
      return (
        <svg viewBox="0 0 400 200" className={common} aria-hidden="true">
          {[0, 1, 2].map((k) => (
            <path key={k} className="art-draw" d={`M0 ${120 - k * 18} C 60 ${60 - k * 10}, 110 ${170 - k * 12}, 170 ${110 - k * 14} S 290 ${40 + k * 8}, 400 ${100 - k * 16}`} fill="none" stroke={[C.mint, C.teal2, C.mist][k]} strokeOpacity={0.8 - k * 0.2} strokeWidth="2" style={draw(600, k * 0.4)} />
          ))}
          {[60, 140, 220, 300, 380].map((x) => <circle key={x} cx={x} cy={100} r="3" fill={C.foam} opacity=".5" />)}
        </svg>
      );
    case "plan": // A sprout that grows
    case "garden":
      return (
        <svg viewBox="0 0 400 200" className={common} fill="none" strokeLinecap="round" aria-hidden="true">
          <path className="art-draw" d="M200 190V90" stroke={C.teal2} strokeWidth="3" style={draw(120)} />
          <path d="M200 120c-40-4-56-30-56-52 30 0 54 18 56 52Z" fill="rgba(86,212,207,.25)" stroke={C.mint} />
          <path d="M200 100c34-6 50-30 50-50-28 0-50 18-50 50Z" fill="rgba(61,184,173,.2)" stroke={C.teal2} />
          {kind === "garden" && <ellipse cx="200" cy="186" rx="120" ry="10" stroke={C.mist} strokeOpacity=".4" />}
          <circle cx="200" cy="40" r="6" fill={C.mint} className="anim-breathe" />
        </svg>
      );
    case "deadline": // Calendar row with a marked date
      return (
        <svg viewBox="0 0 400 200" className={common} fill="none" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect key={i} x={40 + i * 48} y="70" width="36" height="60" rx="8" stroke={C.mist} strokeOpacity=".35" fill={i === 4 ? "rgba(86,212,207,.18)" : "none"} />
          ))}
          <path className="art-draw" d="M58 150 C 140 150, 200 150, 250 150" stroke={C.mint} strokeWidth="2" style={draw(200)} />
        </svg>
      );
    case "debt": // Rising bars
      return (
        <svg viewBox="0 0 400 200" className={common} fill="none" aria-hidden="true">
          {[40, 70, 55, 95, 120, 140].map((h, i) => (
            <rect key={i} x={70 + i * 46} y={170 - h} width="28" height={h} rx="6" fill="rgba(86,212,207,.14)" stroke={C.teal2} strokeOpacity=".6" />
          ))}
          <path d="M50 120h300" stroke={C.mint} strokeDasharray="6 8" strokeOpacity=".7" />
        </svg>
      );
    case "shield": // A shield outline
      return (
        <svg viewBox="0 0 400 200" className={common} fill="none" aria-hidden="true">
          <path className="art-draw" d="M200 30 L260 52 V100 C260 140 232 162 200 174 C168 162 140 140 140 100 V52 Z" stroke={C.mint} strokeWidth="2" style={draw(420)} />
          <path d="M178 102 l16 16 30-34" stroke={C.teal2} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "radar": // Concentric radar
    default:
      return (
        <div className={`${common} grid place-items-center`} aria-hidden="true">
          <div className="anim-breathe h-36 w-36 rounded-full border border-mint/50 bg-[radial-gradient(circle,rgba(86,212,207,.35),transparent_70%)]" />
          <div className="anim-breathe absolute h-56 w-56 rounded-full border border-mint/15 [animation-delay:-1.5s]" />
        </div>
      );
  }
}
