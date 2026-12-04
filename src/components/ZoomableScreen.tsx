"use client";

import Image from "next/image";
import { useRef } from "react";
import { screenId, type Screen } from "@/lib/screens";
import { Fill } from "./Fill";

// A screen that opens full size on click, so dense dashboards stay readable.
export function ZoomableScreen({ screen }: { screen: Screen }) {
  const dialog = useRef<HTMLDialogElement>(null);
  if (!screen.image)
    return (
      <figure id={screenId(screen.title)} className="scroll-mt-10">
        <div className="rounded-lg bg-tray p-2.5">
          <div className="flex aspect-[5/4] items-center justify-center rounded-md border border-dashed border-graphite/30 bg-paper p-4 text-center">
            <Fill value={{ todo: `${screen.title} visual` }} />
          </div>
        </div>
        <figcaption className="mt-3 text-[15px]">
          <span className="font-medium">{screen.title}</span>
          <span className="text-graphite">
            {" "}
            {screen.label ?? "Proposed redesign"}
          </span>
          <span className="mt-1 block text-[14px] text-graphite">
            {screen.caption}
          </span>
        </figcaption>
      </figure>
    );

  return (
    <figure id={screenId(screen.title)} className="scroll-mt-10">
      <button
        type="button"
        onClick={() => dialog.current?.showModal()}
        className="group block w-full cursor-zoom-in rounded-lg bg-tray p-2.5 text-left"
        aria-label={`Enlarge ${screen.title}`}
      >
        <span className="relative block aspect-[5/4] overflow-hidden rounded-md border border-line">
          <Image
            src={screen.image}
            alt={screen.title}
            fill
            sizes="(min-width: 1152px) 400px, 50vw"
            className={`${screen.width ? "object-contain p-2" : "object-cover object-top"} transition-transform duration-300 group-hover:scale-[1.015]`}
          />
        </span>
      </button>
      <figcaption className="mt-3 text-[15px]">
        <span className="font-medium">{screen.title}</span>
        <span className="text-graphite">
          {" "}
          {screen.label ?? "Proposed redesign"}
        </span>
      </figcaption>

      <dialog
        ref={dialog}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto max-h-[94vh] w-[min(1200px,94vw)] rounded-xl bg-paper p-0 backdrop:bg-ink/70"
      >
        <div className="p-4 sm:p-6">
          <div className="mb-4 flex items-start justify-between gap-6">
            <div>
              <p className="text-[18px] font-medium">{screen.title}</p>
              <p className="mt-1 max-w-[70ch] text-[15px] leading-relaxed text-graphite">
                {screen.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="shrink-0 cursor-pointer rounded-md border border-line px-3 py-1.5 text-[14px] hover:border-ink"
            >
              Close
            </button>
          </div>
          <Image
            src={screen.image}
            alt={screen.title}
            width={screen.width ?? 1600}
            height={screen.height ?? 1280}
            sizes="94vw"
            className="mx-auto h-auto w-full rounded-md border border-line"
            style={screen.width ? { maxWidth: screen.width * 1.5 } : undefined}
          />
        </div>
      </dialog>
    </figure>
  );
}
