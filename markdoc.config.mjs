import {
  defineMarkdocConfig,
  component,
  nodes,
  Markdoc,
} from "@astrojs/markdoc/config";
import { canonicalHref } from "./src/lib/site-link.ts";

/* A link typed without "https://" (e.g. www.example.co.za) would otherwise
   become a broken address relative to the page. Site paths (/contact) get
   their canonical trailing slash; anchors (#part) and mailto:/tel: links
   are left as they are. */
function fullLink(href) {
  const link = canonicalHref(String(href ?? "").trim());
  return link && !/^([a-z][a-z\d+.-]*:|\/|#|\?)/i.test(link)
    ? `https://${link}`
    : link;
}

/* Custom blocks allowed in editor text. analyticsNotice is used on the
   Privacy Policy page (see components/custom/analytics-notice.astro). */
export default defineMarkdocConfig({
  nodes: {
    link: {
      ...nodes.link,
      transform(node, config) {
        const attributes = node.transformAttributes(config);
        attributes.href = fullLink(attributes.href);
        return new Markdoc.Tag("a", attributes, node.transformChildren(config));
      },
    },
    table: {
      ...nodes.table,
      render: component("./src/components/custom/rich-table.astro"),
    },
  },
  tags: {
    analyticsNotice: {
      render: component("./src/components/custom/analytics-notice.astro"),
      selfClosing: true,
    },
  },
});
