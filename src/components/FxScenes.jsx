// The five drawings of the FX story (800x450), same rules as AlertScenes.jsx:
// everything that matters sits between x=100 and x=700, grays plus the
// existing tints: news = input blue, AI and the check = accent, trade =
// output green, review = people gold.
const NEWS = "var(--flow-input)";
const AI = "var(--accent)";
const TRADE = "var(--flow-output)";
const REVIEW = "var(--flow-people)";

function Desk({ top = 340 }) {
  return (
    <>
      <rect width="800" height="450" fill="#202023" />
      <path d="M0 70h800M0 160h800M0 250h800" stroke="#252528" strokeWidth="4" />
      <rect y={top} width="800" height={450 - top} fill="#38373d" />
      <rect y={top} width="800" height="12" fill="#4a494e" />
    </>
  );
}

// A newspaper page, 240x300, top left at 0,0.
function Paper() {
  return (
    <>
      <rect width="240" height="300" rx="8" fill="#f0efed" />
      <text x="120" y="60" textAnchor="middle" fill="#17121f" fontSize="58" fontWeight="700" letterSpacing="2">NEWS</text>
      <path d="M20 78h200" stroke="#17121f" strokeWidth="5" />
      <rect x="20" y="96" width="112" height="92" rx="4" fill={NEWS} />
      <path d="M32 172l28-34 22 20 34-42" fill="none" stroke="#17121f" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M148 104h72M148 126h72M148 148h72M148 170h50M20 212h200M20 234h200M20 256h200M20 278h130" stroke="#a7a6ad" strokeWidth="8" strokeLinecap="round" />
    </>
  );
}

export function NewsBreaks() {
  return (
    <>
      <Desk />
      <g className="story-wave" stroke={NEWS} strokeWidth="11" strokeLinecap="round">
        <path d="M236 92l-44-30M206 162l-58-14M206 236l-56 12M564 92l44-30M594 162l58-14M594 236l56 12" />
      </g>
      <g className="story-pop">
        <g transform="translate(276 84) rotate(-4 120 150)">
          <rect x="16" y="14" width="240" height="300" rx="8" fill="#77757f" />
          <Paper />
        </g>
      </g>
    </>
  );
}

export function AiReads() {
  return (
    <>
      <Desk top={360} />
      {/* A friendly reader: the AI, holding the paper */}
      <path d="M400 62V34" stroke="#a7a6ad" strokeWidth="9" strokeLinecap="round" />
      <circle className="story-light" cx="400" cy="28" r="13" fill={AI} />
      <rect x="284" y="62" width="232" height="150" rx="46" fill="#a7a6ad" />
      <rect x="264" y="112" width="24" height="54" rx="12" fill="#77757f" />
      <rect x="512" y="112" width="24" height="54" rx="12" fill="#77757f" />
      <rect x="306" y="86" width="188" height="96" rx="32" fill="#17121f" />
      <g className="story-read" fill={AI}>
        <circle cx="362" cy="132" r="17" />
        <circle cx="438" cy="132" r="17" />
      </g>
      <path d="M312 232q88-34 176 0l34 150H278Z" fill="#77757f" />
      <g transform="translate(262 214)">
        <rect width="276" height="186" rx="8" fill="#f0efed" />
        <path d="M138 0v186" stroke="#c4c2ca" strokeWidth="4" />
        <rect x="18" y="20" width="102" height="62" rx="4" fill={NEWS} />
        <path d="M18 104h102M18 126h102M18 148h70M156 28h102M156 50h102M156 72h64M156 126h102M156 148h102" stroke="#a7a6ad" strokeWidth="8" strokeLinecap="round" />
        <rect className="story-mark" x="150" y="92" width="114" height="20" rx="5" fill={AI} />
      </g>
      <g fill="#a7a6ad">
        <rect x="244" y="282" width="40" height="54" rx="18" />
        <rect x="516" y="282" width="40" height="54" rx="18" />
      </g>
    </>
  );
}

// The one that matters most: a gate every trade has to get through. It is lit
// in the accent, has the biggest single shape and gets the longest time.
export function SafetyCheck() {
  return (
    <>
      <rect width="800" height="450" fill="#29243a" />
      <circle cx="400" cy="205" r="262" fill={AI} opacity="0.09" />
      <circle cx="400" cy="205" r="204" fill={AI} opacity="0.12" />
      <rect y="372" width="800" height="78" fill="#18181a" />
      <path d="M0 372h800" stroke="#4a494e" strokeWidth="4" />
      {/* Barrier across the road; it lifts once the check is done */}
      <g className="story-gate">
        <path d="M588 314H760" stroke="#f0efed" strokeWidth="20" strokeLinecap="round" />
        <path d="M618 314h26M672 314h26M726 314h26" stroke={AI} strokeWidth="20" />
      </g>
      <rect x="566" y="288" width="40" height="86" rx="8" fill="#a7a6ad" />
      {/* The trade, waiting at the gate */}
      <g transform="translate(116 276)">
        <rect width="112" height="78" rx="10" fill="#f0efed" />
        <path d="M18 24h48M18 44h76" stroke="#a7a6ad" strokeWidth="8" strokeLinecap="round" />
        <circle cx="26" cy="86" r="11" fill="#77757f" />
        <circle cx="86" cy="86" r="11" fill="#77757f" />
        <path d="M78 24h16" stroke={TRADE} strokeWidth="10" strokeLinecap="round" />
      </g>
      <g className="story-shield">
        <path d="M400 34c48 36 98 50 142 52v110c0 84-58 138-142 172-84-34-142-88-142-172V86c44-2 94-16 142-52Z" fill={AI} />
        <path d="M400 66c40 27 78 40 114 44v86c0 66-44 110-114 140-70-30-114-74-114-140v-86c36-4 74-17 114-44Z" fill="#17121f" opacity="0.22" />
        <path className="story-tick" d="M334 200l46 48 90-98" pathLength="1" fill="none" stroke="#f0efed" strokeWidth="28" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  );
}

function Coin({ sign, fill }) {
  return (
    <>
      <circle r="78" fill={fill} />
      <circle r="60" fill="none" stroke="#17121f" strokeOpacity="0.35" strokeWidth="6" />
      <text y="30" textAnchor="middle" fill="#17121f" fontSize="86" fontWeight="600">{sign}</text>
    </>
  );
}

export function TradePlaced() {
  return (
    <>
      <Desk top={360} />
      <g fill="none" stroke={TRADE} strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
        <path className="story-wave" d="M288 98q112-62 224 0M512 98l-10-34M512 98l-36 4" />
        <path className="story-wave" style={{ "--delay": "260ms" }} d="M512 312q-112 62-224 0M288 312l10 34M288 312l36-4" />
      </g>
      <g className="story-from-left">
        <g transform="translate(246 205)">
          <Coin sign="$" fill="#c4c2ca" />
        </g>
      </g>
      <g className="story-from-right">
        <g transform="translate(554 205)">
          <Coin sign="€" fill={TRADE} />
        </g>
      </g>
      <circle cx="400" cy="205" r="44" fill="#17121f" stroke={TRADE} strokeWidth="6" />
      <path className="story-tick" d="M380 206l14 15 27-30" pathLength="1" fill="none" stroke={TRADE} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

export function Reviewed() {
  return (
    <>
      <Desk top={360} />
      <rect x="268" y="50" width="264" height="352" rx="20" fill="#77757f" />
      <rect x="290" y="82" width="220" height="298" rx="8" fill="#f0efed" />
      <rect x="350" y="32" width="100" height="46" rx="14" fill="#a7a6ad" />
      <circle cx="400" cy="52" r="8" fill="#202023" />
      {[136, 206, 276].map((y, index) => (
        <g key={y}>
          <circle cx="332" cy={y} r="19" fill={REVIEW} />
          <path className="story-tick" style={{ "--delay": `${300 + index * 420}ms` }} d={`M323 ${y}l7 8 12-14`} pathLength="1" fill="none" stroke="#17121f" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M370 ${y - 8}h114M370 ${y + 12}h74`} stroke="#a7a6ad" strokeWidth="8" strokeLinecap="round" />
        </g>
      ))}
      <g className="story-look">
        <path d="M588 306l54 62" stroke={REVIEW} strokeWidth="26" strokeLinecap="round" />
        <circle cx="546" cy="256" r="62" fill={REVIEW} opacity="0.2" />
        <circle cx="546" cy="256" r="62" fill="none" stroke={REVIEW} strokeWidth="15" />
        <path d="M512 240q12-24 38-26" fill="none" stroke="#f0efed" strokeWidth="8" strokeLinecap="round" />
      </g>
    </>
  );
}
