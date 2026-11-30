import { defineMarkdocConfig, component, nodes } from "@astrojs/markdoc/config";

/* Custom blocks allowed in editor text. analyticsNotice is used on the
   Privacy Policy page (see components/custom/analytics-notice.astro). */
export default defineMarkdocConfig({
  nodes: {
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
