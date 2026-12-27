import { COMPLETE_TOOLS, type CompleteTool } from "./complete-tools";
import { GAMES_CATALOG } from "./games-data";

export const TOTAL_TOOLS_COUNT = COMPLETE_TOOLS.length;
export const TOTAL_GAMES_COUNT = GAMES_CATALOG.length;
export const TOTAL_CATEGORIES_COUNT = 8;

export type SimpleBadge = "Hot" | "New" | "Trending";

const HOT_SLUGS = new Set([
  "xphantor-studio",
  "image-compressor",
  "ai-image-generator",
  "background-remover",
  "image-background-remover",
]);

const NEW_SLUGS = new Set([
  "jpg-to-pdf",
  "ai-summarizer",
  "ai-code-assistant",
  "ai-email-writer",
  "pdf-unlock",
]);

const TRENDING_SLUGS = new Set([
  "youtube-ffmpeg-converter",
  "pdf-compressor",
  "pdf-merge",
  "qr-code-generator",
  "image-resizer",
  "emi-calculator",
  "gst-calculator",
  "json-formatter",
]);

/**
 * Resolves a single clean card badge strictly from Hot | New | Trending | null.
 */
export function resolveSimpleToolBadge(
  slug: string,
  badgeTone?: string | null,
  featured?: boolean,
): SimpleBadge | null {
  if (HOT_SLUGS.has(slug) || badgeTone === "hot") return "Hot";
  if (NEW_SLUGS.has(slug) || badgeTone === "new") return "New";
  if (
    TRENDING_SLUGS.has(slug) ||
    badgeTone === "trending" ||
    badgeTone === "popular" ||
    badgeTone === "featured" ||
    featured
  ) {
    return "Trending";
  }
  return null;
}

export function getPopularBentoTools(): CompleteTool[] {
  const prioritySlugs = [
    "xphantor-studio",
    "pdf-compressor",
    "image-compressor",
    "pdf-merge",
    "jpg-to-pdf",
  ];
  const picked: CompleteTool[] = [];
  for (const slug of prioritySlugs) {
    const found = COMPLETE_TOOLS.find((t) => t.slug === slug && !t.isUnavailable);
    if (found) picked.push(found);
  }
  if (picked.length < 5) {
    for (const tool of COMPLETE_TOOLS) {
      if (picked.length >= 5) break;
      if (!tool.isUnavailable && !picked.some((p) => p.slug === tool.slug)) {
        picked.push(tool);
      }
    }
  }
  return picked.slice(0, 5);
}

/**
 * Converts local raster asset paths under /assets/tools/ or /assets/aistudio/
 * to their pre-generated WebP sibling for faster delivery (~83% smaller).
 */
export function toWebpAsset(src: string | null | undefined): string {
  if (!src) return "/assets/tools/3d-image-compressor.webp";
  if (/^\/assets\/(?:tools|aistudio)\/.+\.(?:png|jpe?g)(?:\?.*)?$/i.test(src)) {
    return src.replace(/\.(?:png|jpe?g)(?=\?|$)/i, ".webp");
  }
  return src;
}

/**
 * Calculates the minimum circle radius from (x, y) needed to cover the full viewport.
 */
export function computeThemeRippleRadius(
  x: number,
  y: number,
  viewportWidth: number,
  viewportHeight: number,
): number {
  const maxX = Math.max(x, viewportWidth - x);
  const maxY = Math.max(y, viewportHeight - y);
  return Math.ceil(Math.hypot(maxX, maxY));
}
