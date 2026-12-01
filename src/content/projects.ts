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
  | { kind: "ai"; heading: string; then: Text; now: Text };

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
    outcome: "Warehouse tools that cut floor downtime by 70%.",
    status: "case-study",
    tier: "featured",
    summary:
      "Redesigned the tools people use every day to run warehouses that rely on GreyOrange's autonomous fulfillment robots.",
    spec: [
      { label: "Role", value: "UX Designer" },
      { label: "Timeline", value: "Jun to Sep 2025" },
      { label: "Context", value: "Enterprise deployments, including DHL and Maersk" },
    ],
    decisions: [
      { title: todo("The decision behind the 70% drop in downtime"), detail: todo("What you changed, and what you chose not to do.") },
      { title: todo("The decision behind fewer supervisor calls"), detail: todo("What operators could now resolve on their own, and how.") },
      { title: todo("A trade-off you made"), detail: todo("What you gave up, and why it was worth it.") },
    ],
    log: [
      {
        kind: "text",
        heading: "The bet",
        body: todo("Who uses these tools, what was going wrong on the floor, and what you set out to change."),
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body: todo("Research you did that others wouldn't have: floor visits, shadowing, interviews, data."),
      },
      {
        kind: "paths",
        heading: "Paths not taken",
        tried: todo("An approach you explored and dropped"),
        chose: todo("What you shipped instead"),
        note: todo("One short line on why the first idea lost"),
      },
      {
        kind: "metrics",
        heading: "What changed",
        metrics: [
          { value: "70%", label: "less floor downtime" },
          { value: "80%+", label: "fewer supervisor calls" },
          { value: "30%", label: "better SLA performance" },
        ],
      },
      {
        kind: "ai",
        heading: "What I'd do with AI now",
        then: todo("How a key part of this work was done in 2025."),
        now: todo("How you'd do it today with AI, and what it would change."),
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
