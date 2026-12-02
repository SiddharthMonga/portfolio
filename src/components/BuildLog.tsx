import type { LogEntry } from "@/content/projects";
import { Fill } from "./Fill";

function Entry({ entry }: { entry: LogEntry }) {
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
                <line x1="8" y1="62" x2="92" y2="14" stroke="#c0392b" strokeWidth="0.8" />
              </svg>
            </div>
            <figcaption className="mt-3 text-[15px] text-graphite">
              <span className="text-ink">Tried and dropped.</span> <Fill value={entry.tried} />
            </figcaption>
          </figure>
          <figure>
            <div className="aspect-[4/3] rounded-lg bg-tray p-3">
              <div className="h-full rounded-md border border-line bg-paper" />
            </div>
            <figcaption className="mt-3 text-[15px] text-graphite">
              <span className="text-ink">Shipped.</span> <Fill value={entry.chose} />
            </figcaption>
          </figure>
          <aside className="border-l border-dashed border-graphite/40 pl-4 md:self-center">
            <p className="font-hand text-[22px] leading-[1.15] text-graphite">
              {typeof entry.note === "string" ? entry.note : <Fill value={entry.note} className="font-sans" />}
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
                  <span className="mt-3 block text-[15px] text-graphite">{m.label}</span>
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
      return (
        <div>
          <p className="text-[15px] text-graphite">For {entry.who.toLowerCase()}</p>
          <div className="mt-5 grid gap-10 md:grid-cols-2">
            <div>
              <h4 className="text-[15px] font-medium">What was broken</h4>
              <ul className="mt-3 space-y-2.5 text-[16px] leading-relaxed text-graphite">
                {entry.problem.map((p, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-graphite/50" />
                    <span>
                      <Fill value={p} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-[15px] font-medium">What I changed</h4>
              <ul className="mt-3 space-y-2.5 text-[16px] leading-relaxed text-graphite">
                {entry.changes.map((c, i) => (
                  <li key={i} className="flex gap-3">
                    <span aria-hidden className="mt-[11px] h-px w-3 shrink-0 bg-cobalt" />
                    <span>
                      <Fill value={c} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))]">
            {entry.metrics.map((m) => (
              <div key={m.label}>
                <dt className="sr-only">{m.label}</dt>
                <dd>
                  <span className="block text-[36px] leading-none font-medium tracking-[-0.03em] text-cobalt tabular-nums">
                    {m.value}
                  </span>
                  <span className="mt-2 block text-[15px] text-graphite">{m.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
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
            <p className="text-[15px] font-medium text-cobalt-deep">Now, with AI</p>
            <p className="mt-2 text-[16px] leading-relaxed text-graphite">
              <Fill value={entry.now} />
            </p>
          </div>
        </div>
      );
  }
}

export function BuildLog({ entries }: { entries: LogEntry[] }) {
  if (entries.length === 0) return null;
  return (
    <section aria-labelledby="build-log" className="mt-28">
      <div className="flex items-center gap-5">
        <h2 id="build-log" className="shrink-0 text-[15px] text-graphite">
          Build log: how I got here
        </h2>
        <span className="h-px flex-1 border-t border-dashed border-graphite/40" />
      </div>

      <ol className="mt-4">
        {entries.map((e, i) => (
          <li
            key={e.heading}
            className="grid gap-6 border-b border-line py-14 last:border-b-0 md:grid-cols-[minmax(0,15rem)_1fr]"
          >
            <div>
              <p className="text-[14px] text-graphite tabular-nums">Entry {i + 1}</p>
              <h3 className="mt-1 text-[22px] leading-tight font-medium tracking-[-0.02em]">{e.heading}</h3>
            </div>
            <Entry entry={e} />
          </li>
        ))}
      </ol>
    </section>
  );
}
