// One still drawing per product in Building now (480x320), in the same flat
// style and colours as the stories. Keys match `art` in constants.
const BLUE = "var(--flow-input)";
const ACCENT = "var(--accent)";
const GOLD = "var(--flow-people)";
const GREEN = "var(--flow-output)";

// A practice test: four answers with one picked, and a topic chart whose
// shortest bar (the weak topic) stands out.
function Quiz() {
  return (
    <>
      <path d="M0 262h480v58H0Z" fill="#18181a" />
      <rect x="52" y="44" width="264" height="196" rx="14" fill="#0b0b0c" />
      <rect x="64" y="56" width="240" height="172" rx="6" fill="#29282d" />
      <path d="M20 240h328l-14 22H34Z" fill="#77757f" />
      <path d="M82 80h150M82 96h96" stroke="#f0efed" strokeWidth="8" strokeLinecap="round" />
      <circle cx="276" cy="86" r="15" fill="none" stroke={GOLD} strokeWidth="6" />
      <path d="M276 78v8l6 5" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      {[118, 144, 170, 196].map((y, i) => (
        <g key={y}>
          <rect x="80" y={y} width="208" height="20" rx="6" fill={i === 2 ? ACCENT : "#38373d"} />
          <circle cx="93" cy={y + 10} r="5" fill={i === 2 ? "#17121f" : "#77757f"} />
          <path d={`M108 ${y + 10}h${[96, 126, 110, 80][i]}`} stroke={i === 2 ? "#17121f" : "#a7a6ad"} strokeWidth="6" strokeLinecap="round" />
        </g>
      ))}
      <rect x="340" y="98" width="112" height="140" rx="12" fill="#f0efed" />
      <rect x="356" y="136" width="16" height="78" rx="4" fill={GREEN} />
      <rect x="378" y="150" width="16" height="64" rx="4" fill={GREEN} />
      <rect x="400" y="188" width="16" height="26" rx="4" fill={GOLD} />
      <rect x="422" y="144" width="16" height="70" rx="4" fill={GREEN} />
      <path d="M408 160v14M408 180v.5" stroke="#a8793a" strokeWidth="6" strokeLinecap="round" />
      <path d="M356 116h46" stroke="#a7a6ad" strokeWidth="7" strokeLinecap="round" />
      <g>
        <path d="M372 24v10M388 24v10M404 24v10M372 76v10M388 76v10M404 76v10M352 42h10M352 56h10M352 70h10M414 42h10M414 56h10M414 70h10" stroke="#77757f" strokeWidth="5" />
        <rect x="362" y="32" width="52" height="46" rx="6" fill={BLUE} />
        <rect x="376" y="44" width="24" height="22" rx="3" fill="#17121f" opacity="0.55" />
      </g>
    </>
  );
}

// A phone rings on a workbench; the job details land on a clipboard and the
// urgent one carries a flag.
function Call() {
  return (
    <>
      <path d="M0 250h480v70H0Z" fill="#18181a" />
      <path d="M0 250h480" stroke="#38373d" strokeWidth="8" />
      <rect x="82" y="62" width="104" height="188" rx="18" fill="#0b0b0c" />
      <rect x="90" y="72" width="88" height="168" rx="11" fill="#29282d" />
      <circle cx="134" cy="116" r="25" fill={ACCENT} />
      <path d="M122 110v12M130 102v28M138 106v20M146 111v10" stroke="#17121f" strokeWidth="5" strokeLinecap="round" />
      <path d="M112 160h44M120 174h28" stroke="#a7a6ad" strokeWidth="7" strokeLinecap="round" />
      <circle cx="134" cy="210" r="15" fill={GREEN} />
      <path d="M128 210l5 5 8-10" fill="none" stroke="#17121f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M62 128q-12 28 0 56M42 114q-20 42 0 84M206 128q12 28 0 56M226 114q20 42 0 84" fill="none" stroke={BLUE} strokeWidth="7" strokeLinecap="round" />
      <rect x="276" y="58" width="150" height="192" rx="12" fill="#77757f" />
      <rect x="288" y="76" width="126" height="162" rx="5" fill="#f0efed" />
      <rect x="324" y="46" width="54" height="24" rx="8" fill="#c4c2ca" />
      {[104, 136, 168].map((y, i) => (
        <g key={y}>
          <rect x="302" y={y - 9} width="18" height="18" rx="4" fill={GREEN} />
          <path d={`M307 ${y}l4 4 6-8`} fill="none" stroke="#17121f" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M334 ${y}h${[62, 48, 56][i]}`} stroke="#a7a6ad" strokeWidth="7" strokeLinecap="round" />
        </g>
      ))}
      <rect x="300" y="192" width="102" height="32" rx="6" fill={GOLD} />
      <path d="M316 216v-17h15l-4 5 4 5h-15" fill="#17121f" stroke="#17121f" strokeWidth="3" strokeLinejoin="round" />
      <path d="M346 208h40" stroke="#17121f" strokeWidth="7" strokeLinecap="round" />
    </>
  );
}

// A perfume bottle lit on a plinth, framed as a shot, with a clapperboard.
function Film() {
  return (
    <>
      <path d="M0 252h480v68H0Z" fill="#18181a" />
      <path d="M92 62L196 252h176Z" fill={GOLD} opacity="0.16" />
      <g transform="rotate(38 74 52)">
        <rect x="40" y="32" width="58" height="40" rx="8" fill="#77757f" />
        <rect x="96" y="28" width="12" height="48" rx="4" fill={GOLD} />
      </g>
      <path d="M62 74v178M36 252h52" stroke="#626067" strokeWidth="7" strokeLinecap="round" />
      <rect x="196" y="214" width="148" height="38" rx="6" fill="#4a494e" />
      <rect x="184" y="246" width="172" height="16" rx="5" fill="#626067" />
      <rect x="252" y="84" width="36" height="28" rx="5" fill={GOLD} />
      <rect x="260" y="110" width="20" height="12" fill="#c4c2ca" />
      <rect x="226" y="120" width="88" height="94" rx="14" fill={ACCENT} />
      <path d="M226 160q22-10 44 0t44 0v40q0 14-14 14h-60q-14 0-14-14Z" fill="#17121f" opacity="0.28" />
      <path d="M242 136v44" stroke="#f0efed" strokeWidth="7" strokeLinecap="round" opacity="0.8" />
      <path d="M176 84V56h30M364 84V56h-30" fill="none" stroke="#f0efed" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="350" cy="74" r="5" fill={GREEN} />
      <g transform="translate(372 178)">
        <rect x="0" y="24" width="88" height="62" rx="6" fill="#f0efed" />
        <path d="M14 48h44M14 64h28" stroke="#a7a6ad" strokeWidth="7" strokeLinecap="round" />
        <g transform="rotate(-14 0 22)">
          <rect x="0" y="2" width="88" height="20" rx="4" fill="#77757f" />
          <path d="M14 22l12-20M38 22L50 2M62 22L74 2" stroke="#f0efed" strokeWidth="8" />
        </g>
      </g>
    </>
  );
}

const ART = { quiz: Quiz, call: Call, film: Film };

export default function BuildingArt({ name }) {
  const Art = ART[name];
  if (!Art) throw new Error(`Unknown product drawing: ${name}`);
  return (
    <svg viewBox="0 0 480 320" aria-hidden="true" focusable="false">
      <rect width="480" height="320" fill="#202023" />
      <Art />
    </svg>
  );
}
