/**
 * Single entry point for the portfolio's static content. The content itself
 * lives in the focused modules beside this file; everything is re-exported
 * here so `@/data/portfolio` keeps working for every importer.
 */
export { certifications, education, experience } from "./experience";
export { navLinks } from "./navigation";
export { profile, siteUrl, socials, stats } from "./profile";
export { projects } from "./projects";
export { marqueeWords, skillGroups } from "./skills";
