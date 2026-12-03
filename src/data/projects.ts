export const projects = [
  {
    id: "gonit",
    name: "Gonit",
    subtitle: "Math Olympiad practice app",
    year: "2025",
    blurb:
      "A math practice platform for classes 1-10, built as part of a team. I contributed across the web and mobile apps, helping build and refine the overall user experience, backed by an Express + MongoDB API.",
    highlights: [
      "Practice questions, checked instantly",
      "Progress that follows the student",
      "Out on Play Store and App Store",
    ],
    stack: ["React Native", "Expo", "NativeWind", "Express.js", "MongoDB"],
    accent: "#22d3ee",
    // these are search links, not direct deep links to the app pages.
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/search?q=gonit%20math%20olympiad&c=apps",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/us/app/gonit-practice-math-olympiad/id6746192772",
      },
    ],
  },
  {
    id: "chintu",
    name: "Chintu",
    subtitle: "Bengali stories & poems for children",
    year: "2025",
    blurb:
      "Bengali stories, poems and quizzes for kids, pulled from a WordPress backend. The whole job was keeping it simple enough that a six-year-old never gets lost.",
    highlights: [
      "A reader built for small hands",
      "Quizzes straight from WordPress",
      "Out on Play Store and App Store",
    ],
    stack: ["React Native", "Expo", "WordPress REST API"],
    accent: "#4f7dff",
    // these are search links, not direct deep links to the app pages.
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.webappick.chintuapp&pcampaignid=web_share",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/in/app/chintu/id6761411583",
      },
    ],
  },
] as const;
