// SERVER ONLY: imports the full Lucide set through lib/lucide.ts.
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { resolveIcon } from "./lucide";
import { isBuiltInTagIcon } from "./tag-icons";
import { cdnTagIcons } from "./tag-icon-cdn";

/**
 * Icon fields for a tag. Icons in the built-in list (lib/tag-icons.ts) are
 * drawn by name as before. Any other Lucide icon name is drawn here at build
 * time and passed along as SVG markup, so every icon on lucide.dev/icons works
 * without sending the whole icon set to visitors. Icons this copy of Lucide
 * doesn't have yet come from lib/tag-icon-cdn.ts.
 */
export function tagIconFields(icon: string | undefined): {
  icon: string;
  iconSvg?: string;
} {
  const name = (icon ?? "").trim().toLowerCase();
  if (!name || isBuiltInTagIcon(name)) return { icon: icon ?? "" };
  const Icon = resolveIcon(name, undefined as never);
  if (!Icon) {
    // Newer or renamed icons, fetched from Lucide's CDN at build time.
    const fetched = cdnTagIcons.get(name);
    return fetched
      ? { icon: icon ?? "", iconSvg: fetched }
      : { icon: icon ?? "" };
  }
  const markup = renderToStaticMarkup(createElement(Icon));
  const inner = markup.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "");
  return { icon: icon ?? "", iconSvg: inner };
}
