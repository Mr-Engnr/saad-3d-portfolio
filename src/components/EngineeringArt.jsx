// One still drawing per engineering project (400x250), in the same style and
// colours as the stories. Keys match `art` in constants (`projects`).
const BLUE = "var(--flow-input)";
const ACCENT = "var(--accent)";
const GOLD = "var(--flow-people)";
const GREEN = "var(--flow-output)";

function Jet() {
  return (
    <>
      <path d="M0 196q90-26 200-8t200-10v72H0Z" fill="#29282d" />
      <g transform="rotate(-14 200 120)">
        <path d="M78 122l34-10 176-8c26 2 48 10 60 18-12 8-34 16-60 18l-176-8Z" fill="#a7a6ad" />
        <path d="M168 122l-46 66h26l78-66Z" fill="#77757f" />
        <path d="M168 120l-30-44h20l62 44Z" fill="#626067" />
        <path d="M92 116L66 78h20l40 36Z" fill="#c4c2ca" />
        <path d="M254 106q26-14 50 2l-6 6h-44Z" fill={BLUE} />
        <path d="M74 122H36M78 132H52" stroke={GOLD} strokeWidth="6" strokeLinecap="round" />
      </g>
      <path d="M60 66V36h34M340 66V36h-34M60 184v30h34M340 184v30h-34" fill="none" stroke={ACCENT} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}
function City() {
  return (
    <>
      <path d="M0 214V150h40v-34h44v40h30V92h20V62h12v30h20v64h34v-30h46v40h30v-60h46v50h38v-24h40v88Z" fill="#38373d" />
      <path d="M56 134h10M56 150h10M126 112h10M126 132h10M126 152h10M214 146h10M290 126h10M290 146h10M364 158h10" stroke={GOLD} strokeWidth="7" />
      <path d="M0 214h400v36H0Z" fill="#18181a" />
      <path d="M46 176l62-26 62 18 62-58 62 22 62-66" fill="none" stroke={BLUE} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <g fill="#f0efed">
        <circle cx="46" cy="176" r="9" /><circle cx="108" cy="150" r="9" /><circle cx="170" cy="168" r="9" /><circle cx="232" cy="110" r="9" /><circle cx="294" cy="132" r="9" /><circle cx="356" cy="66" r="9" />
      </g>
    </>
  );
}
function Cloud() {
  return (
    <>
      <path d="M126 142a40 40 0 0 1 4-80 58 58 0 0 1 110-14 46 46 0 0 1 38 94Z" fill="#a7a6ad" />
      <path d="M148 142a30 30 0 0 1 0-56 42 42 0 0 1 80-8" fill="none" stroke="#c4c2ca" strokeWidth="7" strokeLinecap="round" />
      <path d="M72 206v-26q0-14 14-14h228q14 0 14 14v26M200 142v64" fill="none" stroke={ACCENT} strokeWidth="7" strokeLinecap="round" />
      <g>
        <rect x="42" y="192" width="60" height="40" rx="8" fill={BLUE} />
        <rect x="170" y="192" width="60" height="40" rx="8" fill={GOLD} />
        <rect x="298" y="192" width="60" height="40" rx="8" fill={GREEN} />
        <path d="M56 206h32M56 218h20M184 206h32M184 218h20M314 222v-10M328 222v-20M342 222v-14" stroke="#17121f" strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  );
}
function Gavel() {
  return (
    <>
      <path d="M0 208h400v42H0Z" fill="#18181a" />
      <path d="M62 116q0-32 32-32h72q32 0 32 32l12 50q4 28-18 28-14 0-24-18l-8-14h-60l-8 14q-10 18-24 18-22 0-18-28Z" fill="#a7a6ad" />
      <path d="M92 108v28M78 122h28" stroke="#202023" strokeWidth="9" strokeLinecap="round" />
      <circle cx="162" cy="114" r="8" fill={ACCENT} /><circle cx="180" cy="130" r="8" fill={BLUE} />
      <g transform="rotate(-32 292 110)">
        <rect x="286" y="104" width="14" height="112" rx="7" fill={GOLD} />
        <rect x="250" y="62" width="86" height="48" rx="10" fill={GOLD} />
        <path d="M266 62v48M320 62v48" stroke="#17121f" strokeOpacity="0.4" strokeWidth="6" />
      </g>
      <rect x="216" y="194" width="86" height="18" rx="7" fill="#77757f" />
    </>
  );
}
function Network() {
  const nodes = [[70, 66, BLUE], [330, 66, GOLD], [70, 190, GREEN], [330, 190, ACCENT]];
  return (
    <>
      <path d="M200 128L70 66M200 128l130-62M200 128L70 190M200 128l130 62" stroke="#77757f" strokeWidth="7" />
      {nodes.map(([x, y, color]) => (
        <g key={color} transform={`translate(${x} ${y})`}>
          <rect x="-38" y="-32" width="76" height="50" rx="8" fill="#a7a6ad" />
          <rect x="-29" y="-24" width="58" height="34" rx="4" fill={color} />
          <path d="M0 18v12M-18 32h36" stroke="#a7a6ad" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
      <rect x="150" y="100" width="100" height="56" rx="12" fill="#f0efed" />
      <path d="M170 138h34" stroke="#77757f" strokeWidth="7" strokeLinecap="round" />
      <circle cx="222" cy="138" r="6" fill={ACCENT} /><circle cx="236" cy="138" r="6" fill={GREEN} />
      <path d="M172 100V78M228 100V78" stroke="#f0efed" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}
const ART = { jet: Jet, city: City, cloud: Cloud, gavel: Gavel, network: Network };

export default function EngineeringArt({ name }) {
  const Art = ART[name];
  if (!Art) throw new Error(`Unknown engineering drawing: ${name}`);
  return (
    <svg viewBox="0 0 400 250" aria-hidden="true" focusable="false">
      <rect width="400" height="250" fill="#202023" />
      <Art />
    </svg>
  );
}
