export type Screen = { title: string; context: string; caption: string; image?: string };

// Stable anchor id for a screen, so the thumbnail strip can jump to it.
export const screenId = (title: string) =>
  "screen-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
