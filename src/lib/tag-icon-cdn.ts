// SERVER ONLY. Tag icons that this site's copy of Lucide doesn't have (icons
// added to lucide.dev since the site was built, or renamed ones) are fetched
// once, while the site builds, from Lucide's own CDN. If an icon can't be
// fetched, that tag shows the plain tick until the next build.
import { getCollection } from "astro:content";
import { resolveIcon } from "./lucide";
import { isBuiltInTagIcon } from "./tag-icons";

const CDN_URLS = [
  (name: string) =>
    `https://cdn.jsdelivr.net/npm/lucide-static@latest/icons/${name}.svg`,
  (name: string) => `https://unpkg.com/lucide-static@latest/icons/${name}.svg`,
];

const ICON_NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Inner markup of a Lucide SVG file, or undefined if it holds anything but
 *  plain shapes (so nothing that can run code reaches the page). */
export function innerSvg(file: string): string | undefined {
  const match = file.match(/<svg\b[^>]*>([\s\S]*)<\/svg>\s*$/);
  const inner = match?.[1].trim();
  if (
    !inner ||
    !/^(\s*<(path|circle|rect|line|polyline|polygon|ellipse)\b[^<>]*\/>\s*)+$/.test(
      inner,
    ) ||
    /\son\w+\s*=|javascript:/i.test(inner)
  ) {
    return undefined;
  }
  return inner;
}

async function fetchIcon(name: string): Promise<string | undefined> {
  for (const url of CDN_URLS) {
    try {
      const response = await fetch(url(name), {
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) continue;
      const inner = innerSvg(await response.text());
      if (inner) return inner;
    } catch {
      // Try the next CDN.
    }
  }
  return undefined;
}

/** Fetched icons by name (trimmed, lower case). */
export const cdnTagIcons = new Map<string, string>();

const wanted = new Set<string>();
for (const collection of [
  "essentials",
  "facilities",
  "nearbyConvenience",
  "perfectFor",
] as const) {
  for (const tag of await getCollection(collection)) {
    const name = (tag.data.icon ?? "").trim().toLowerCase();
    if (
      ICON_NAME.test(name) &&
      !isBuiltInTagIcon(name) &&
      !resolveIcon(name, undefined as never)
    ) {
      wanted.add(name);
    }
  }
}
await Promise.all(
  [...wanted].map(async (name) => {
    const svg = await fetchIcon(name);
    if (svg) cdnTagIcons.set(name, svg);
  }),
);
