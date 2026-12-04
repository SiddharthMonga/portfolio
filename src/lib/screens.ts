export type Screen = {
  title: string;
  context: string;
  caption: string;
  image?: string;
  label?: string; // small note after the title; defaults to "Proposed redesign"
  width?: number; // native pixel size, so small artifacts aren't blown up
  height?: number;
};

// Stable anchor id for a screen, so the thumbnail strip can jump to it.
export const screenId = (title: string) =>
  "screen-" +
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
