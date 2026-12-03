import type { ProjectDetail } from "./projectDetails";

const capture = (n: number, alt: string, caption: string) => ({
  src: `/v2/projects/ctx-${n}.webp`,
  alt,
  caption,
  width: 1920,
  height: 1080,
});

/** Case study for CTX Feed. Images are captures of the product's public site. */
export const ctxFeedDetail: ProjectDetail = {
  slug: "ctx-feed",
  name: "CTX Feed",
  summary:
    "A WooCommerce plugin that turns a store's catalogue into product feeds for Google, Facebook, TikTok and more.",
  client: "WebAppick",
  period: "2025",
  links: [{ label: "Visit site", href: "https://webappick.com/plugin/woocommerce-product-feed-pro/" }],
  meta: [
    { label: "Role", value: "Frontend developer" },
    { label: "Area", value: "Plugin interface" },
    { label: "Built with", value: "React, WordPress" },
  ],
  inShort: {
    statement:
      "CTX Feed keeps a store's products listed correctly across sales channels, so owners stop losing visibility to feed errors and disapprovals.",
    stats: [
      { value: "9M+", label: "plugin downloads" },
      { value: "220+", label: "sales channels supported" },
    ],
  },
  cover: capture(1, "CTX Feed site: WooCommerce product feed plugin to grow sales", ""),
  story: [
    "CTX Feed is WebAppick's product feed plugin for WooCommerce. A store owner picks a channel, maps their product data once, and the plugin keeps a correct, up-to-date feed flowing to it.",
    "I work on the React side of the product at WebAppick. The interface has to make a genuinely fiddly job — attributes, categories, channel rules — feel like filling in a short form.",
    "It sits inside WordPress, which sets its own constraints: the plugin shares a page with everything else a store has installed, so the interface has to stay fast and stay out of other plugins' way.",
  ],
  notes: [
    {
      label: "The problem",
      text: "Feeds get rejected for missing identifiers, stale prices and mismatched stock, and each rejection costs a store visibility.",
    },
    { label: "My part", text: "Frontend work in React on the plugin's interface, as part of the WebAppick team." },
    {
      label: "Result",
      text: "A plugin store owners use to publish to 220+ channels, rated 4.6 out of 5 on WordPress.org.",
    },
  ],
  gallery: {
    kind: "wide",
    images: [
      capture(
        2,
        "CTX Feed site section listing the feed problems the plugin solves",
        "The feed problems it exists to solve"
      ),
      capture(3, "CTX Feed site section on why store owners choose the plugin", "What store owners get out of it"),
    ],
  },
  closing: {
    label: "What I took from it",
    text: "Working inside someone else's platform teaches restraint. The best interface here is the one a store owner sets up once and never has to think about again.",
  },
  stack: ["React", "JavaScript", "WordPress", "WooCommerce"],
};
