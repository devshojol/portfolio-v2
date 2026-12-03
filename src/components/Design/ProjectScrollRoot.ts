"use client";

import { createContext } from "react";

type ScrollRootRef = React.RefObject<HTMLDivElement | null>;

/**
 * Every scroll-linked hook below has to measure against *this* element, not
 * the browser viewport — the whole component is designed to live inside the
 * folder window, which is its own scroll container. `useScroll` and
 * `whileInView` both fall back to the viewport when this is null, so the
 * component still works if it's ever dropped straight onto a page.
 */
const ProjectScrollRoot = createContext<ScrollRootRef | null>(null);

export default ProjectScrollRoot;
