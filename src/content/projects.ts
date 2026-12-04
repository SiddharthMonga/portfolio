import type { Screen } from "@/lib/screens";

// All portfolio content lives here. Edit text in this file; pages update automatically.
// Anything wrapped in todo("...") renders as a visible "to fill" note on the site,
// so missing content is never silently shown as if it were real.

export type Status = "live" | "building" | "case-study" | "soon";

export type Fill = { todo: string };
export const todo = (note: string): Fill => ({ todo: note });
export type Text = string | Fill;

// A visual inside a build log entry. Without an image it shows as a labeled placeholder.
export type Figure = {
  title: string;
  caption: string;
  image?: string;
  label?: string;
  width?: number;
  height?: number;
};

export type Decision = { title: Text; detail: Text };

export type LogEntry =
  | {
      kind: "text";
      heading: string;
      body: Text;
      figures?: Figure[];
    }
  | {
      kind: "paths";
      heading: string;
      tried: Text;
      chose: Text;
      note: Text; // the one handwritten margin note
    }
  | {
      kind: "metrics";
      heading: string;
      metrics: { value: string; label: string }[];
      body?: Text;
    }
  | { kind: "ai"; heading: string; then: Text; now: Text }
  | { kind: "list"; heading: string; items: Text[]; figures?: Figure[] }
  | {
      kind: "pairs";
      heading: string;
      left: string;
      right: string;
      rows: { a: Text; b: Text }[];
    }
  | {
      kind: "ia";
      heading: string;
      intro: string;
      entry: { step: string; detail: string }[]; // the path into the app
      branches: { name: string; items: string[] }[]; // what Home opens into
    }
  | {
      kind: "synthesis";
      heading: string;
      intro: string;
      empathy: { name: string; notes: string[] }[];
      affinity: { name: string; notes: string[] }[];
    }
  | {
      kind: "visual";
      heading: string;
      intro: string;
      colors: { name: string; hex: string; role: string }[];
      fonts: { name: string; role: string; sample: string; family: string }[];
    }
  | {
      kind: "workflow";
      heading: string;
      who: string; // the user role this workflow serves
      pairs: { problem: Text; design: Text }[]; // each problem paired with the design that answers it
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
  screens?: Screen[];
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
    summary:
      "A design partner that works inside Figma, built on the Claude API and Figma MCP.",
    spec: [
      { label: "Role", value: "Designer and builder" },
      { label: "Stack", value: "Claude API, Figma MCP" },
      { label: "Status", value: "Publishing this week" },
    ],
    decisions: [
      { title: todo("Key decision 1"), detail: todo("What you chose and why") },
    ],
    log: [
      {
        kind: "text",
        heading: "The bet",
        body: todo(
          "What Co-Designer is trying to change, in one or two sentences.",
        ),
      },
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
      {
        title: "Co-designed with the students it serves",
        detail: todo("Why co-design, and how sessions ran."),
      },
      {
        title: todo("A key design decision"),
        detail: todo("What you chose, and what the research showed."),
      },
      {
        title: "From research to a published paper",
        detail: todo("What the AMIA paper contributed."),
      },
    ],
    log: [
      {
        kind: "text",
        heading: "The bet",
        body: todo(
          "Why international students struggle with US health insurance, and what Compass set out to fix.",
        ),
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body: todo(
          "Methods and scale: number of participants, interviews, surveys, co-design sessions.",
        ),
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
        metrics: [
          { value: "AMIA 2024", label: "published, as lead researcher" },
        ],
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
    year: "2025",
    outcome:
      "A mental wellness app designed to feel safe to open on a bad day.",
    status: "building",
    tier: "featured",
    summary:
      "A self-initiated mental wellness app, designed from research through usability testing to feel safe to open on a bad day.",
    spec: [
      { label: "Role", value: "Product designer, self-initiated and solo" },
      { label: "Timeline", value: "Sep 2024 to Jan 2025" },
      {
        label: "Research",
        value:
          "Interviews and surveys with 8 people, plus Calm, Headspace, and Moodfit",
      },
      {
        label: "Testing",
        value: "Usability tests with 5 of the 8 participants",
      },
      { label: "Platform", value: "Mobile app" },
      { label: "Status", value: "Live product in progress" },
    ],
    decisions: [
      {
        title: "Ask how people feel, in plain words",
        detail:
          'Emotion-first language, like "How are you feeling?", instead of clinical terms. Wellness apps lose people when they feel like a doctor\'s form.',
      },
      {
        title: "Make the assessment feel finite",
        detail:
          'A visible "2 of 5" counter turns an open-ended questionnaire into something people can see the end of.',
      },
      {
        title: "Let answers shape the home",
        detail:
          "Onboarding is a five-question conversation, not a form, and what people say decides what their home screen shows.",
      },
    ],
    screens: [
      {
        title: "Mood check-in",
        label: "Final design",
        context: "Daily use",
        caption:
          "A swipeable dial instead of a dropdown. Logging a mood takes one gesture.",
      },
      {
        title: "Home screen",
        label: "Final design",
        context: "Daily use",
        caption: "A personalized day, shaped by mood, goals, and pace.",
      },
      {
        title: "Calming playlist",
        label: "Final design",
        context: "Daily use",
        caption:
          "Curated audio for the moments between therapy and daily life.",
      },
      {
        title: "Online therapy",
        label: "Final design",
        context: "Getting help",
        caption: "Book, reschedule, and join sessions without leaving the app.",
      },
    ],
    log: [
      {
        kind: "text",
        heading: "The bet",
        body: "1 in 5 people struggle with mental health, yet most wellness apps feel more clinical than calming. Long waitlists, high costs, and cold, overwhelming apps make seeking help harder, so people avoid support because the experience feels worse than the problem. The goal: an app that feels safe to open on a bad day.",
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body: "I interviewed and surveyed 8 people about how they manage their mental health, and stress-tested the apps they already use. Calm has a rich meditation library but costs a lot and barely personalizes. Headspace onboards well, but its interface can overwhelm, and it has no path to therapy. Moodfit tracks moods in detail but feels clinical. I sorted what people told me into an empathy map and an affinity diagram, grouping their wants, challenges, and focus areas, and four patterns came out of it. Later, 5 of the 8 came back to test the designs; the others weren't available.",
      },
      {
        kind: "synthesis",
        heading: "How I made sense of it",
        intro:
          "I put every note from the interviews and surveys on an empathy map, then regrouped the same notes in an affinity diagram. These are the real notes, word for word, with only typos fixed.",
        empathy: [
          {
            name: "Says",
            notes: [
              "People 26 and above meditate daily.",
              "The user said they would like to think clearly when stressed.",
              "Users are slightly interested in journaling.",
            ],
          },
          {
            name: "Thinks",
            notes: [
              "Mindspace and Calm are the main competitors.",
              "People above 25 believe in self-betterment.",
              "Using an app keeps their mind busy and organized.",
              "Help with keeping track of your symptoms.",
              "Consulting a therapist or psychiatrist is more effective for mental health.",
            ],
          },
          {
            name: "Does",
            notes: [
              "Working professionals face more mental health issues.",
              "The user practices mindfulness occasionally.",
              "People engage themselves in activities like talking to a friend, then listening to music and yoga.",
              "Offer therapy from a psychologist, 24/7.",
            ],
          },
          {
            name: "Feels",
            notes: [
              "Overthinking most of the time.",
              "The user felt relaxed after meditating.",
              "People like listening to music, then mindfulness activities, breathing exercises, and guided meditation in the app.",
              "People want personalized reminders in the app.",
              "Using an app for mental health has a positive effect.",
              "People want to hear motivational stories.",
              "Motivational quotes from the app brought positive emotions.",
              "People aged 18 to 24 feel more mental health issues.",
            ],
          },
          {
            name: "Pain",
            notes: [
              "Limited free features made the user lose interest.",
              "Less sleep.",
              "People judge you when you see a therapist.",
              "Treatments are vague.",
              "Doubting the treatment.",
              "Mental health doctors take their time before saying what's wrong.",
            ],
          },
          {
            name: "Goals",
            notes: [
              "The user used the app when they wanted to sleep peacefully.",
              "Cultivate positive thinking, break bad habits.",
              "A pocket-friendly app to monitor anxiety daily.",
            ],
          },
        ],
        affinity: [
          {
            name: "Features",
            notes: [
              "People like listening to music, then mindfulness activities, breathing exercises, and guided meditation in the app.",
              "People want personalized reminders in the app.",
              "People want to hear motivational stories.",
              "Motivational quotes from the app brought positive emotions.",
              "Offer therapy from a psychologist, 24/7.",
            ],
          },
          {
            name: "Wants",
            notes: [
              "Using an app keeps their mind busy and organized.",
              "Using an app for mental health has a positive effect.",
              "The user said they would like to think clearly when stressed.",
              "People engage themselves in activities like talking to a friend, then listening to music and yoga.",
              "Limited free features made the user lose interest.",
              "Cultivate positive thinking, break bad habits.",
              "A pocket-friendly app to monitor anxiety daily.",
            ],
          },
          {
            name: "Challenges",
            notes: [
              "Less sleep.",
              "Overthinking most of the time.",
              "Doubting the treatment.",
              "Users are slightly interested in journaling.",
              "The user practices mindfulness occasionally.",
              "People judge you when you see a therapist.",
              "Working professionals face more mental health issues.",
              "Treatments are vague.",
              "Mental health doctors take their time before saying what's wrong.",
              "People aged 18 to 24 feel more mental health issues.",
              "Mindspace and Calm are the main competitors.",
            ],
          },
          {
            name: "Focus",
            notes: [
              "People 26 and above meditate daily.",
              "People above 25 believe in self-betterment.",
              "The user felt relaxed after meditating.",
              "Consulting a therapist or psychiatrist is more effective for mental health.",
              "Help with keeping track of your symptoms.",
            ],
          },
        ],
      },
      {
        kind: "list",
        heading: "What the research said",
        items: [
          "Simplicity wins. People don't leave wellness apps for lack of features. They leave because the apps feel like work.",
          "One size fits nobody. Generic content kills engagement. People wanted the app to respond to how they actually felt.",
          "Lower the barrier. Cost, scheduling, and stigma keep people from professional help.",
          "Tracking moods helps people see patterns, but the habit is hard to keep.",
        ],
      },
      {
        kind: "list",
        heading: "Who I designed for",
        items: [
          "Three personas, built from the patterns across all 8 interviews.",
          'Emily, 28, marketing coordinator. Stressed by deadlines and overwhelmed by app choice; needs a few tools that work. Her persona line: "I don\'t need 50 features. I need the right three, done well."',
          "Sofia, 42, HR manager. Supports everyone else's wellbeing while burning out herself; needs privacy and quick relief. Her persona line: \"If it takes more than 2 minutes to feel the benefit, I won't come back.\"",
          "Mia, 19, psychology student. Anxiety spikes around exams; wants to manage it privately and on her own terms, without too many features. Her needs shape the live version: one simple loop, and data that never leaves the phone.",
        ],
      },
      {
        kind: "pairs",
        heading: "From research to design",
        left: "What the research said",
        right: "What I designed",
        rows: [
          {
            a: "People leave apps that feel like work.",
            b: "A five-question conversation instead of a form, with plain words instead of clinical terms.",
          },
          {
            a: "Generic content kills engagement.",
            b: "A home screen shaped by your onboarding answers and today's mood.",
          },
          {
            a: "Logging moods is a hard habit to keep.",
            b: "A swipe dial: logging a mood takes one gesture instead of a dropdown.",
          },
          {
            a: "Cost, scheduling, and stigma block therapy.",
            b: "Booking, rescheduling, and joining sessions without leaving the app.",
          },
        ],
      },
      {
        kind: "ia",
        heading: "How it fits together",
        intro:
          "One clear path in, then four places to go. Everything for checking in on yourself lives in one wellness hub, so it never takes more than two taps.",
        entry: [
          { step: "Onboarding", detail: "Five questions" },
          { step: "Sign up or log in", detail: "Mobile, email, or social" },
          { step: "Profile", detail: "Interests and privacy" },
          { step: "Home", detail: "Shaped by your answers" },
        ],
        branches: [
          {
            name: "Home",
            items: [
              "Today's tasks",
              "Featured posts",
              "Mental state",
              "Notifications",
              "Profile",
            ],
          },
          {
            name: "Calming playlist",
            items: ["Peaceful music", "Create a playlist"],
          },
          {
            name: "Community",
            items: ["Popular groups", "My groups", "Post in a group"],
          },
          {
            name: "Wellness hub",
            items: [
              "Mood tracker",
              "Assessment",
              "Activity",
              "Meditation",
              "Analytics",
            ],
          },
        ],
      },
      {
        kind: "visual",
        heading: "How it looks and feels",
        intro:
          "Calm, not clinical. Soft blues and lavender in a 60-30-10 split, rounded type, and a light background that never shouts. Mood colors stay gentle, so even a bad day doesn't look alarming.",
        colors: [
          { name: "Clara blue", hex: "#2F5DAF", role: "Headings and actions" },
          { name: "Cornflower", hex: "#6495ED", role: "60% of the color" },
          { name: "Lavender", hex: "#B57EDC", role: "30% of the color" },
          { name: "Mist", hex: "#F5F5F5", role: "Background" },
          { name: "Soft gray", hex: "#7F7F7F", role: "Supporting text" },
        ],
        fonts: [
          {
            name: "Comfortaa",
            role: "Headings and body",
            sample: "How are you feeling today?",
            family: "Comfortaa",
          },
          {
            name: "Montserrat Alternates",
            role: "Wordmark",
            sample: "CLARA",
            family: "Montserrat Alternates",
          },
        ],
      },
      {
        kind: "list",
        heading: "How it changed after the wireframes",
        items: [
          "I tested the swipe dial as a bare wireframe before adding any color or motion, to make sure the gesture worked on its own.",
          "The mood question's copy got simpler.",
          "The sleep scale became readable without a label, using faces to show severity.",
          "The health goals screen became warmer and more inclusive.",
        ],
        figures: [
          {
            title: "Mood question",
            caption:
              "Lo-fi to final: the swipe dial, tested before color or motion.",
            label: "Lo-fi to final",
          },
          {
            title: "Sleep scale",
            caption: "Lo-fi to final: faces show severity without a label.",
            label: "Lo-fi to final",
          },
          {
            title: "Health goals",
            caption: "Lo-fi to final: warmer, more inclusive options.",
            label: "Lo-fi to final",
          },
        ],
      },
      {
        kind: "metrics",
        heading: "What testing showed",
        metrics: [
          { value: "5 of 5", label: "testers finished every onboarding step" },
          { value: "4.4/5", label: "ease of use" },
          { value: "<30s", label: "to feel oriented" },
        ],
      },
      {
        kind: "pairs",
        heading: "What testers told me",
        left: "What worked",
        right: "What to improve",
        rows: [
          {
            a: "First impressions: clean, intuitive, and calming.",
            b: "First-time users wanted a little guidance through key features.",
          },
          {
            a: "Mood tracking was easy, with faces and sliders.",
            b: "People wanted more nuanced emotions to choose from.",
          },
          {
            a: "The onboarding conversation felt personal, not clinical, and booking therapy felt low pressure.",
            b: "Reminders felt passive. People wanted nudges based on their mood history.",
          },
        ],
      },
      {
        kind: "ai",
        heading: "What I'd do with AI now",
        then: "Clara lived as a Figma prototype. Testers clicked through screens, and the future plans leaned on badges and streaks to keep people coming back.",
        now: "I'm rebuilding Clara as a working product, with AI as my build partner, so people use the real thing instead of a simulation. And no streaks, by design: a missed day shouldn't feel like failing on an app meant to be safe on a bad day.",
      },
    ],
  },
  {
    slug: "greyorange",
    name: "GreyOrange",
    year: "2025",
    outcome:
      "Warehouse tool redesigns projected to cut floor downtime per robot fault by 70%.",
    image: "/work/greyorange.png",
    imageFit: "contain",
    status: "case-study",
    tier: "featured",
    summary:
      "Redesigned three workflows in the warehouse management system behind GreyOrange's autonomous robots, grounded in field research at a live DHL fulfilment site.",
    spec: [
      {
        label: "Role",
        value: "Sole UX designer, with PMs, engineers, and operators",
      },
      { label: "Timeline", value: "Jun to Sep 2025, contract" },
      {
        label: "Research",
        value:
          "Multiple site visits: six pick and put loops, plus packing and shipping teams, on a live DHL floor",
      },
      {
        label: "Scope",
        value: "3 workflows, 3 user roles, 700+ robots on one floor",
      },
      {
        label: "Outcome",
        value: "Redesigns tested on site, handed off, and adopted by the team",
      },
      {
        label: "Skills",
        value:
          "Field research, enterprise UX, accessibility, data visualization, prototyping",
      },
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
        caption:
          "An amber delay banner replaces the countdown, with the source bot, zone, and estimated wait. No supervisor call needed.",
      },
      {
        title: "RMS Map, Full Floor View",
        image: "/work/go-rms-map.png",
        context: "Technicians",
        caption:
          "700+ bots on a single floor. Zone 28 highlighted in red, with the faulty bot visible at full-floor zoom.",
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
        caption:
          "Priority-ranked tote queue, SLA risk indicators, upstream fault feed, and shipment cutoff timers.",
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
        body: "GreyOrange builds autonomous robots for warehouse fulfilment. The system runs 20 hours a day, shutting down only between midnight and 4am, with 700+ robots on a single floor: RMS bots in small and large rack sizes that bring items to pickers, and RTP bots that sort and transport. At that scale, poor UX isn't a design problem. It's a throughput problem. Three roles were underserved by the same system: robot technicians, pick station operators, and fulfilment staff.",
      },
      {
        kind: "text",
        heading: "Where I went deep",
        body: "I was the only UX designer, working alongside PMs, engineers, and the operators themselves. Across multiple visits to the DHL site, working around live operations, I shadowed six pick and put loops, each run by five pickers and five put operators, plus the packing and shipping teams, often with 20 to 30 people working at once. I followed the loops closely through real shifts and watched for patterns, workarounds, and the moments people stalled, then interviewed them one on one and in group sessions. From there it was a loop: put the redesigns in front of the people on the floor, take their feedback, revise, and go again until the final version held up in the real environment.",
      },
      {
        kind: "workflow",
        heading: "Finding one broken bot among 700+",
        screens: ["RMS Map, Full Floor View", "Bot Detail Panel, Error State"],
        who: "Robot technicians",
        pairs: [
          {
            problem: "One faulty bot paused the entire floor.",
            design:
              "Zone isolation: only that zone pauses, and the other 34 keep running.",
          },
          {
            problem: "Broken bots were invisible among 700+ identical squares.",
            design:
              "A red outline and pulsing badge, visible at full-floor zoom.",
          },
          {
            problem:
              'Errors were raw strings like "Main_Error: Large Angular Deviation".',
            design:
              'Plain-English errors with cause and fix ("Wheel slip at [39,1], check floor surface"), so technicians decide on the spot: pause the zone, or call the bot back.',
          },
          {
            problem:
              "No way to see travel paths, or which orders a fault affected.",
            design:
              'A path overlay to diagnose obstructions, and an impact panel ("Blocking 4 tasks, delaying 2 orders") to triage by business impact.',
          },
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
          { step: "Read plain error", detail: '"Wheel slip at [39,1]"' },
          { step: "Fix and resume", detail: "Minimal downtime" },
        ],
        metrics: [
          { value: "70%", label: "less floor downtime per fault" },
          { value: "58%", label: "faster to locate a faulty bot" },
          { value: "45%", label: "faster to resolve a fault" },
          { value: "3×", label: "faster triage of multiple faults" },
        ],
        metricsNote:
          "Projected from testing the prototypes with technicians on site.",
      },
      {
        kind: "workflow",
        heading: "The operator had no idea what was coming",
        screens: ["Pick Station Dashboard", "Delay State"],
        who: "Pick station operators",
        pairs: [
          {
            problem:
              "No arrival time or item count, so operators stood idle or rushed.",
            design:
              'A countdown ("Next bot in 27s") with a mini-queue and item counts.',
          },
          {
            problem:
              "Delays happened with no explanation. Operators just waited.",
            design:
              'Inline delay reasons ("Bot 13443 blocking path in Zone 28, est. 45s"). No supervisor call needed.',
          },
          {
            problem:
              "Alerts got missed: some operators were hard of hearing, others looked away during picks, on a loud floor.",
            design:
              "Alerts on more than one channel: stronger visuals plus configurable audio cues.",
          },
          {
            problem:
              "Every number had equal weight, with poor contrast on the monitors.",
            design:
              "A clear type hierarchy, high contrast, tested against glare.",
          },
        ],
        before: [
          { step: "Wait for bot", detail: "No ETA visible" },
          { step: "Bot arrives", detail: "Items buried in UI" },
          { step: "Delay occurs", detail: "No explanation" },
          { step: "Call supervisor", detail: "Find out why" },
        ],
        after: [
          { step: "Visible countdown", detail: '"Next bot: 27s"' },
          { step: "Items visible", detail: "Clear item count" },
          { step: "Delay flagged", detail: '"Bot 13443, Zone 28"' },
          { step: "No call needed", detail: "Self-service info" },
        ],
        metrics: [
          { value: "35%", label: "less operator idle time" },
          { value: "80%", label: "fewer calls asking about delays" },
          { value: "22%", label: "more accurate task preparation" },
        ],
        metricsNote:
          "Projected from testing the prototypes with operators on site.",
      },
      {
        kind: "workflow",
        heading: "The last checkpoint had the least information",
        screens: ["Fulfillment Dashboard", "Tote At Risk State"],
        who: "Fulfilment staff",
        pairs: [
          {
            problem:
              "All totes looked equal, so nobody could tell which orders were SLA-critical.",
            design: "A tote queue ranked by urgency, with SLA-risk flags.",
          },
          {
            problem:
              "Upstream delays reached staff last, with no reason or ETA.",
            design:
              "Upstream delays shown early, with a reason and ETA for every delayed tote.",
          },
          {
            problem:
              "No view of which totes would miss the truck. Once it left, the order was gone.",
            design: "Shipment cutoff timers, while there's still time to act.",
          },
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
          { step: "Risk flagged", detail: '"Bot rerouting, +3m"' },
          { step: "No calls", detail: "Self-service info" },
          { step: "Shipment met", detail: "On the truck" },
        ],
        metrics: [
          { value: "90%", label: "fewer status calls" },
          { value: "40%", label: "less idle time" },
          { value: "30%", label: "better SLA performance" },
        ],
        metricsNote:
          "Projected from testing the prototypes with fulfilment staff on site.",
      },
      {
        kind: "text",
        heading: "What happened next",
        body: "I handed the redesigns off to the PMs and engineers, and the team adopted them. My contract ended in September 2025, so I wasn't there to measure results after launch, which is why the numbers above are projections from on-site testing.",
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
        then: "Every round meant synthesizing shadowing notes and interviews by hand, then reworking prototypes before the next visit. Patterns surfaced days after I'd seen them on the floor.",
        now: "I'd synthesize notes with AI the same day, so patterns surface between visits instead of after them. I'd test working prototypes fed with simulated data from 700 bots, so technicians react to real faults and delays, not static screens. And I'd draft plain-English versions of every raw error string with AI, then validate them with technicians. The calls on what to observe and what to change would stay mine.",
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
    outcome:
      "A browser extension that makes reading easier for dyslexic users.",
    status: "case-study",
    tier: "more",
    summary:
      "An accessibility browser extension designed for dyslexic users, at UMBC.",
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
    summary:
      "A redesign that gives the 1995 classifieds site a modern interface.",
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
  lede: "**UX researcher and designer** at heart. Research finds the problem worth solving, design shapes the answer, and **AI** helps me ship the product in days.",
  current: "Currently a user researcher at Apple",
};
