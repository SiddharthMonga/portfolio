"use client";

import { useState } from "react";

// A small working stand-in for Clara's check-in, until the full prototype ships.
const moods = [
  { label: "Calm", reply: "Nice. Want to note what helped today?" },
  { label: "Okay", reply: "Okay counts. One small thing for yourself later?" },
  {
    label: "Tense",
    reply: "Thanks for saying so. Try one slow breath with me?",
  },
  { label: "Low", reply: "That's heavy. You don't have to fix it right now." },
] as const;

export function HeroCheckIn() {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <figure className="settle-late">
      <div className="mx-auto w-full max-w-[300px] rounded-[34px] bg-tray p-3">
        <div className="flex h-[400px] flex-col rounded-[24px] border border-line bg-paper p-6">
          <p className="text-[13px] text-graphite">Tuesday evening</p>
          <p className="mt-1 text-[22px] leading-tight font-medium tracking-[-0.02em]">
            How are you, really?
          </p>
          <div className="mt-auto" aria-live="polite">
            {picked !== null && (
              <p className="settle mb-4 text-[15px] leading-snug text-ink">
                {moods[picked].reply}
              </p>
            )}
          </div>
          <div
            role="group"
            aria-label="Pick how you feel"
            className="grid grid-cols-2 gap-2"
          >
            {moods.map((m, i) => (
              <button
                key={m.label}
                type="button"
                onClick={() => setPicked(i)}
                aria-pressed={picked === i}
                className={`h-12 cursor-pointer rounded-xl border text-[15px] transition-colors ${
                  picked === i
                    ? "border-cobalt bg-cobalt text-paper"
                    : "border-line bg-paper text-ink hover:border-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-center text-[14px] text-graphite">
        Try it: a stand-in for Clara&apos;s check-in.{" "}
        <span className="text-cobalt">Full prototype coming soon.</span>
      </figcaption>
    </figure>
  );
}
