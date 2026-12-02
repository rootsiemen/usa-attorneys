/**
 * SEO metadata helpers.
 */

/**
 * Caps a meta description at `max` characters, cutting at the last word
 * boundary so it never ends mid-word. Appends nothing (no ellipsis).
 * Text already within the limit is returned unchanged.
 */
export function capDescription(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd();
}
