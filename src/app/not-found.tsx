import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 pt-24 sm:px-10">
      <h1 className="text-[48px] leading-none font-medium tracking-[-0.04em]">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-6 text-[18px] text-graphite">
        It may have moved in the redesign.{" "}
        <Link href="/#work" className="link text-ink">
          Browse the work
        </Link>
      </p>
    </div>
  );
}
