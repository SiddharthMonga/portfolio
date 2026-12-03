import type { LogEntry } from "@/content/projects";
import { Fill } from "./Fill";
import { ZoomableScreen } from "./ZoomableScreen";
import type { Screen } from "@/lib/screens";

// A step-by-step experience flow, used to compare the old and redesigned experience.
function Flow({
  label,
  steps,
  accent = false,
}: {
  label: string;
  steps: { step: string; detail: string }[];
  accent?: boolean;
}) {
  return (
    <div
      className={`rounded-lg p-4 sm:p-5 ${accent ? "bg-cobalt-soft" : "bg-tray"}`}
    >
      <p
        className={`text-[14px] font-medium ${accent ? "text-cobalt-deep" : "text-graphite"}`}
      >
        {label}
      </p>
      <ol className="mt-3 flex flex-col md:flex-row md:items-stretch">
        {steps.map((s, i) => (
          <li
            key={i}
            className="flex flex-col md:min-w-0 md:flex-1 md:flex-row md:items-center"
          >
            <div className="rounded-md border border-line bg-paper px-3 py-2 md:h-full md:min-w-0 md:flex-1">
              <p className="text-[14px] font-medium leading-snug">{s.step}</p>
              <p className="text-[13px] leading-snug text-graphite">
                {s.detail}
              </p>
            </div>
            {i < steps.length - 1 && (
              <svg
                aria-hidden
                width="22"
                height="10"
                viewBox="0 0 22 10"
                className="mx-auto my-1 shrink-0 rotate-90 md:mx-1 md:my-0 md:rotate-0"
              >
                <path
                  d="M2 5h16m-4-4 4 4-4 4"
                  fill="none"
                  stroke={accent ? "#1f3fd1" : "#5b5f66"}
                  strokeWidth="1.2"
                />
              </svg>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Entry({ entry, screens }: { entry: LogEntry; screens: Screen[] }) {
  switch (entry.kind) {
    case "text":
      return (
        <p className="max-w-[62ch] text-[18px] leading-relaxed text-graphite">
          <Fill value={entry.body} />
        </p>
      );

    case "paths":
      return (
        <div className="grid gap-6 md:grid-cols-[1fr_1fr_minmax(0,12rem)]">
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-tray p-3 opacity-75">
              <div className="h-full rounded-md border border-line bg-paper" />
              <svg
                aria-hidden
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 100 75"
                preserveAspectRatio="none"
              >
                <line
                  x1="8"
                  y1="62"
                  x2="92"
                  y2="14"
                  stroke="#c0392b"
                  strokeWidth="0.8"
                />
              </svg>
            </div>
            <figcaption className="mt-3 text-[15px] text-graphite">
              <span className="text-ink">Tried and dropped.</span>{" "}
              <Fill value={entry.tried} />
            </figcaption>
          </figure>
          <figure>
            <div className="aspect-[4/3] rounded-lg bg-tray p-3">
              <div className="h-full rounded-md border border-line bg-paper" />
            </div>
            <figcaption className="mt-3 text-[15px] text-graphite">
              <span className="text-ink">Shipped.</span>{" "}
              <Fill value={entry.chose} />
            </figcaption>
          </figure>
          <aside className="border-l border-dashed border-graphite/40 pl-4 md:self-center">
            <p className="font-hand text-[22px] leading-[1.15] text-graphite">
              {typeof entry.note === "string" ? (
                entry.note
              ) : (
                <Fill value={entry.note} className="font-sans" />
              )}
            </p>
          </aside>
        </div>
      );

    case "metrics":
      return (
        <div>
          <dl className="grid gap-8 sm:grid-cols-3">
            {entry.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block text-[44px] leading-none font-medium tracking-[-0.03em] text-cobalt tabular-nums">
                    {m.value}
                  </span>
                  <span className="mt-3 block text-[15px] text-graphite">
                    {m.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          {entry.body && (
            <p className="mt-8 max-w-[62ch] text-[18px] leading-relaxed text-graphite">
              <Fill value={entry.body} />
            </p>
          )}
        </div>
      );

    case "list":
      return (
        <ul className="max-w-[62ch] space-y-4 text-[18px] leading-relaxed text-graphite">
          {entry.items.map((item, i) => (
            <li key={i} className="border-l-2 border-cobalt pl-5">
              <Fill value={item} />
            </li>
          ))}
        </ul>
      );

    case "workflow":
      // Text sits beside the heading; screens, flows, and numbers span the full width below.
      return (
        <>
          <div>
            <p className="text-[15px] text-graphite">
              For {entry.who.toLowerCase()}
            </p>
            <div className="mt-5 grid gap-10 md:grid-cols-2">
              <div>
                <h4 className="text-[15px] font-medium">What was broken</h4>
                <ul className="mt-3 space-y-2.5 text-[16px] leading-relaxed text-graphite">
                  {entry.problem.map((p, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-[11px] h-px w-3 shrink-0 bg-graphite/50"
                      />
                      <span>
                        <Fill value={p} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-[15px] font-medium">What I designed</h4>
                <ul className="mt-3 space-y-2.5 text-[16px] leading-relaxed text-graphite">
                  {entry.changes.map((c, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        aria-hidden
                        className="mt-[11px] h-px w-3 shrink-0 bg-cobalt"
                      />
                      <span>
                        <Fill value={c} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            {entry.screens && entry.screens.length > 0 && (
              <div className="mt-4 grid gap-6 sm:grid-cols-2">
                {entry.screens.map((t) => {
                  const sc = screens.find((x) => x.title === t);
                  return sc ? <ZoomableScreen key={t} screen={sc} /> : null;
                })}
              </div>
            )}
            {entry.before && entry.after && (
              <div className="mt-10 space-y-3">
                <Flow label="Before" steps={entry.before} />
                <Flow label="After" steps={entry.after} accent />
              </div>
            )}
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]">
              {entry.metrics.map((m) => (
                <div key={m.label}>
                  <dt className="sr-only">{m.label}</dt>
                  <dd>
                    <span className="block text-[36px] leading-none font-medium tracking-[-0.03em] text-cobalt tabular-nums">
                      {m.value}
                    </span>
                    <span className="mt-2 block text-[15px] text-graphite">
                      {m.label}
                    </span>
                  </dd>
                </div>
              ))}
            </dl>
            {entry.metricsNote && (
              <p className="mt-5 text-[14px] text-graphite">
                {entry.metricsNote}
              </p>
            )}
          </div>
        </>
      );

    case "ai":
      return (
        <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-2">
          <div className="bg-paper p-6">
            <p className="text-[15px] font-medium">Then</p>
            <p className="mt-2 text-[16px] leading-relaxed text-graphite">
              <Fill value={entry.then} />
            </p>
          </div>
          <div className="bg-cobalt-soft p-6">
            <p className="text-[15px] font-medium text-cobalt-deep">
              Now, with AI
            </p>
            <p className="mt-2 text-[16px] leading-relaxed text-graphite">
              <Fill value={entry.now} />
            </p>
          </div>
        </div>
      );
  }
}

export function BuildLog({
  entries,
  screens = [],
}: {
  entries: LogEntry[];
  screens?: Screen[];
}) {
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby="build-log" className="mt-28">
      <div className="flex items-center gap-5">
        <h2 id="build-log" className="shrink-0 text-[15px] text-graphite">
          Build log: how I got here
        </h2>
        <span className="h-px flex-1 border-t border-dashed border-graphite/40" />
      </div>

      <ul className="mt-4">
        {entries.map((e) => (
          <li
            key={e.heading}
            className="grid gap-6 border-b border-line py-14 last:border-b-0 md:grid-cols-[minmax(0,15rem)_1fr]"
          >
            <h3 className="text-[22px] leading-tight font-medium tracking-[-0.02em]">
              {e.heading}
            </h3>
            <Entry entry={e} screens={screens} />
          </li>
        ))}
      </ul>
    </section>
  );
}
