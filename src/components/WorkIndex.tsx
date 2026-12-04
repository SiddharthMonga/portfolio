"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project, Status } from "@/content/projects";
import { ProjectImage } from "./ProjectImage";

const statusText: Record<Status, string> = {
  live: "Live",
  building: "Building now",
  "case-study": "Case study",
  soon: "Coming soon",
};

export function WorkIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<string | null>(null);
  // Show the first project until someone hovers, so the preview column is never empty.
  const current = projects.find((p) => p.slug === active) ?? projects[0];

  return (
    <div className="relative grid gap-10 lg:grid-cols-[1fr_300px]">
      <ul className="border-t border-ink">
        {projects.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link
              href={`/work/${p.slug}`}
              onMouseEnter={() => setActive(p.slug)}
              onFocus={() => setActive(p.slug)}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-6 sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto]"
            >
              <span className="text-[30px] leading-tight font-medium tracking-[-0.025em] transition-[color,transform] duration-200 group-hover:translate-x-1 group-hover:text-cobalt sm:text-[34px]">
                {p.name}
              </span>
              <span className="order-3 col-span-2 text-[16px] leading-snug text-graphite transition-opacity duration-200 sm:order-none sm:col-span-1 lg:group-hover:opacity-60">
                {p.outcome}{" "}
                {(p.status === "live" || p.status === "building") && (
                  <span className="text-cobalt">{statusText[p.status]}</span>
                )}
              </span>
              <span className="text-[14px] text-graphite tabular-nums">
                {p.year}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Hover preview, desktop only. Real screenshots replace the tray content later. */}
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-10">
          <div className="rounded-lg bg-tray p-4">
            <div className="relative aspect-[4/3]">
              {projects.map((p) => (
                <div
                  key={p.slug}
                  className={`absolute inset-0 transition-opacity duration-200 ${
                    p.slug === current.slug ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <ProjectImage project={p} sizes="300px" />
                </div>
              ))}
            </div>
            <p className="mt-4 text-[15px] font-medium">{current.name}</p>
            <p className="text-[14px] text-graphite">
              {statusText[current.status]}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
