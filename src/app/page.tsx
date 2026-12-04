import Link from "next/link";
import { HeroCheckIn } from "@/components/HeroCheckIn";
import { WorkIndex } from "@/components/WorkIndex";
import { Fill } from "@/components/Fill";
import { Emphasis } from "@/components/Emphasis";
import { featured, moreWork, site } from "@/content/projects";

const principles = [
  {
    title: "Research is the work",
    body: "Not a phase before the real work. The best decisions come from time with the people who'll use the thing.",
  },
  {
    title: "Accessible from the first sketch",
    body: "From WCAG audits to a reading tool for dyslexic users, I design for the edges because it improves the middle.",
  },
  {
    title: "Human judgment over AI output",
    body: "I use AI to move faster, and keep the calls that need taste, context, and care for myself.",
  },
  {
    title: "I don't hand off, I ship",
    body: "I design, build, and test with real people, so ideas become things you can actually use.",
  },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
      {/* Hero: the work leads */}
      <section className="grid items-center gap-14 pt-16 pb-24 md:grid-cols-[1.35fr_1fr] md:pt-24 md:pb-32">
        <div className="settle">
          <p className="mb-6 flex items-center gap-2.5 text-[15px] text-graphite">
            <span aria-hidden className="status-dot" />
            {site.current}
          </p>
          <h1 className="max-w-[16ch] text-[44px] leading-[1.02] font-medium tracking-[-0.04em] sm:text-[60px] lg:text-[68px]">
            {site.headline}
          </h1>
          <p className="mt-7 max-w-[46ch] text-[18px] leading-relaxed text-graphite">
            <Emphasis text={site.lede} />
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link
              href="#work"
              className="rounded-[5px] bg-cobalt px-5 py-3 text-[16px] text-paper transition-colors hover:bg-cobalt-deep"
            >
              See the work
            </Link>
            <a href={`mailto:${site.email}`} className="link text-[16px]">
              Email me
            </a>
          </div>
        </div>
        <HeroCheckIn />
      </section>

      {/* Work index */}
      <section id="work" className="scroll-mt-10">
        <h2 className="mb-6 text-[15px] text-graphite">Selected work</h2>
        <WorkIndex projects={featured} />

        <div className="mt-16 grid gap-6 sm:grid-cols-[minmax(0,15rem)_1fr]">
          <h3 className="text-[15px] text-graphite">More work</h3>
          <ul className="space-y-3 text-[16px]">
            {moreWork.map((p) => (
              <li key={p.slug}>
                <span className="font-medium">{p.name}</span>
                <span className="text-graphite">
                  {" "}
                  {p.outcome}
                  {p.status === "soon" && " Coming soon."}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="mt-36 scroll-mt-10 grid gap-10 md:grid-cols-[minmax(0,15rem)_1fr]"
      >
        <div>
          <h2 className="text-[15px] text-graphite">About</h2>
          {/* Photo goes here: add /public/sid.jpg and swap this block for an <Image>. */}
          <div className="mt-6 flex aspect-[4/5] max-w-[15rem] items-center justify-center rounded-lg bg-tray p-4 text-center">
            <Fill value={{ todo: "your photo" }} />
          </div>
        </div>
        <div>
          <p className="max-w-[30ch] text-[30px] leading-[1.2] font-medium tracking-[-0.025em] sm:text-[36px]">
            I&apos;m Sid. Research is where I start, and shipping is where I
            finish.
          </p>
          <div className="mt-8 max-w-[62ch] space-y-5 text-[17px] text-graphite">
            <p>
              Most research ends in a report. Mine usually ends in something
              people can use. I have about three years of experience across AI,
              health, and enterprise robotics, an M.S. in Human-Computer
              Interaction from UMBC, and a B.E. in Computer Science, so I&apos;m
              as comfortable in a codebase as in a research session.
            </p>
          </div>

          <dl className="mt-14 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="border-t border-line pt-5">
                <dt className="text-[17px] font-medium">{p.title}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-graphite">
                  {p.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
