// The four drawings of the alert story (800x450). Phones crop the sides to
// 4:3, so everything that matters stays between x=100 and x=700. Colours are
// the site's grays plus its existing tints: water = input blue, signal =
// accent, crew = people gold. Movement is CSS only (.story in index.css).
const WATER = "var(--flow-input)";
const CREW = "var(--flow-people)";
const SIGNAL = "var(--accent)";
const DROP = "M0-16C7-5 11 1 11 8a11 11 0 0 1-22 0C-11 1-7-5 0-16Z";

function Drop({ x, y, scale = 1, className, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        className={className}
        style={{ "--delay": `${delay}ms` }}
        d={DROP}
        fill={WATER}
      />
    </g>
  );
}

// The boiler room, shared by the first and last scene.
function Room({ children }) {
  return (
    <>
      <rect width="800" height="450" fill="#202023" />
      <path d="M0 200h800M0 275h800M120 125v75M330 200v75M520 125v75M720 200v75M210 275v75M440 275v75" stroke="#29282d" strokeWidth="3" />
      <rect y="350" width="800" height="100" fill="#18181a" />
      <path d="M0 350h800" stroke="#38373d" strokeWidth="3" />
      {/* Side pipe with a valve wheel */}
      <path d="M132 95v255" stroke="#414046" strokeWidth="24" />
      <path d="M126 110v240" stroke="#626067" strokeWidth="4" />
      <circle cx="132" cy="238" r="27" fill="#202023" stroke="#8d8b94" strokeWidth="8" />
      <path d="M132 213v50M107 238h50" stroke="#8d8b94" strokeWidth="6" />
      {/* Main pipe into the tank */}
      <path d="M-10 95h610q30 0 30 30v40" fill="none" stroke="#4a494e" strokeWidth="34" />
      <path d="M-10 85h608" stroke="#77757f" strokeWidth="5" />
      <rect x="112" y="74" width="40" height="42" rx="6" fill="#626067" />
      {/* Tank */}
      <path d="M582 350v22M678 350v22" stroke="#4a494e" strokeWidth="14" strokeLinecap="round" />
      <rect x="560" y="150" width="140" height="208" rx="26" fill="#414046" />
      <rect x="574" y="164" width="14" height="180" rx="7" fill="#55535b" />
      <path d="M560 205h140M560 312h140" stroke="#303034" strokeWidth="5" />
      <circle cx="634" cy="256" r="26" fill="#202023" stroke="#a7a6ad" strokeWidth="6" />
      <path d="M634 256l11-13" stroke="#f0efed" strokeWidth="5" strokeLinecap="round" />
      {children}
      {/* The joint that leaks */}
      <rect x="314" y="70" width="52" height="50" rx="7" fill="#77757f" />
      <path d="M327 70v50M353 70v50" stroke="#55535b" strokeWidth="4" />
    </>
  );
}

export function PipeLeaks() {
  return (
    <>
      <Room>
        <ellipse cx="340" cy="391" rx="150" ry="25" fill={WATER} opacity="0.35" />
        <ellipse cx="340" cy="389" rx="108" ry="16" fill={WATER} opacity="0.55" />
        <ellipse className="story-ripple" cx="340" cy="389" rx="70" ry="10" fill="none" stroke="#f0efed" strokeOpacity="0.6" strokeWidth="3" />
      </Room>
      <path d="M334 96l9 9-7 7 6 10" fill="none" stroke="#17121f" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <path className="story-spray" d="M322 128q-20 8-32 34M358 128q20 8 32 34" fill="none" stroke={WATER} strokeWidth="6" strokeLinecap="round" />
      <Drop x={340} y={158} scale={1.15} className="story-drop" />
      <Drop x={340} y={232} scale={1.4} className="story-drop" delay={350} />
      <Drop x={340} y={312} scale={1.6} className="story-drop" delay={700} />
    </>
  );
}

export function SensorFeelsWater() {
  return (
    <>
      <rect width="800" height="450" fill="#202023" />
      <rect y="190" width="800" height="260" fill="#18181a" />
      <path d="M0 190h800" stroke="#38373d" strokeWidth="3" />
      <rect y="166" width="800" height="24" fill="#29282d" />
      <ellipse cx="400" cy="352" rx="312" ry="74" fill={WATER} opacity="0.3" />
      <ellipse cx="400" cy="350" rx="250" ry="56" fill={WATER} opacity="0.5" />
      <ellipse className="story-ripple" cx="400" cy="346" rx="176" ry="44" fill="none" stroke="#f0efed" strokeOpacity="0.55" strokeWidth="3" />
      {/* The sensor: a small round puck, drawn large */}
      <path d="M284 274v50c0 24 52 43 116 43s116-19 116-43v-50Z" fill="#a7a6ad" />
      <ellipse cx="400" cy="274" rx="116" ry="43" fill="#f0efed" />
      <ellipse cx="400" cy="274" rx="88" ry="31" fill="none" stroke="#c4c2ca" strokeWidth="4" />
      <ellipse className="story-light" cx="400" cy="274" rx="30" ry="12" fill={SIGNAL} />
      {/* Water rising around its foot */}
      <path d="M282 322c4 26 54 45 118 45s114-19 118-45c14 34-40 66-118 66s-132-32-118-66Z" fill={WATER} opacity="0.85" />
      <g fill="none" stroke={SIGNAL} strokeWidth="9" strokeLinecap="round">
        <path className="story-wave" style={{ "--delay": "0ms" }} d="M364 208a46 46 0 0 1 72 0" />
        <path className="story-wave" style={{ "--delay": "180ms" }} d="M336 180a82 82 0 0 1 128 0" />
        <path className="story-wave" style={{ "--delay": "360ms" }} d="M308 152a118 118 0 0 1 184 0" />
      </g>
      <Drop x={188} y={120} scale={1.7} className="story-drop" />
      <Drop x={188} y={258} scale={2.1} className="story-drop" delay={400} />
      <Drop x={612} y={196} scale={1.9} className="story-drop" delay={700} />
    </>
  );
}

function HardHat() {
  return (
    <>
      <path d="M-62 0a62 58 0 0 1 124 0Z" fill={CREW} />
      <path d="M-12-57h24V0h-24Z" fill="#f0efed" opacity="0.45" />
      <rect x="-78" y="-6" width="156" height="15" rx="7.5" fill={CREW} />
    </>
  );
}

export function PhoneBuzzes() {
  return (
    <>
      <rect width="800" height="450" fill="#202023" />
      <path d="M0 60h800M0 160h800M0 260h800" stroke="#252528" strokeWidth="4" />
      <rect y="336" width="800" height="114" fill="#38373d" />
      <rect y="336" width="800" height="12" fill="#4a494e" />
      {/* Mug */}
      <path d="M192 292h14a19 19 0 0 1 0 38h-14" fill="none" stroke="#a7a6ad" strokeWidth="10" />
      <path d="M116 272h78v72a18 18 0 0 1-18 18h-42a18 18 0 0 1-18-18Z" fill="#a7a6ad" />
      <path d="M138 252q-10-12 0-24t0-24M168 252q-10-12 0-24t0-24" fill="none" stroke="#626067" strokeWidth="5" strokeLinecap="round" />
      <g transform="translate(622 352)">
        <HardHat />
      </g>
      <g fill="none" stroke={SIGNAL} strokeWidth="9" strokeLinecap="round">
        <path className="story-wave" d="M270 150q-22 62 0 124M530 150q22 62 0 124" />
        <path className="story-wave" style={{ "--delay": "160ms" }} d="M240 126q-34 86 0 172M560 126q34 86 0 172" />
      </g>
      <g className="story-buzz">
        <rect x="298" y="26" width="204" height="394" rx="34" fill="#0b0b0c" stroke="#77757f" strokeWidth="5" />
        <rect x="312" y="40" width="176" height="366" rx="22" fill="#29282d" />
        <rect x="374" y="50" width="52" height="10" rx="5" fill="#0b0b0c" />
        <rect x="324" y="82" width="152" height="190" rx="18" fill="#3a3940" />
        <circle cx="400" cy="146" r="42" fill="#202023" />
        <g transform="translate(400 148) scale(2)">
          <path d={DROP} fill={WATER} />
        </g>
        <text x="400" y="238" textAnchor="middle" fill="#f0efed" fontSize="30" fontWeight="600">Act now</text>
        <rect x="324" y="308" width="152" height="66" rx="33" fill={SIGNAL} />
        <text x="400" y="351" textAnchor="middle" fill="#17121f" fontSize="28" fontWeight="600">I’m on it</text>
      </g>
    </>
  );
}

// A crew member, feet at 0,0. `children` are the arms and what they hold.
function Person({ children, walking = false }) {
  return (
    <>
      <path
        d={walking ? "M-10-98L-32-10M12-98l24 86" : "M-15-98v88M15-98v88"}
        stroke="#55535b"
        strokeWidth="27"
        strokeLinecap="round"
      />
      <path
        d={walking ? "M-34 0h-16M38 0H22" : "M-14 0h-16M30 0H14"}
        stroke="#8d8b94"
        strokeWidth="17"
        strokeLinecap="round"
      />
      <rect x="-9" y="-202" width="18" height="24" fill="#a7a6ad" />
      <rect x="-37" y="-186" width="74" height="100" rx="20" fill={CREW} />
      <path d="M-37-122h74M-37-102h74" stroke="#f0efed" strokeWidth="7" />
      <path d="M0-184v98" stroke="#202023" strokeWidth="4" />
      <circle cy="-215" r="26" fill="#c4c2ca" />
      <g transform="translate(0 -222) scale(.5)">
        <HardHat />
      </g>
      {children}
    </>
  );
}

export function CrewResponds() {
  return (
    <>
      <Room>
        <ellipse cx="350" cy="397" rx="92" ry="14" fill={WATER} opacity="0.4" />
      </Room>
      <g transform="translate(242 388)">
        <Person>
          <path d="M-32-168l-20 38 14 34" fill="none" stroke="#a7a6ad" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
          <g className="story-turn">
            {/* Wrench on the joint */}
            <path d="M66-236l26-34" stroke="#f0efed" strokeWidth="12" strokeLinecap="round" />
            <path d="M82-280a17 17 0 1 0 26 6" fill="none" stroke="#f0efed" strokeWidth="11" strokeLinecap="round" />
            <path d="M31-168l28-22 8-44" fill="none" stroke="#a7a6ad" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </Person>
      </g>
      <g className="story-arrive">
        <g transform="translate(486 396)">
          <Person walking>
            <path d="M32-168l22 36-16 30" fill="none" stroke="#a7a6ad" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M-66-82v-14h40v14" fill="none" stroke="#f0efed" strokeWidth="7" />
            <rect x="-92" y="-82" width="92" height="52" rx="8" fill={SIGNAL} />
            <path d="M-92-60H0" stroke="#17121f" strokeWidth="5" />
            <path d="M-32-168l-20 34 6 36" fill="none" stroke="#a7a6ad" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round" />
          </Person>
        </g>
      </g>
    </>
  );
}
