import { chintuDetail } from "./projectChintu";
import { ctxFeedDetail } from "./projectCtxFeed";
import { gonitDetail } from "./projectGonit";

/** An image with its intrinsic size, so the layout can reserve its space. */
export type DetailImage = { src: string; alt: string; width: number; height: number; caption?: string };

/** Everything the case-study view needs for one project. */
export type ProjectDetail = {
  slug: string;
  name: string;
  summary: string;
  /** Who it was built for, and when. */
  client: string;
  period: string;
  links: readonly { label: string; href: string }[];
  /** Three short facts under the title. */
  meta: readonly { label: string; value: string }[];
  /** The headline card: one sentence and two figures about the product. */
  inShort: { statement: string; stats: readonly { value: string; label: string }[] };
  cover: DetailImage;
  story: readonly string[];
  /** Side notes that sit next to the story. */
  notes: readonly { label: string; text: string }[];
  /** `phones` lays portrait screens out in a row; `wide` stacks landscape captures. */
  gallery: { kind: "phones" | "wide"; images: readonly DetailImage[] };
  closing: { label: string; text: string };
  stack: readonly string[];
};

/** In the order the cards appear in the Works deck. */
export const projectDetails: readonly ProjectDetail[] = [gonitDetail, chintuDetail, ctxFeedDetail];

/** The case study for a slug, or undefined when the project has none. */
export const findProjectDetail = (slug: string) => projectDetails.find((p) => p.slug === slug);

/** The projects either side of one, wrapping round at the ends. */
export const neighbours = (slug: string) => {
  const i = projectDetails.findIndex((p) => p.slug === slug);
  const at = (n: number) => projectDetails[(n + projectDetails.length) % projectDetails.length];
  return { previous: at(i - 1), next: at(i + 1) };
};
