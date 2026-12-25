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
  // `summary` feeds llms.txt; `plain` is the Read more text (max 40 words).
  summary:
    "Turns breaking financial news into currency (FX) trades. It reads live news, has an AI language model (LLM) judge each item as a possible trade, and sends an order to the broker, Interactive Brokers, only after it clears a dedicated safety layer.",
  plain:
    "It reads live financial news and judges whether each story is worth a trade. The AI only suggests: every trade must pass a safety check before it reaches the broker. Built for a paying client, so details stay private.",
  engagement: "Delivered for a paying client. Details under NDA.",
  role: "AI Agent Developer & System Architect",
  outcome: "Trades currency on breaking news, behind a safety gate.",
  // The illustrated story (components/FxScenes.jsx draws the scenes in order).
  scenes: [
    { caption: "News breaks" },
    { caption: "AI reads it" },
    {
      caption: "Safety check",
      note: "Every trade must pass here first.",
      highlight: true,
    },
    { caption: "Trade placed" },
    { caption: "Reviewed" },
  ],
  // "For engineers": the diagram and the stack.
  flow: [
    { icon: "newspaper", type: "input", label: "News Agent", detail: "LSEG Eikon" },
    { icon: "brain", type: "ai", label: "LLM Judge", detail: "OpenAI API" },
    { icon: "shield-check", type: "ai", label: "Safety Layer", detail: "Gates every order", gate: true },
    { icon: "arrow-left-right", type: "output", label: "Execution", detail: "Interactive Brokers API" },
    { icon: "clipboard-check", type: "people", label: "Post-Trade Review", detail: "Every executed trade" },
  ],
  tags: ["Python", "OpenAI API", "Interactive Brokers API", "LSEG Eikon"],
};

// ---------------------------------------------------------------------------
// 01 / Flagship case study: Black Rock Electric (home section + own page).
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
  // Home page Read more: plain English, max 40 words. The full case study is
  // its own page (components/CaseStudyPage.jsx).
  plain:
    "The contractor’s crews used off-the-shelf software. I’m replacing it with one app for jobs, schedules and estimates. The same app watches a building’s sensors and tells the crew when something goes wrong.",
  // Visible head (visual-first): one line, max 3 chips.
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
    plain:
      "Nursing students practise for the US licensing exam with 2,000+ questions and an instant explanation of the answers. When more are needed, the AI writes new ones. I built the whole site.",
    // "For engineers" diagram. The paywall is server-side: only paying users
    // get questions.
    engineerFlow: [
      { icon: "code", type: "input", label: "Next.js", detail: "API routes" },
      { icon: "shield-check", type: "people", label: "Server-side paywall", detail: "Stripe subscription" },
      { icon: "library", type: "input", label: "Supabase", detail: "Postgres, Auth" },
      { icon: "sparkles", type: "ai", label: "Claude", detail: "New questions, live" },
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
    // TODO(owner): `plain`, `flow`, `engineerFlow`, `stack` ([{ name, detail? }]), live `url` +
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

// 04 / Building now: the owner's own products in progress, max 3 rows.
// Text approved 2026-12-25, max 60 words each. `art` names a drawing in
// BuildingArt.jsx. `url` ("Try it") only after the public site has been tested
// logged out on desktop and phone. EIDOPHOR Voice: never show backend or
// client data; any call animation shown must be labelled "Scripted demo".
// EIDOPHOR Films: never use the reference image of a real brand's ad.
export const buildingNow = [
  {
    name: "SiliconPrep",
    art: "quiz",
    status: "Live pilot",
    problem:
      "Students applying for chip design training face an entry test and an interview, with little to prepare with.",
    does: "Free practice that shows them their weak topics.",
    works: "A 20-minute test with every answer explained, plus interview questions.",
    next: "Reviewing every question, then sign-up and AI mock interviews.",
    url: "https://siliconprep.vercel.app/",
  },
  {
    name: "EIDOPHOR Voice",
    art: "call",
    status: "Prototype",
    problem: "Repair businesses lose jobs when nobody can pick up the phone.",
    does: "An AI receptionist answers, takes the job details and flags emergencies for the team.",
    works:
      "The call rules and website are built and pass automated tests. No real calls yet.",
    next: "Put it online and connect a phone number.",
  },
  {
    name: "EIDOPHOR Films",
    art: "film",
    status: "Pre-launch",
    problem:
      "Small beauty brands need ad films but can’t always afford a full shoot.",
    does: "Turns a brief into a short AI-made film for beauty and fragrance brands.",
    works:
      "Four sample films for made-up brands, and a website on a private test address.",
    next: "Its own domain and public launch.",
  },
];

// Engineering background (section 05): one picture and one `line` each.
// `image` is a real photo; `art` names a drawing in EngineeringArt.jsx.
// `description` is the fuller text for llms.txt.
export const projects = [
  {
    name: "AI-Powered IoT Hydroponics System",
    image: "hydroponics/prototype",
    alt: "Hydroponics prototype exhibited with lettuce, nutrient reservoirs, Raspberry Pi control hardware, and monitoring dashboards",
    line: "Sensors and AI keep a hydroponic farm watered and fed.",
    description:
      "A smart hydroponics farming system built around Raspberry Pi, real-time sensors, automated nutrient and water control, plant health monitoring, and cloud-connected dashboards.",
  },
  {
    name: "Fighter Jet CNN Classifier",
    art: "jet",
    line: "An AI that recognises fighter jets in photos.",
    description:
      "A neural network that classifies fighter jet images, with a Streamlit demo.",
    linkLabel: "View code",
    url: "https://github.com/Mr-Engnr/fighterjet-cnn-classifier",
  },
  {
    name: "Chicago Crime ETL Pipeline",
    art: "city",
    // Power BI is future work per the repo README, so it is not claimed. The
    // README states the dataset has "over 1.4 million crime records".
    line: "Turns 1.4M+ Chicago crime records into monthly trends.",
    description:
      "Cleans 1.4M+ Chicago crime records (2012–2017) into monthly trends in SQLite.",
    linkLabel: "View code",
    url: "https://github.com/Mr-Engnr/chicago-crime-etl",
  },
  {
    name: "End-to-End AWS Data Solution",
    art: "cloud",
    // Stack owner-confirmed (2026-12-10): EC2, S3, Lambda, RDS, Power BI.
    line: "Brings data from several sources into one report.",
    description: "A multi-source data pipeline on AWS, reported in Power BI.",
    linkLabel: "View documentation",
    url: "https://drive.google.com/file/d/18jDXEx8sc_0sFcKDsXNtfu2gJ7KEzcjt/view?usp=drive_link",
  },
  {
    name: "Game Bidding Platform",
    art: "gavel",
    line: "A website where people bid on games.",
    description: "A bidding platform for games, built with React and SQL Server.",
    linkLabel: "View code",
    url: "https://github.com/Mr-Engnr/game-bidding-platform",
  },
  {
    name: "Enterprise Network Architecture",
    art: "network",
    line: "A network design that connects a company’s departments.",
    description: "A network design that connects a company’s departments.",
    linkLabel: "View documentation",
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

// Client reviews from the owner's public Fiverr profile, all five stars. Text is
// word for word, spelling included; longer ones are cut only at whole
// sentences. Never edit a quote: leave it out instead. Reviews left by the
// owner's own account are excluded.
export const reviewSummary = {
  // Owner decision: rating only, no review count. index.html (image alt) and
  // og-image.png repeat it: update all three together.
  average: "5.0",
  platform: "Fiverr",
};
// The hero shows one at a time: typo-free, build work first.
export const heroReviews = [
  {
    name: "violetquark",
    quote:
      "I hired Saad to set up an automated job search workflow, and it’s the best investment I’ve made in my search.",
  },
  {
    name: "annatambini",
    quote:
      "He helped me build a web application using Claude AI with ChatGPT API integration, and his technical knowledge was evident in every step of the project.",
  },
  {
    name: "buddha3324",
    quote: "I own two businesses. I use Saad exclusively now. He is worth it.",
  },
  {
    name: "sambadaoui",
    quote:
      "I can highly recommend working with Saad. He is truly a professional.",
  },
  {
    name: "andy90192",
    quote: "Thank you for the session; it was incredibly helpful.",
  },
  {
    name: "lienerschnitzel",
    quote: "Thank you for your patience and deep knowledge of Claude!",
  },
];
// The three client cards: each inner list is one card's reviews, in turn. The
// first of each is build work. `gig` is optional; never guess it.
export const reviewCards = [
  [
    {
      name: "annatambini",
      country: "United States",
      gig: "AI web application",
      quote:
        "Saad exceeded my expectations from start to finish. His expertise in AI and web development is outstanding.",
    },
    {
      name: "conakry224",
      country: "United States",
      gig: "Repeat client",
      quote:
        "He knows what he is doing, and he is always available to you at anytime.",
    },
    {
      name: "violetquark",
      country: "United States",
      gig: "Second brain system",
      quote:
        "So glad to work with Saad, he went through everything step by step with me and explained how the system works.",
    },
  ],
  [
    {
      name: "violetquark",
      country: "United States",
      gig: "Job search automation",
      quote:
        "I hired Saad to set up an automated job search workflow, and it’s the best investment I’ve made in my search.",
    },
    {
      name: "sambadaoui",
      country: "Netherlands",
      gig: "AI coaching",
      quote:
        "Saad is amazingly knowledgeable in AI. He is also a very good communicator, which helps me to accelerate my objectives even more.",
    },
    {
      name: "buddha3324",
      country: "United States",
      gig: "Repeat client",
      quote:
        "I have been working with Saad for a while now. I would highly recommend his services.",
    },
  ],
  [
    {
      name: "conakry224",
      country: "United States",
      gig: "Fintech startup website",
      quote:
        "Saad was very helpful in walking me through step by step by creating a website for my Fintech startup and deploying it using Claude and Render.",
    },
    {
      name: "annatambini",
      country: "United States",
      gig: "AI web application",
      quote:
        "He genuinely cared about building the right solution, not just finishing the project.",
    },
    {
      name: "ammarmx",
      country: "United Arab Emirates",
      quote:
        "Had a great practical and hands-on session with Saad, would highly recommend!",
    },
  ],
];
