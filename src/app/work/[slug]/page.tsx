import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { withPages } from "@/content/projects";
import { Fill } from "@/components/Fill";
import { BuildLog } from "@/components/BuildLog";
import { ProjectImage } from "@/components/ProjectImage";
import { screenId } from "@/lib/screens";
import { ZoomableScreen } from "@/components/ZoomableScreen";

export function generateStaticParams() {
  return withPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = withPages.find((p) => p.slug === slug);
  return project ? { title: project.name, description: project.summary } : {};
}

export default async function CaseStudy({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = withPages.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = withPages[index];
  const next = withPages[(index + 1) % withPages.length];
  const inWorkflows = new Set(
    project.log.flatMap((e) =>
      e.kind === "workflow" ? (e.screens ?? []) : [],
    ),
  );
  const looseScreens = (project.screens ?? []).filter(
    (sc) => !inWorkflows.has(sc.title),
  );

  return (
    <article className="mx-auto w-full max-w-6xl px-6 sm:px-10">
      <Link
        href="/#work"
        className="mt-6 inline-block text-[15px] text-graphite transition-colors hover:text-ink"
      >
        All work
      </Link>

      {/* Spec: the 10-second read */}
      <header className="mt-10 grid gap-12 md:grid-cols-[1.4fr_1fr] md:items-start">
        <div className="settle">
          <h1 className="text-[48px] leading-none font-medium tracking-[-0.04em] sm:text-[64px]">
            {project.name}
          </h1>
          <p className="mt-6 max-w-[44ch] text-[20px] leading-snug text-graphite">
            {project.summary}
          </p>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              className="mt-8 inline-block rounded-[5px] bg-cobalt px-5 py-3 text-[16px] text-paper transition-colors hover:bg-cobalt-deep"
            >
              Try it live
            </a>
          )}
        </div>
        {project.spec.length > 0 && (
          <dl className="border-t border-ink text-[15px]">
            {project.spec.map((s) => (
              <div
                key={s.label}
                className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3"
              >
                <dt className="text-graphite">{s.label}</dt>
                <dd>
                  <Fill value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <figure className="mt-16">
        <div className="aspect-[16/9] rounded-xl bg-tray p-4 sm:p-8">
          <ProjectImage
            project={project}
            sizes="(min-width: 1152px) 1088px, 100vw"
            priority
          />
        </div>
      </figure>

      {project.decisions.length > 0 && (
        <section aria-labelledby="decisions" className="mt-20">
          <h2 id="decisions" className="text-[15px] text-graphite">
            Key decisions
          </h2>
          <div className="mt-6 grid gap-x-10 gap-y-8 border-t border-ink pt-6 md:grid-cols-3">
            {project.decisions.map((d, i) => (
              <div key={i}>
                <h3 className="text-[20px] leading-snug font-medium tracking-[-0.015em]">
                  <Fill value={d.title} />
                </h3>
                <p className="mt-3 text-[16px] leading-relaxed text-graphite">
                  <Fill value={d.detail} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Screen strip: every key screen in one glance; each jumps to its place in the story */}
      {project.screens && project.screens.length > 0 && (
        <section aria-labelledby="screens" className="mt-20">
          <h2 id="screens" className="text-[15px] text-graphite">
            Key screens
          </h2>
          {project.screens.some((sc) => sc.image) && (
            <ul className="mt-4 grid grid-cols-3 gap-3 border-t border-ink pt-5 sm:grid-cols-6">
              {project.screens
                .filter((sc) => sc.image)
                .map((sc) => (
                  <li key={sc.title}>
                    <a href={`#${screenId(sc.title)}`} className="group block">
                      <span className="block rounded-md bg-tray p-1.5">
                        <span className="relative block aspect-[5/4] overflow-hidden rounded-sm border border-line transition-transform duration-200 group-hover:-translate-y-0.5">
                          <Image
                            src={sc.image!}
                            alt=""
                            fill
                            sizes="180px"
                            className="object-cover object-top"
                          />
                        </span>
                      </span>
                      <span className="mt-2 block text-[13px] leading-snug text-graphite transition-colors group-hover:text-cobalt">
                        {sc.title}
                      </span>
                    </a>
                  </li>
                ))}
            </ul>
          )}
          {/* Screens not placed inside a workflow get their own grid here */}
          {looseScreens.length > 0 && (
            <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
              {looseScreens.map((sc) => (
                <ZoomableScreen key={sc.title} screen={sc} />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Build log: the 5-minute read */}
      <BuildLog entries={project.log} screens={project.screens ?? []} />

      <nav aria-label="Next project" className="mt-24 border-t border-ink pt-8">
        <p className="text-[15px] text-graphite">Next</p>
        <Link
          href={`/work/${next.slug}`}
          className="mt-1 inline-block text-[34px] font-medium tracking-[-0.025em] transition-colors hover:text-cobalt"
        >
          {next.name}
        </Link>
      </nav>
    </article>
  );
}
