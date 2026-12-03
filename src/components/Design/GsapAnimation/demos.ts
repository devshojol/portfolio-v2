import type { ComponentType } from "react";
import GsapFrom from "./GsapFrom";
import GsapFromTo from "./GsapFromTo";
import GsapScrollTrigger from "./GsapScrollTrigger";
import GsapStagger from "./GsapStagger";
import GsapText from "./GsapText";
import GsapTimeline from "./GsapTimeline";
import GsapTo from "./GsapTo";

type Demo = {
  title: string;
  description: string;
  Component: ComponentType;
};

/**
 * The same list the original `Home` screen linked to, minus the routing —
 * `react-router-dom` isn't in this project and Next wouldn't use it anyway.
 * The titles drive the top bar instead, and one demo renders at a time.
 */
export const demos: Demo[] = [
  {
    title: "GSAP To",
    description: "The to() method is used to animate a single element from a starting state to an ending state.",
    Component: GsapTo,
  },
  {
    title: "GSAP From",
    description: "The from() method is used to animate a single element from an ending state to a starting state.",
    Component: GsapFrom,
  },
  {
    title: "GSAP FromTo",
    description:
      "The fromTo() method is used to animate a single element from a starting state to an ending state and vice versa.",
    Component: GsapFromTo,
  },
  {
    title: "GSAP Timeline",
    description: "The timeline() method is used to create a timeline to manage multiple animations.",
    Component: GsapTimeline,
  },
  {
    title: "GSAP Stagger",
    description: "The stagger() method is used to animate multiple elements with a stagger effect.",
    Component: GsapStagger,
  },
  {
    title: "GSAP ScrollTrigger",
    description: "The ScrollTrigger plugin is used to trigger animations based on the scroll position.",
    Component: GsapScrollTrigger,
  },
  {
    title: "GSAP Text",
    description: "Learn how to animate text with GSAP.",
    Component: GsapText,
  },
];
