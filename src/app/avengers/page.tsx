import type { Metadata } from "next";
import "./avengers.css";
import AvengersExperience from "@/components/Avengers/AvengersExperience";

/* Standalone experiment — deliberately kept out of the index and the sitemap. */
export const metadata: Metadata = {
  title: "Avengers Protocol",
  description: "A scroll-driven cut of the Shojol Islam portfolio, played against muted footage from The Avengers.",
  // Its own canonical: metadata merges shallowly, so without this the route
  // keeps the root layout's `canonical: "/"` and points at the homepage.
  alternates: { canonical: "/avengers" },
  robots: { index: false, follow: false },
};

/** Route for `/avengers`: the scroll-driven video version of the portfolio, kept out of search indexes. */
const AvengersPage = () => {
  return <AvengersExperience />;
};

export default AvengersPage;
