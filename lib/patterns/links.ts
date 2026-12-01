import { errorPages, errorPath } from "@/lib/errors";
import { guidePath, guides } from "@/lib/guides";
import { getPublishedPatterns } from "@/lib/patterns/patterns";
import type { Pattern } from "@/types/pattern";

type PageLink = { href: string; label: string; kind: "Guide" | "Error fix" };

/**
 * Guides and error pages that point at a pattern, either in their related patterns or in a link in the text.
 * Built once, so each pattern page can link back to the pages that explain it.
 */
let backlinkIndex: Map<string, PageLink[]> | undefined;

function buildBacklinkIndex() {
  const index = new Map<string, PageLink[]>();
  const add = (slug: string, link: PageLink) => {
    const list = index.get(slug) ?? [];
    if (!list.some((existing) => existing.href === link.href)) list.push(link);
    index.set(slug, list);
  };
  const linkedSlugs = (page: { relatedPatterns: string[] }) => {
    const inText = [...JSON.stringify(page).matchAll(/\/patterns\/([a-z0-9-]+)/g)].map((match) => match[1]);
    return new Set([...page.relatedPatterns, ...inText]);
  };

  for (const guide of guides) {
    for (const slug of linkedSlugs(guide)) add(slug, { href: guidePath(guide), label: guide.shortTitle, kind: "Guide" });
  }
  for (const page of errorPages) {
    for (const slug of linkedSlugs(page)) add(slug, { href: errorPath(page), label: page.shortTitle, kind: "Error fix" });
  }
  return index;
}

export function getPagesLinkingToPattern(slug: string, limit = 6): PageLink[] {
  backlinkIndex ??= buildBacklinkIndex();
  return (backlinkIndex.get(slug) ?? []).slice(0, limit);
}

const normalise = (value: string) => value.trim().toLowerCase();

/** A stable number for a pair of slugs, so ties are broken differently on each page rather than alphabetically. */
function pairOrder(a: string, b: string) {
  let hash = 0;
  for (const char of `${a}|${b}`) hash = (hash * 31 + char.charCodeAt(0)) | 0;
  return hash;
}

/**
 * Published patterns most like this one, scored on sub-category, shared tags, category and platform.
 * Leaves out the pattern itself and any slugs in `exclude`, such as its hand-picked related patterns.
 */
export function getSimilarPatterns(pattern: Pattern, exclude: string[] = [], limit = 4): Pattern[] {
  const skip = new Set([pattern.slug, ...exclude]);
  const tags = new Set(pattern.tags.map(normalise));
  const platforms = new Set(pattern.platform);

  return getPublishedPatterns()
    .filter((candidate) => !skip.has(candidate.slug))
    .map((candidate) => {
      const sharedTags = candidate.tags.filter((tag) => tags.has(normalise(tag))).length;
      const sharedPlatforms = candidate.platform.filter((platform) => platforms.has(platform)).length;
      const score =
        (candidate.subCategory === pattern.subCategory ? 4 : 0) +
        (candidate.category === pattern.category ? 1 : 0) +
        sharedTags * 2 +
        sharedPlatforms;
      return { candidate, score, sharedTags };
    })
    .filter(({ sharedTags, candidate }) => sharedTags > 0 || candidate.subCategory === pattern.subCategory)
    .sort((a, b) => b.score - a.score || pairOrder(pattern.slug, a.candidate.slug) - pairOrder(pattern.slug, b.candidate.slug))
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
