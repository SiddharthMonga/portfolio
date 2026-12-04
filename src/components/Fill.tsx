import type { Text } from "@/content/projects";

// Renders real content, or a visible "to fill" note for content that isn't written yet.
export function Fill({
  value,
  className = "",
}: {
  value: Text;
  className?: string;
}) {
  if (typeof value === "string")
    return <span className={className}>{value}</span>;
  return (
    <span
      className={`rounded-sm border border-dashed border-cobalt/40 bg-cobalt-soft/60 px-1.5 py-0.5 text-[0.9em] text-cobalt-deep ${className}`}
      title="Content to fill in src/content/projects.ts"
    >
      To fill: {value.todo}
    </span>
  );
}
