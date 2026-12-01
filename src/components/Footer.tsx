import { site } from "@/content/projects";
import { CopyEmail } from "./CopyEmail";

export function Footer() {
  return (
    <footer className="mx-auto mt-32 w-full max-w-6xl px-6 pb-12 sm:px-10">
      <div className="grid gap-10 border-t border-ink pt-10 sm:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="max-w-[22ch] text-[28px] leading-[1.15] font-medium tracking-[-0.02em]">
            Working on something people need to trust? Let&apos;s talk.
          </p>
          <p className="mt-5 text-[17px]">
            <CopyEmail email={site.email} />
          </p>
        </div>
        <div className="self-end text-[15px] leading-relaxed text-graphite sm:text-right">
          <p>Designed in Figma, built with Claude Code.</p>
          <p>
            <a
              href="https://github.com/SiddharthMonga/portfolio"
              className="link text-ink"
            >
              See the source on GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
