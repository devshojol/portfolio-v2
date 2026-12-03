/**
 * Canonical origin, no trailing slash. Used by metadataBase, the sitemap,
 * robots.txt and the JSON-LD graph, so it lives in exactly one place.
 */
export const siteUrl = "https://devshojol.vercel.app";

export const profile = {
  name: "Shojol Islam",
  firstName: "Shojol",
  role: "Frontend Developer",
  specialty: "React & React Native",
  tagline: "React on the web, React Native on mobile.",
  location: "Dhaka, Bangladesh",
  email: "shojolislam3231@gmail.com",
  phone: "+880 1336-189168",
  phoneHref: "+8801336189168",
  summary:
    "Frontend dev in Dhaka. React on the web, React Native on mobile, and the Express/MongoDB bits in between. Two of my apps are on the Play Store and App Store right now.",
  availability: "Open to React & frontend roles",

  /**
   * Résumé. The file in /public is generated from the Google Doc — re-export
   * the doc to PDF and drop it in as `public/Shojol-Islam-Resume.pdf` whenever
   * you update it. Source doc:
   * https://docs.google.com/document/d/1DQDbI53Wf58dt6vvkhcCCMTrm3eDXzv2M4FJc_9WqgQ/edit
   */
  resumeUrl: "/Shojol-Islam-Resume.pdf",
} as const;

export const socials = [
  {
    label: "GitHub",
    handle: "devshojol",
    href: "https://github.com/devshojol",
  },
  {
    label: "LinkedIn",
    handle: "in/devshojol",
    href: "https://www.linkedin.com/in/devshojol/",
  },
  {
    label: "Email",
    handle: "shojolislam3231@gmail.com",
    href: "mailto:shojolislam3231@gmail.com",
  },
] as const;

export const stats = [
  { value: "1.5", suffix: "+", label: "Years shipping" },
  { value: "2", suffix: "", label: "In production" },
  { value: "4", suffix: "", label: "Store listings" },
  { value: "3", suffix: "", label: "Certifications" },
] as const;
