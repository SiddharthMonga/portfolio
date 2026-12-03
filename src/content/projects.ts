// All portfolio content lives here. Edit text in this file; pages update automatically.
// Anything wrapped in todo("...") renders as a visible "to fill" note on the site,
// so missing content is never silently shown as if it were real.

export type Status = "live" | "building" | "case-study" | "soon";

export type Fill = { todo: string };
export const todo = (note: string): Fill => ({ todo: note });
export type Text = string | Fill;

export type Decision = { title: Text; detail: Text };

export type LogEntry =
  | { kind: "text"; heading: string; body: Text }
  | {
      kind: "paths";
      heading: string;
      tried: Text;
      chose: Text;
      note: Text; // the one handwritten margin note
    }
  | { kind: "metrics"; heading: string; metrics: { value: string; label: string }[]; body?: Text }
  | { kind: "ai"; heading: string; then: Text; now: Text }
  | { kind: "list"; heading: string; items: Text[] }
  | {
      kind: "workflow";
      heading: string;
      who: string; // the user role this workflow serves
      problem: Text[];
      changes: Text[];
      metrics: { value: string; label: string }[];
      screens?: string[]; // titles of the project screens shown inside this workflow
      metricsNote?: string; // how the numbers were measured or projected
      before?: { step: string; detail: string }[]; // the old experience, step by step
      after?: { step: string; detail: string }[]; // the redesigned experience
    };

export type Project = {
  slug: string;
  name: string;
  year: string;
  outcome: string; // one line for the work index
  status: Status;
  tier: "featured" | "more";
  summary: string; // one sentence under the title on the case study
  spec: { label: string; value: Text }[];
  liveUrl?: string;
  // One image per project, used on the homepage preview AND the case study hero,
  // so people recognize it instead of having to recall it. Put files in /public/work/.
  image?: string;
  imageFit?: "cover" | "contain"; // contain for composites that must show whole
  decisions: Decision[];
  // Key screens shown near the top of the case study. Images go in /public/work/.
  screens?: { title: string; context: string; caption: string; image?: string }[];
  log: LogEntry[];
};

export const projects: Project[] = [
  {
    slug: "co-designer",
    name: "Co-Designer",
    year: "2026",
    outcome: "An AI design partner built on the Claude API and Figma.",
    status: "building",
    tier: "featured",
    summary: "A design partner that works inside Figma, built on the Claude API and Figma MCP.",
    spec: [
      { label: "Role", value: "Designer and builder" },
      { label: "Stack", value: "Claude API, Figma MCP" },
      { label: "Status", value: "Publishing this week" },
    ],
    decisions: [
      { title: todo("Key decision 1"), detail: todo("What you chose and why") },
    ],
    log: [
      { kind: "text", heading: "The bet", body: todo("What Co-Designer is trying to change, in one or two sentences.") },
    ],
  },
  {
    slug: "care-labs",
    name: "Care Labs",
    year: "2024",
    outcome: "Health insurance literacy research, published at AMIA 2024.",
    status: "case-study",
    tier: "featured",
    summary:
      "A health insurance literacy platform co-designed with international students at UMBC. Researched, built, and published at AMIA 2024.",
    spec: [
      { label: "Role", value: "Lead UX Researcher" },
      { label: "Timeline", value: "Jan to Oct 2024" },
      { label: "Outcome", value: "Published at AMIA 2024" },
    ],
    decisions: [
      { title: "Co-designed with the students it serves", detail: todo("Why co-design, and how sessions ran.") },
      { title: todo("A key design decision"), detail: todo("What you chose, and what the research showed.") },
      { title: "From research to a published paper", detail: todo("What the AMIA paper contributed.") },
    ],
    log: [
      {
        kind: "text",
        heading: "The bet",
        body: todo("Why international students struggle with US health insurance, and what Compass set out to fix."),
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body: todo("Methods and scale: number of participants, interviews, surveys, co-design sessions."),
      },
      {
        kind: "paths",
        heading: "Paths not taken",
        tried: todo("An idea the research ruled out"),
        chose: todo("What the platform became instead"),
        note: todo("One short line on what the students taught you"),
      },
      {
        kind: "metrics",
        heading: "What changed",
        metrics: [{ value: "AMIA 2024", label: "published, as lead researcher" }],
        body: todo("Findings or outcomes beyond the publication."),
      },
      {
        kind: "ai",
        heading: "What I'd do with AI now",
        then: todo("How synthesis and analysis were done in 2024."),
        now: todo("How you'd run it today with AI."),
      },
    ],
  },
  {
    slug: "clara",
    name: "Clara",
    year: "2024",
    outcome: "Mental wellness check-ins, designed and built end to end.",
    status: "building",
    tier: "featured",
    summary: "A mental wellness app, designed solo from research through a working prototype.",
    spec: [
      { label: "Role", value: "Solo designer and builder" },
      { label: "Platform", value: "Mobile app" },
      { label: "Status", value: "Live prototype coming soon" },
    ],
    decisions: [],
    log: [
      { kind: "text", heading: "The bet", body: todo("What Clara is trying to change for people.") },
    ],
  },
  {
    slug: "greyorange",
    name: "GreyOrange",
    year: "2025",
    outcome: "Warehouse tool redesigns projected to cut floor downtime per robot fault by 70%.",
    image: "/work/greyorange.png",
    imageFit: "contain",
    status: "case-study",
    tier: "featured",
    summary:
      "Redesigned three workflows in the warehouse management system behind GreyOrange's autonomous robots, grounded in field research at a live DHL fulfilment site.",
    spec: [
      { label: "Role", value: "Sole UX designer, with PMs, engineers, and operators" },
      { label: "Timeline", value: "Jun to Sep 2025, contract" },
      { label: "Research", value: "Multiple site visits: six pick and put loops, plus packing and shipping teams, on a live DHL floor" },
      { label: "Scope", value: "3 workflows, 3 user roles, 700+ robots on one floor" },
      { label: "Outcome", value: "Redesigns tested on site, handed off, and adopted by the team" },
      { label: "Skills", value: "Field research, enterprise UX, accessibility, data visualization, prototyping" },
    ],
    decisions: [
      {
        title: "Pause one zone, not the whole floor",
        detail:
          "A single faulty bot used to stop every robot on the floor. Zone-based fault isolation pauses only the affected zone, keeping technicians safe while the rest of the floor keeps moving. In on-site testing, it was projected to cut floor downtime per fault by 70%.",
      },
      {
        title: "Tell operators what's coming, and why it's late",
        detail:
          "A live arrival countdown, a mini-queue with item counts, and inline delay reasons. In testing, operators were projected to make 80% fewer calls asking about delays.",
      },
      {
        title: "Surface shipment risk before it reaches the line",
        detail:
          "A priority-ranked tote queue with SLA-risk flags and upstream delay alerts, projected in testing to cut status calls by 90%.",
      },
    ],
    screens: [
      {
        title: "Pick Station Dashboard",
        image: "/work/go-pick-station.png",
        context: "Operators",
        caption:
          "Bot arrival countdown, incoming queue, picking guidance, and shift stats. Everything an operator needs before the rack arrives.",
      },
      {
        title: "Delay State",
        image: "/work/go-delay-state.png",
        context: "Operators",
        caption: "An amber delay banner replaces the countdown, with the source bot, zone, and estimated wait. No supervisor call needed.",
      },
      {
        title: "RMS Map, Full Floor View",
        image: "/work/go-rms-map.png",
        context: "Technicians",
        caption: "700+ bots on a single floor. Zone 28 highlighted in red, with the faulty bot visible at full-floor zoom.",
      },
      {
        title: "Bot Detail Panel, Error State",
        image: "/work/go-bot-detail.png",
        context: "Technicians",
        caption:
          "A plain-English error card with suggested actions, downstream task impact, and direct controls, so technicians know exactly what to do next.",
      },
      {
        title: "Fulfillment Dashboard",
        image: "/work/go-fulfillment.png",
        context: "Fulfilment staff",
        caption: "Priority-ranked tote queue, SLA risk indicators, upstream fault feed, and shipment cutoff timers.",
      },
      {
        title: "Tote At Risk State",
        image: "/work/go-tote-at-risk.png",
        context: "Fulfilment staff",
        caption:
          "An SLA breach banner with delay context per tote and the upstream fault feed, so staff see what's at risk before the shipment misses its window.",
      },
    ],
    log: [
      {
        kind: "text",
        heading: "The bet",
        body:
          "GreyOrange builds autonomous robots for warehouse fulfilment. The system runs 20 hours a day, shutting down only between midnight and 4am, with 700+ robots on a single floor: RMS bots in small and large rack sizes that bring items to pickers, and RTP bots that sort and transport. At that scale, poor UX isn't a design problem. It's a throughput problem. Three roles were underserved by the same system: robot technicians, pick station operators, and fulfilment staff.",
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body:
          "I was the only UX designer, working alongside PMs, engineers, and the operators themselves. Across multiple visits to the DHL site, working around live operations, I shadowed six pick and put loops, each run by five pickers and five put operators, plus the packing and shipping teams, often with 20 to 30 people working at once. I followed the loops closely through real shifts and watched for patterns, workarounds, and the moments people stalled, then interviewed them one on one and in group sessions. From there it was a loop: put the redesigns in front of the people on the floor, take their feedback, revise, and go again until the final version held up in the real environment.",
      },
      {
        kind: "workflow",
        heading: "Finding one broken bot among 700+",
        screens: ["RMS Map, Full Floor View", "Bot Detail Panel, Error State"],
        who: "Robot technicians",
        problem: [
          "One faulty bot paused the entire floor, because faults couldn't be isolated by zone.",
          "Broken bots were invisible among 700+ identical squares on the map.",
          "Errors were raw strings like \"Main_Error: Large Angular Deviation\", with no context or guidance.",
          "Travel paths weren't visible, so obstructions couldn't be diagnosed from the map.",
          "No view of which orders a fault affected, so technicians couldn't triage by business impact.",
        ],
        changes: [
          "Zone-based fault isolation: a fault pauses only its zone, while the other 34 keep running.",
          "A red outline and pulsing badge that make the faulty bot visible at full-floor zoom.",
          "Plain-English errors with the likely cause and fix, like \"Wheel slip at [39,1], check floor surface\", so technicians can decide on the spot: pause the zone, or call the bot back to them.",
          "A toggle comparing intended and actual travel paths, to diagnose deviations and obstructions.",
          "An impact panel (\"Blocking 4 tasks, delaying 2 orders\") so technicians triage by business impact, not just fault type.",
        ],
        before: [
          { step: "Bot fault", detail: "Alert fires" },
          { step: "Pause floor", detail: "All 700+ bots stop" },
          { step: "Find the bot", detail: "Scan a tiny grid" },
          { step: "Read error", detail: "No guidance" },
          { step: "Resume floor", detail: "Major downtime" },
        ],
        after: [
          { step: "Bot fault", detail: "Zone auto-isolated" },
          { step: "Spot the bot", detail: "Red outline, instant ID" },
          { step: "Go to zone", detail: "Others keep running" },
          { step: "Read plain error", detail: "\"Wheel slip at [39,1]\"" },
          { step: "Fix and resume", detail: "Minimal downtime" },
        ],
        metrics: [
          { value: "70%", label: "less floor downtime per fault" },
          { value: "58%", label: "faster to locate a faulty bot" },
          { value: "45%", label: "faster to resolve a fault" },
          { value: "3×", label: "faster triage of multiple faults" },
        ],
        metricsNote: "Projected from testing the prototypes with technicians on site.",
      },
      {
        kind: "workflow",
        heading: "The operator had no idea what was coming",
        screens: ["Pick Station Dashboard", "Delay State"],
        who: "Pick station operators",
        problem: [
          "No bot arrival time, so operators stood idle or rushed, unable to pace their work.",
          "No item count for incoming bots, so they couldn't prepare.",
          "When one bot blocked another's path, operators just waited, with no explanation.",
          "Alerts didn't work for everyone: some operators were hard of hearing, others missed visual alerts while looking away during picks, and the floor is loud.",
          "Every number had equal weight, with poor contrast on warehouse monitors and no clear reading order.",
        ],
        changes: [
          "A persistent countdown (\"Next bot in 27s\") with a mini-queue of upcoming bots.",
          "An item-count badge on every queued bot, so operators can pace and prepare.",
          "Inline delay reasons with the source and an estimate (\"Bot 13443 blocking path in Zone 28, est. 45s\"), so no supervisor call is needed.",
          "Alerts on more than one channel: a stronger visual layer, plus audio cues for arrivals, delays, and completions, configurable per operator.",
          "A clear type hierarchy (extra large for critical numbers, medium for context, small for metadata), high contrast and tested against monitor glare.",
        ],
        before: [
          { step: "Wait for bot", detail: "No ETA visible" },
          { step: "Bot arrives", detail: "Items buried in UI" },
          { step: "Delay occurs", detail: "No explanation" },
          { step: "Call supervisor", detail: "Find out why" },
        ],
        after: [
          { step: "Visible countdown", detail: "\"Next bot: 27s\"" },
          { step: "Items visible", detail: "Clear item count" },
          { step: "Delay flagged", detail: "\"Bot 13443, Zone 28\"" },
          { step: "No call needed", detail: "Self-service info" },
        ],
        metrics: [
          { value: "35%", label: "less operator idle time" },
          { value: "80%", label: "fewer calls asking about delays" },
          { value: "22%", label: "more accurate task preparation" },
        ],
        metricsNote: "Projected from testing the prototypes with operators on site.",
      },
      {
        kind: "workflow",
        heading: "The last checkpoint had the least information",
        screens: ["Fulfillment Dashboard", "Tote At Risk State"],
        who: "Fulfilment staff",
        problem: [
          "All totes looked equal, with no way to tell which orders were SLA-critical.",
          "Staff learned about upstream delays last, after the delay had already hit them.",
          "No view of which totes were at risk of missing the truck. Once the truck left, the order was gone.",
          "No explanation when a tote arrived late or incomplete.",
        ],
        changes: [
          "A tote queue ranked by urgency, with SLA-at-risk orders flagged in red.",
          "Upstream delays shown before they reach the line.",
          "Shipment cutoff timers, so staff see what will miss the truck while there's still time.",
          "A reason and estimated arrival for every delayed tote, so nobody has to call for status.",
        ],
        before: [
          { step: "Tote expected", detail: "No ETA, no priority" },
          { step: "Tote missing", detail: "No reason shown" },
          { step: "Call supervisor", detail: "Ask questions" },
          { step: "Wait", detail: "Idle time" },
          { step: "Shipment leaves", detail: "Order likely missed" },
        ],
        after: [
          { step: "See full queue", detail: "Ranked by urgency" },
          { step: "Priority clear", detail: "SLA risk visible" },
          { step: "Risk flagged", detail: "\"Bot rerouting, +3m\"" },
          { step: "No calls", detail: "Self-service info" },
          { step: "Shipment met", detail: "On the truck" },
        ],
        metrics: [
          { value: "90%", label: "fewer status calls" },
          { value: "40%", label: "less idle time" },
          { value: "30%", label: "better SLA performance" },
        ],
        metricsNote: "Projected from testing the prototypes with fulfilment staff on site.",
      },
      {
        kind: "text",
        heading: "What happened next",
        body:
          "I handed the redesigns off to the PMs and engineers, and the team adopted them. My contract ended in September 2025, so I wasn't there to measure results after launch, which is why the numbers above are projections from on-site testing.",
      },
      {
        kind: "list",
        heading: "What this project taught me",
        items: [
          "Going on site changed everything. The real problems were never in the brief. They were in the gaps between what people said they needed and what I saw them actually doing.",
          "Designing for a live warehouse with no room for error taught me that good design isn't just about the interface. It's about understanding the consequences of getting it wrong for the people who depend on it every shift.",
          "The biggest lesson: enterprise users are experts. They don't need things simplified. They need things made clear.",
        ],
      },
      {
        kind: "ai",
        heading: "What I'd do with AI now",
        then:
          "Every round meant synthesizing shadowing notes and interviews by hand, then reworking prototypes before the next visit. Patterns surfaced days after I'd seen them on the floor.",
        now:
          "I'd synthesize notes with AI the same day, so patterns surface between visits instead of after them. I'd test working prototypes fed with simulated data from 700 bots, so technicians react to real faults and delays, not static screens. And I'd draft plain-English versions of every raw error string with AI, then validate them with technicians. The calls on what to observe and what to change would stay mine.",
      },
    ],
  },
  {
    slug: "bank-of-america",
    name: "Bank of America concept",
    year: "",
    outcome: "An unaffiliated concept redesign of a major banking site.",
    status: "soon",
    tier: "more",
    summary: "An unaffiliated concept redesign using fake data.",
    spec: [],
    decisions: [],
    log: [],
  },
  {
    slug: "webplus",
    name: "WebPlus",
    year: "",
    outcome: "A browser extension that makes reading easier for dyslexic users.",
    status: "case-study",
    tier: "more",
    summary: "An accessibility browser extension designed for dyslexic users, at UMBC.",
    spec: [],
    decisions: [],
    log: [],
  },
  {
    slug: "craigslist",
    name: "Craigslist",
    year: "",
    outcome: "A modern interface for the 1995 classifieds site.",
    status: "case-study",
    tier: "more",
    summary: "A redesign that gives the 1995 classifieds site a modern interface.",
    spec: [],
    decisions: [],
    log: [],
  },
];

export const featured = projects.filter((p) => p.tier === "featured");
export const moreWork = projects.filter((p) => p.tier === "more");
// Only projects with a written case study get their own page for now.
export const withPages = projects.filter((p) => p.tier === "featured");

export const site = {
  name: "Siddharth Monga",
  email: "siddharthmonga4@gmail.com",
  role: "UX researcher who designs and ships",
  headline: "I research, design, and ship products people actually use.",
  // Wrap up to three key phrases in **double asterisks** to emphasize them.
  lede:
    "**UX researcher and designer** at heart. Research finds the problem worth solving, design shapes the answer, and **AI** helps me ship the product in days.",
  current: "Currently a user researcher at Apple",
};
