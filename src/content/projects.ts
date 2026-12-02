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
      metricsNote?: string; // how the numbers were measured or projected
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
  decisions: Decision[];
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
    status: "case-study",
    tier: "featured",
    summary:
      "Redesigned three workflows in the warehouse management system behind GreyOrange's autonomous robots, grounded in field research at a live DHL fulfilment site.",
    spec: [
      { label: "Role", value: "UX Designer" },
      { label: "Timeline", value: "Jun to Sep 2025" },
      { label: "Research", value: "On site at a live DHL fulfilment center" },
      { label: "Scope", value: "3 workflows, 3 user roles, 700+ robots on one floor" },
      { label: "Outcome", value: "Proposed redesigns, tested with users on site" },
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
    log: [
      {
        kind: "text",
        heading: "The bet",
        body:
          "The floor runs 20 hours a day with more than 700 robots: RMS bots that bring racks to pickers, and RTP bots that sort and transport. Every confusing screen costs throughput. Bad UX here isn't an annoyance, it's lost orders. Three roles were underserved: robot technicians, pick station operators, and fulfilment staff.",
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body:
          "I worked on site at DHL, shadowing technicians, operators, and fulfilment staff through real shifts. I watched for patterns, workarounds, and the moments people stalled, then interviewed them one on one and in group sessions. From there it was a loop: put the redesigns in front of the people on the floor, take their feedback, revise, and go again until the final version held up in the real environment.",
      },
      {
        kind: "workflow",
        heading: "Finding the one broken robot among 700",
        who: "Robot technicians",
        problem: [
          "One faulty bot paused the entire floor, because faults couldn't be isolated by zone.",
          "Broken bots were invisible among 700+ identical grid squares.",
          "Errors were raw technical strings with no guidance, and travel paths couldn't be checked.",
          "Nobody could see the downstream business impact of a fault.",
        ],
        changes: [
          "Zone-based fault isolation, so only the affected zone pauses.",
          "A red outline and pulsing badge that make the faulty bot findable at a glance.",
          "Plain-English errors with the likely cause and fix, so technicians can decide on the spot: pause the zone, or call the bot back to them.",
          "A toggle comparing the intended and actual travel path.",
          "An impact panel showing tasks blocked and orders delayed.",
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
        heading: "Telling operators what's coming",
        who: "Pick station operators",
        problem: [
          "No warning of incoming bots or how many items they carried.",
          "No reason given when a bot was delayed.",
          "Alerts didn't work for everyone: some operators were hard of hearing, others missed visual alerts while looking away during picks, and the floor is loud.",
          "Weak visual hierarchy and poor contrast on the station monitors.",
        ],
        changes: [
          "A persistent arrival countdown with a mini-queue of upcoming bots.",
          "Item-count badges on every queued bot.",
          "Inline delay reasons naming the source bot and zone.",
          "Alerts on more than one channel: a stronger visual layer, plus configurable audio cues for arrivals, delays, and completions.",
          "Large type for critical numbers, smaller for context, tested against monitor glare.",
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
        heading: "Seeing shipment risk before it arrives",
        who: "Fulfilment staff",
        problem: [
          "No way to prioritize totes at the end of the line.",
          "No visibility into upstream problems or shipment risk.",
          "No context when a tote arrived late or incomplete.",
        ],
        changes: [
          "A priority-ranked tote queue with SLA-at-risk flags.",
          "Upstream delays shown before they reach the line.",
          "A reason and estimated arrival for every delayed tote.",
        ],
        metrics: [
          { value: "90%", label: "fewer status calls" },
          { value: "40%", label: "less idle time" },
          { value: "30%", label: "better SLA performance" },
        ],
        metricsNote: "Projected from testing the prototypes with fulfilment staff on site.",
      },
      {
        kind: "list",
        heading: "What I learned",
        items: [
          "Going on site surfaced problems the brief never mentioned. They lived in the gap between what people said they needed and what they actually did.",
          "In a live environment with no room for error, every design choice lands on the people who depend on the system each shift.",
          "Enterprise users are experts. They need clarity, not simplification.",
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
