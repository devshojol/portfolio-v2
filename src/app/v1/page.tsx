import type { Metadata } from "next";
import ScrollProgress from "@/components/ScrollProgress";
import About from "@/components/Sections/About";
import Contact from "@/components/Sections/Contact";
import Experience from "@/components/Sections/Experience";
import Footer from "@/components/Sections/Footer";
import Hero from "@/components/Sections/Hero";
import Marquee from "@/components/Sections/Marquee";
import Nav from "@/components/Sections/Nav";
import Projects from "@/components/Sections/Projects";
import Skills from "@/components/Sections/Skills";

/**
 * The previous homepage, kept reachable at /v1. Left out of search so the site
 * still has a single canonical portfolio — the same reason /v2 carried this
 * while it was the alternate.
 */
export const metadata: Metadata = {
  title: "Portfolio v1",
  description:
    "The first cut of the Shojol Islam portfolio — a WebGL hero with a morphing metallic core, orbital rings and a particle starfield.",
  alternates: { canonical: "/v1" },
  robots: { index: false, follow: true },
};

/** Route for `/v1`: the earlier single-page portfolio, kept reachable but not indexed. */
const Home = () => {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default Home;
