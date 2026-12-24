// ---------------------------------------------------------------------------
// 01 / AI Systems & Products. Source of truth: docs-private/ (local only).
// Never publish placeholder text. A missing link, stack, or image is left as
// a TODO comment here and the field is omitted, so the card renders without it.
// ---------------------------------------------------------------------------

// Flagship case study. Delivered for a paying client under NDA:
// no client name, no performance numbers, no screenshots of the live system.
export const fxTradingAgent = {
  name: "News-Driven FX Trading Agent",
  slug: "fx-trading-agent",
  category: "Agentic AI · Financial systems",
  summary:
    "Turns breaking financial news into currency (FX) trades. It reads live news, has an AI language model (LLM) judge each item as a possible trade, and sends an order to the broker, Interactive Brokers, only after it clears a dedicated safety layer.",
  engagement: "Delivered for a paying client. Details under NDA.",
  role: "AI Agent Developer & System Architect",
  // Visual-first card: one line, max 3 chips; the rest sits in Read more.
  outcome: "Trades currency on breaking news, behind a safety gate.",
  chips: ["Python", "OpenAI API", "Interactive Brokers"],
  flow: [
    { icon: "newspaper", type: "input", label: "News" },
    { icon: "brain", type: "ai", label: "AI judge" },
    { icon: "shield-check", type: "ai", label: "Safety gate", gate: true },
    { icon: "arrow-left-right", type: "output", label: "Trade" },
    { icon: "clipboard-check", type: "people", label: "Review" },
  ],
  tags: ["Python", "OpenAI API", "Interactive Brokers API", "LSEG Eikon"],
  stages: [
    {
      name: "News Agent",
      detail:
        "Reads live financial news from LSEG Eikon, a professional news and market-data feed.",
    },
    {
      name: "LLM Judge",
      detail: "An AI language model weighs each news item as a possible trade.",
    },
    {
      name: "Safety Layer",
      detail:
        "Validation and safety checks gate every proposed order before it can reach the broker.",
      gate: true,
    },
    {
      name: "Execution",
      detail: "Orders that pass are sent through the Interactive Brokers API.",
    },
    {
      name: "Post-Trade Review",
      detail: "Every executed trade is reviewed after the fact.",
    },
  ],
  safetyNote:
    "The LLM proposes. It never places an order directly: every trade has to clear the safety layer first.",
};

// ---------------------------------------------------------------------------
// 01 / Flagship case study: Black Rock Electric (in-page, #black-rock-electric).
// Facts only from docs-private/ (local only); content rules in
// docs-private/client-rules.md. Never name the end client's building or its
// owner; never link the private portal.
// ---------------------------------------------------------------------------
export const blackRockCaseStudy = {
  name: "Black Rock Electric",
  slug: "black-rock-electric",
  category: "Website · Crew portal · Building monitoring",
  status: "In active development",
  summary:
    "A website, a custom crew portal, and building monitoring for an electrical contractor in Colorado, built as connected pieces.",
  // Visible head (visual-first): one line, max 3 chips. Everything else is in
  // the section's Read more.
  outcome:
    "One portal where an electrical contractor’s crews run their jobs and see building alerts live.",
  chips: ["React", "FastAPI", "Supabase"],
  role: "Developer for the full project, in a phased engagement.",
  url: "https://blackrockelectric.pro/",
  domain: "blackrockelectric.pro",
  problem:
    "The contractor’s crews ran on off-the-shelf software. This project replaces it with a custom crew portal, alongside a new website and building monitoring for a mountain resort property in Colorado.",
  // The launch section's piece map, in display order. Each piece has a short
  // `line` for the map and a `stack` shown as chips under the stage; screens
  // are owner-approved redacted copies (provenance in docs-private/). Laptop
  // screens: public/images/<src>-{640,800,1280}.webp at 16:10. Phone screen:
  // <src>-{348,696}.webp.
  // `callouts` put numbered markers on a screen: x/y are the marker's centre
  // as a percentage of the screenshot (measured on the 1280/696 files). The
  // notes under the stage are the accessible text; describe only what is
  // visible in the screenshot and backed by docs-private/.
  // The piece shown before any interaction (its radio is checked by default).
  defaultPiece: "monitoring",
  pieces: [
    {
      key: "monitoring",
      name: "Building monitoring",
      detail:
        "Live sensor status, alerts, and device tags for a mountain resort property in Colorado.",
      line: "Live sensor status, alerts, device tags",
      stack: ["FastAPI", "Postgres with TimescaleDB", "Redis"],
      hosted: true,
      screens: [
        {
          key: "dashboard",
          frame: "laptop",
          src: "black-rock/4-monitoring",
          caption:
            "Monitoring dashboard: live sensor status and alerts (sample building).",
          alt: "Building monitoring dashboard for a sample site, with a water-detected alert, a heat-tape warning, and sensor tiles grouped by room",
          callouts: [
            {
              x: 30.5,
              y: 32.5,
              text: "Water detected: the alert names the sensor and the room, and shows that nobody has taken it yet.",
            },
            {
              x: 63.5,
              y: 32.5,
              text: "A warning when roof heat tape draws more current than its normal level.",
            },
            {
              x: 51.5,
              y: 62.5,
              text: "Every sensor, grouped by room, with its live reading such as temperature or humidity.",
            },
          ],
        },
        {
          key: "mobile",
          frame: "phone",
          src: "black-rock/5-mobile-phone",
          caption: "Building monitoring on mobile.",
          alt: "Phone screen showing a building’s sensors, with a flood sensor alert at the top",
          callouts: [
            {
              x: 62,
              y: 35.5,
              text: "On the phone: how many sensors are in alarm, in warning, or fine, and when the hub last reported.",
            },
            {
              x: 89,
              y: 56.5,
              text: "The flood alert, with its room and the time it started.",
            },
          ],
        },
      ],
    },
    {
      key: "portal",
      name: "Crew portal",
      detail:
        "A custom crew portal replacing the client’s previous off-the-shelf software. Installable as a PWA.",
      line: "Scheduling, estimates, time clock",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind",
        "Installable PWA",
        "Supabase (Postgres, Auth, row-level security, Realtime, Storage, Edge Functions)",
        "Resend email",
      ],
      hosted: true,
      screens: [
        {
          key: "schedule",
          label: "Schedule",
          frame: "laptop",
          src: "black-rock/2-schedule",
          caption: "Crew portal schedule, week view. Customer details blurred.",
          alt: "Crew portal schedule in week view with job cards on each day; customer names and notes are blurred",
          callouts: [
            {
              x: 46,
              y: 10.5,
              text: "Day, week and month views of the crews’ jobs.",
            },
            {
              x: 27,
              y: 27.4,
              text: "Each job sits on its day with its time slot.",
            },
            {
              x: 18.6,
              y: 82.5,
              text: "A clash marker warns when a job is double-booked.",
            },
          ],
        },
        {
          key: "estimate",
          label: "Estimate",
          frame: "laptop",
          src: "black-rock/3-estimate",
          caption:
            "Crew portal estimate with line items and a total. Customer details blurred.",
          alt: "Crew portal estimate builder showing services, prices, and a total; the customer name and address are blurred",
          callouts: [
            {
              x: 54.7,
              y: 19,
              text: "The estimate is built in steps: site, scope, pricing, then review.",
            },
            {
              x: 22.7,
              y: 51,
              text: "Line items, each with its price.",
            },
            {
              x: 72.3,
              y: 12.2,
              text: "The total stays at the top.",
            },
          ],
        },
      ],
    },
    {
      key: "website",
      name: "Website",
      detail: "The public website, live at blackrockelectric.pro.",
      line: "The public site, blackrockelectric.pro",
      stack: ["Astro", "Tailwind CSS v4", "Netlify", "GitHub Actions"],
      screens: [
        {
          key: "website",
          frame: "laptop",
          src: "black-rock/1-website",
          caption: "The public website, blackrockelectric.pro.",
          alt: "Black Rock Electric website homepage with a headline and a contact form; the location is blurred",
        },
      ],
    },
    {
      key: "rooms",
      name: "3D rooms",
      // Owner-confirmed wording (2026-12-10).
      detail: "3D room models with sensor tags. Scoped, not built yet.",
      line: "3D room models with sensor tags",
      status: "Planned",
      screens: [],
    },
  ],
  // Plain-language label beside the hosted pieces in the map. The technical
  // sentence (`hosting`) appears only inside the full case study.
  hostingLabel: "Runs on the client’s own server",
  hosting:
    "The portal and monitoring run on a DigitalOcean server behind Caddy, in the client’s name.",
  // "How the pieces fit together" diagram under the stage. Source: the code
  // read in docs-private/black-rock-system-notes.md. Building monitoring lives
  // inside the Crew portal (one app, one sign-in, a header switch); the
  // website is a separate site. Alerts never create jobs and the website form
  // does not feed the portal, so neither link is drawn.
  flow: {
    title: "How the pieces fit together",
    websiteLabel: "Hosted separately",
    portalLabel: "One app, one sign-in",
    switchLabel: "One switch in the header",
    monitoringChain: [
      "Sensors in the building",
      "A small hub sends readings out",
      "Alerts on laptop and phone",
    ],
  },
  // "Watch an alert arrive": an illustration of the built, live alert flow
  // (docs-private/black-rock-system-notes.md, steps marked BUILT). Plays once
  // when scrolled into view; the resting markup is the finished state.
  // Four illustrated scenes, one at a time, in plain words
  // (components/AlertScenes.jsx draws them in this order).
  alertStory: {
    title: "From leak to help",
    captions: [
      "A pipe leaks",
      "The sensor feels water",
      "The phone buzzes",
      "The crew responds",
    ],
    cta: "Want this for your crews?",
  },
  features: [
    {
      group: "Crew portal",
      items: [
        "Scheduling with day, week, and month views",
        "Drag to reschedule",
        "Double-booking warnings",
        "Time clock",
        "Estimates",
        "Invoicing",
      ],
    },
    {
      group: "Building monitoring",
      items: ["Live sensor status", "Alerts", "Device tags"],
    },
  ],
};

// Product cards, in display order. `published: false` keeps a card in the
// data but out of the rendered page. Images follow the client-preview set:
// public/images/<slug>-640|800|1280.webp at 1280×900.
export const aiProducts = [
  {
    name: "HealthPrep AI",
    slug: "healthprep-ai",
    published: true,
    category: "AI · Nursing exam prep",
    description:
      "Helps nursing students prepare for the NCLEX, the US nursing licensing exam, with Next Generation NCLEX (NGN) style practice questions, instant rationales and structured study programs.",
    contribution: "Built the whole site.",
    outcome:
      "Practice questions and instant AI rationales for US nursing licensing exams.",
    chips: ["Next.js", "Claude", "Stripe"],
    // "Subscribers only" = the server-side paywall (owner wording, 2026-12-11).
    flow: [
      { icon: "library", type: "input", label: "Question bank" },
      { icon: "sparkles", type: "ai", label: "Claude" },
      { icon: "message-square-text", type: "output", label: "Rationale" },
      { icon: "users", type: "people", label: "Subscribers only" },
    ],
    highlights: [
      "A 2,000+ question NCLEX RN/PN bank, with new questions generated live by Claude when needed.",
      "A server-side paywall, so only paying users get questions.",
      "Self-serve billing.",
    ],
    stack: [
      { name: "Next.js", detail: "API routes" },
      { name: "Supabase", detail: "Postgres, Auth" },
      { name: "Claude", detail: "via the Anthropic API" },
      {
        name: "Stripe",
        detail: "subscriptions, trial, webhooks, billing portal",
      },
      { name: "Vercel" },
    ],
    url: "https://www.healthprep-ai.com/",
    domain: "healthprep-ai.com",
    // TODO(owner): supply an inside-product screenshot (study dashboard or a
    // question with its rationale), then add `image` (1280×900 WebP set).
    // Content rules for this card: docs-private/client-rules.md.
  },
  {
    name: "EIDOPHOR Voice",
    slug: "eidophor-voice",
    // Hidden until it has highlights, a stack and a live link (see
    // docs-private/projects-inventory.md).
    published: false,
    category: "AI voice agent",
    description:
      "An AI receptionist that answers a business's calls. Also known as MyVoiceAgent.",
    // Renders as a typographic sheet (title + value only until these exist):
    // TODO(owner): 3 `highlights`, `stack` ([{ name, detail? }]), live `url` +
    // `domain`, optional `contribution`. Screenshot → `image` (1280×900 set).
  },
];

// Web builds: client websites, shown as three open cards in section 03.
// Each has two screenshots under public/images/web/<slug>-<shot.key>-{640,800,1280}.webp
// (16:10). `loop` is an optional short muted video played on hover (desktop).
export const clientProjects = [
  {
    name: "8K AI Films",
    outcome: "A cinematic pitching site for an AI film brand.",
    chips: ["AI", "Digital media"],
    slug: "8k-ai-films",
    contribution:
      "Built a cinematic pitching website for the client, including generated visual/video content and a scroll-driven animated experience designed for presentation and pitching.",
    url: "https://8kaifilms.com/",
    domain: "8kaifilms.com",
    category: "AI · Digital media",
    description:
      "A pitching website for an AI film brand, presenting its film series, characters and story timelines.",
    loop: "video/8k-ai-films-loop.mp4",
    shots: [
      {
        key: "hero",
        label: "Hero",
        alt: "8K AI Films homepage: a film title set over footage of an aircraft above the clouds",
      },
      {
        key: "inner",
        label: "Scene",
        alt: "8K AI Films story scene: a chapter title over footage of a truck leaving a cargo facility at dusk",
      },
    ],
  },
  {
    name: "SusuKonnect",
    outcome: "Lets communities run group savings circles online, with identity checks.",
    chips: ["Fintech", "Community savings"],
    slug: "susukonnect",
    contribution:
      "Built the platform from scratch, including product logic, UI implementation, development, QA, and KYC-related workflow implementation.",
    url: "https://susukonnect.com/",
    domain: "susukonnect.com",
    category: "Fintech · Community savings",
    description:
      "Lets communities across Africa, the Caribbean and the diaspora run group savings circles online, with KYC (identity checks) for members.",
    shots: [
      {
        key: "hero",
        label: "Hero",
        alt: "SusuKonnect homepage: headline about digitized savings circles beside a sample circle dashboard",
      },
      {
        key: "inner",
        label: "Features",
        alt: "SusuKonnect platform features section with six feature cards",
      },
    ],
  },
  {
    name: "AI InterConnect",
    outcome: "Website for a B2B firm selling AI-powered outreach and sales.",
    chips: ["AI", "B2B growth"],
    slug: "ai-interconnect",
    contribution:
      "Converted an existing GoHighLevel drag-and-drop website into a standalone HTML website and deployed it on LeadEngine.",
    url: "https://www.aiinterconnect.com/",
    domain: "aiinterconnect.com",
    category: "AI · B2B growth",
    description:
      "The website of a firm selling AI-powered outreach and sales services to B2B companies, moved off GoHighLevel and deployed on the client’s hosting platform (LeadEngine).",
    shots: [
      {
        key: "hero",
        label: "Hero",
        alt: "AI InterConnect homepage: headline about executive relationships beside a list of three growth systems",
      },
      {
        key: "inner",
        label: "Process",
        alt: "AI InterConnect process section: a headline beside six numbered steps from target to follow-up",
      },
    ],
  },
];

const hydroponicsProject = {
  name: "AI-Powered IoT Hydroponics System",
  category: "AI · IoT · Embedded Systems · Cloud",
  featured: true,
  image: "hydroponics/prototype",
  imageWidth: 800,
  imageHeight: 1067,
  alt: "Hydroponics prototype exhibited with lettuce, nutrient reservoirs, Raspberry Pi control hardware, and monitoring dashboards",
  description:
    "A smart hydroponics farming system built around Raspberry Pi, real-time sensors, automated nutrient and water control, plant health monitoring, and cloud-connected dashboards.",
  role: "Computer Engineer · AI & Embedded Systems Developer",
  outcome: "Sensors and AI keep a hydroponic farm watered and fed.",
  chips: ["Raspberry Pi", "Python", "IoT"],
  tags: [
    "Raspberry Pi",
    "Python",
    "IoT Sensors",
    "Relay Control",
    "Machine Learning",
    "Azure IoT",
    "Dashboard",
  ],
  url: null,
  details: {
    overview:
      "An AI-powered hydroponics system that monitors environmental and water conditions in real time, automates actuation through pumps and relays, and uses machine learning for plant disease detection and nutrient-status prediction. A live dashboard and physical prototype bring the sensing, control, and monitoring workflow together.",
    capabilities: [
      "Monitors pH, EC/TDS, water level, temperature, and humidity.",
      "Uses Raspberry Pi as the edge controller, with relays and pumps for nutrient and water control.",
      "Includes plant disease detection and nutrient-status / deficiency prediction.",
      "Connects sensor data to a live dashboard and a cloud-connected monitoring workflow.",
    ],
    sections: [
      {
        title: "Physical Prototype",
        description:
          "The working prototype demonstrated physically, with plants, reservoirs, sensing hardware, and actuation connected on the exhibition bench.",
        images: [
          {
            src: "hydroponics/exhibition",
            width: 1139,
            height: 1600,
            alt: "Exhibited hydroponics prototype with lettuce, grow lights, reservoirs, tubing, and control electronics",
            caption: "Physical prototype at the exhibition.",
          },
        ],
      },
      {
        title: "System Architecture",
        description:
          "Raspberry Pi connects sensing, actuation, and machine-learning workflows. The diagram outlines an Azure-connected, digital-twin-oriented monitoring architecture; it is not a claim that every depicted cloud or mobile component was fully deployed.",
        images: [
          {
            src: "hydroponics/architecture",
            width: 1100,
            height: 560,
            alt: "HydroGrow architecture linking real-time sensors, Raspberry Pi, nutrient pumps, machine learning, and Azure-oriented monitoring",
            caption: "System overview and cloud monitoring architecture.",
          },
        ],
      },
      {
        title: "Hardware and Sensors",
        description:
          "The annotated hardware identifies the Raspberry Pi 4B, relay module, ADS1115 ADC, pH probe, TDS/EC sensing, DHT22 temperature/humidity sensor, and nutrient and water reservoirs.",
        images: [
          {
            src: "hydroponics/hardware",
            width: 528,
            height: 632,
            alt: "Annotated Raspberry Pi controller, relay board, pH and TDS sensor modules, reservoirs, and DHT22 sensor",
            caption: "Labeled sensing and control hardware.",
          },
        ],
      },
      {
        title: "Dashboard / Monitoring",
        description:
          "Dashboard views from the physical demonstration show water and environmental readings, system alerts, and plant disease and nutrient-status outputs.",
        images: [
          {
            src: "hydroponics/dashboard",
            width: 1200,
            height: 900,
            alt: "HydroGrow dashboard on a laptop showing pH, EC, water level, temperature, humidity, and alerts",
            caption: "Live dashboard photographed during the demonstration.",
          },
          {
            src: "hydroponics/analytics",
            width: 1200,
            height: 900,
            alt: "Plant analytics monitoring view showing disease and nutrient-status outputs",
            caption:
              "Plant analytics and digital-twin-oriented monitoring view.",
          },
        ],
      },
    ],
  },
};

// 04 / Building now: the owner's own products in progress, max 3 cards.
// Approved 2026-12-11; facts in docs-private/phase1-discovery-2026-12-11.md.
// No links yet (none is launched). EIDOPHOR Voice: never show backend or
// client data; any call animation shown must be labelled "Scripted demo".
// EIDOPHOR Films: never use the reference image of a real brand's ad.
export const buildingNow = [
  {
    name: "SiliconPrep",
    status: "In testing",
    line: "Interview prep for chip-design graduates in Pakistan, with a code lab and AI hints.",
    flow: [
      { icon: "code", type: "input", label: "Test code" },
      { icon: "cpu", type: "ai", label: "Simulator" },
      { icon: "sparkles", type: "ai", label: "AI hint" },
      { icon: "graduation-cap", type: "people", label: "Graduate" },
    ],
  },
  {
    name: "EIDOPHOR Voice",
    status: "Prototype",
    line: "An AI receptionist that answers trade businesses’ calls and hands urgent ones to a person.",
    flow: [
      { icon: "phone-incoming", type: "input", label: "Call" },
      { icon: "audio-lines", type: "ai", label: "AI answers" },
      { icon: "clipboard-list", type: "output", label: "Job details" },
      { icon: "users", type: "people", label: "Your team" },
    ],
  },
  {
    name: "EIDOPHOR Films",
    status: "Pre-launch",
    line: "My AI ad studio: short product films for beauty and fragrance brands.",
    flow: [
      { icon: "pen-line", type: "input", label: "Brief" },
      { icon: "wand-sparkles", type: "ai", label: "AI video" },
      { icon: "clapperboard", type: "people", label: "Director’s edit" },
      { icon: "film", type: "output", label: "Ad film" },
    ],
  },
];

// Engineering background (section 05). Hydroponics is the one visual card;
// the rest render as a compact text list in Works.jsx (no preview images).
export const projects = [
  hydroponicsProject,
  {
    name: "Fighter Jet CNN Classifier",
    category: "Computer vision",
    description:
      "A neural network that classifies fighter jet images, with a Streamlit demo.",
    tags: ["Python", "TensorFlow", "CNN", "Streamlit"],
    linkLabel: "View repository",
    url: "https://github.com/Mr-Engnr/fighterjet-cnn-classifier",
  },
  {
    name: "Chicago Crime ETL Pipeline",
    category: "Data engineering",
    // Power BI is future work per the repo README, so it is not claimed. The
    // README states the dataset has "over 1.4 million crime records".
    description:
      "Cleans 1.4M+ Chicago crime records (2012–2017) into monthly trends in SQLite.",
    tags: ["Python", "Pandas", "SQLite", "ETL"],
    linkLabel: "View repository",
    url: "https://github.com/Mr-Engnr/chicago-crime-etl",
  },
  {
    name: "End-to-End AWS Data Solution",
    category: "Cloud infrastructure",
    // Stack owner-confirmed (2026-12-10): EC2, S3, Lambda, RDS, Power BI.
    description:
      "A multi-source data pipeline on AWS, reported in Power BI.",
    tags: ["AWS EC2", "S3", "Lambda", "RDS", "Python", "Power BI"],
    linkLabel: "View documentation",
    url: "https://drive.google.com/file/d/18jDXEx8sc_0sFcKDsXNtfu2gJ7KEzcjt/view?usp=drive_link",
  },
];

export const additionalProjects = [
  {
    name: "Game Bidding Platform",
    url: "https://github.com/Mr-Engnr/game-bidding-platform",
  },
  {
    name: "Enterprise Network Architecture",
    url: "https://drive.google.com/drive/folders/1ItlTgba5bN4Yqpol6YGLm_LpkWXPISPN?usp=sharing",
  },
];

export const experiences = [
  {
    role: "AI Engineer",
    company: "Black Rock Electric",
    date: "Sep 2026 – Present",
    points: [
      "Building the contractor’s website, custom crew portal, and building monitoring as connected pieces.",
    ],
  },
  {
    role: "AI & Data Science Intern",
    company: "Data Pilot",
    date: "Jan 2026 – Present",
    points: [
      "Developing an AI email generation system with a focus on personalization.",
      "Implemented prompt optimization and backend integration for scalable AI deployment.",
    ],
  },
  {
    role: "Cloud Engineer Trainee",
    company: "ACM UET Lahore",
    date: "Jul 2024 – Sep 2024",
    points: [
      "Built an end-to-end AWS data pipeline with EC2, S3, Lambda, and RDS, integrating multiple sources and automating ETL workflows.",
    ],
  },
];

// Shown as one short line under the experience list.
export const experienceNote =
  "Also: Campus Ambassador for Manafa Technologies (Dec 2025 – Present) and Exarta Labs (Feb – Jun 2025).";

// How an engagement runs (owner-provided steps). Rendered after the reviews.
export const processSteps = [
  {
    title: "Free 30-minute call",
    detail: "We talk through what you want built. You leave with a plan.",
  },
  {
    title: "Fixed-scope build",
    detail: "We agree the scope before I start, then I build it.",
  },
  {
    title: "Launch and support",
    detail: "I ship it and stay on to support it.",
  },
];

// Client reviews quoted from the owner's public Fiverr profile. Text is
// word for word, spelling included; longer ones are cut only at whole
// sentences. Reviews left by the owner's own account are intentionally
// excluded. `build: true` marks a review of build work (not coaching): those
// are the three cards under the flagship.
export const reviewSummary = {
  // Owner decision: rating only, no review count. index.html (image alt) and
  // og-image.png repeat it: update all three together.
  average: "5.0",
  platform: "Fiverr",
};
// The hero shows one at a time: short, five stars, whole sentences only.
export const heroReviews = [
  {
    name: "annatambini",
    quote: "Saad exceeded my expectations from start to finish.",
  },
  {
    name: "violetquark",
    quote:
      "I hired Saad to set up an automated job search workflow, and it’s the best investment I’ve made in my search.",
  },
  {
    name: "buddha3324",
    quote: "I own two businesses. I use Saad exclusively now. He is worth it.",
  },
  {
    name: "conakry224",
    quote: "As always Saad is very proactive and goes above and beyond.",
  },
  {
    name: "sambadaoui",
    quote: "He is truly a professional.",
  },
  {
    name: "juliocarrizales",
    quote:
      "Working with Saad was great! Awesome to work and extremely knowledgeable!",
  },
];
export const reviews = [
  {
    name: "annatambini",
    country: "United States",
    rating: 5,
    gig: "AI web application",
    build: true,
    quote:
      "Saad exceeded my expectations from start to finish. His expertise in AI and web development is outstanding.",
  },
  {
    name: "violetquark",
    country: "United States",
    rating: 5,
    gig: "Job search automation",
    build: true,
    quote:
      "I hired Saad to set up an automated job search workflow, and it’s the best investment I’ve made in my search.",
  },
  {
    name: "conakry224",
    country: "United States",
    rating: 5,
    gig: "Fintech startup website",
    build: true,
    quote:
      "Saad was very helpful in walking me through step by step by creating a website for my Fintech startup and deploying it using Claude and Render.",
  },
  {
    name: "sambadaoui",
    country: "Netherlands",
    rating: 5,
    gig: "AI coaching",
    quote:
      "Saad is amazingly knowledgeable in AI. He is also a very good communicator, which helps me to accelerate my objectives even more.",
  },
  {
    name: "georgex9",
    country: "Greece",
    rating: 5,
    gig: "Repeat client",
    quote:
      "Very good developer! has helped me in lot of projects, i will work with him again!",
  },
  {
    name: "violetquark",
    country: "United States",
    rating: 5,
    gig: "Second brain system",
    quote:
      "So glad to work with Saad, he went through everything step by step with me and explained how the system works.",
  },
  {
    name: "ilange405",
    country: "Israel",
    rating: 5,
    gig: "AI integrations",
    quote: "Exceptional delivery, great experiance. Thank you.",
  },
  {
    name: "lienerschnitzel",
    country: "United States",
    rating: 5,
    gig: "Claude coaching",
    quote: "Thank you for your patience and deep knowledge of Claude!",
  },
  {
    name: "juliocarrizales",
    country: "United States",
    rating: 5,
    gig: "Coding sessions",
    quote:
      "Working with Saad was great! Awesome to work and extremely knowledgeable!",
  },
  {
    name: "jonmatrix",
    country: "Poland",
    rating: 5,
    gig: "Coding sessions",
    quote: "Great teacher! Will definitely do more sessions together",
  },
];
