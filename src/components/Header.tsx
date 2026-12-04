import Link from "next/link";
import { site } from "@/content/projects";

export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-baseline justify-between px-6 pt-8 pb-4 sm:px-10">
      <Link href="/" className="text-[15px] font-medium tracking-tight">
        {site.name}
      </Link>
      <nav aria-label="Main" className="flex gap-6 text-[15px] text-graphite">
        <Link href="/#work" className="transition-colors hover:text-ink">
          Work
        </Link>
        <Link href="/#about" className="transition-colors hover:text-ink">
          About
        </Link>
        <a
          href={`mailto:${site.email}`}
          className="transition-colors hover:text-ink"
        >
          Email
        </a>
      </nav>
    </header>
  );
}
