import type { ProjectDetail } from "./projectDetails";

const screen = (n: number, alt: string, caption: string) => ({
  src: `/v2/projects/chintu-screen-${n}.webp`,
  alt,
  caption,
  width: 780,
  height: 1696,
});

/** Case study for Chintu. Screens are the app's own App Store listing images. */
export const chintuDetail: ProjectDetail = {
  slug: "chintu",
  name: "Chintu",
  summary:
    "Bengali stories, poems, duas and quizzes for children, in an app simple enough for a six-year-old to use alone.",
  client: "WebAppick",
  period: "2025",
  links: [
    { label: "App Store", href: "https://apps.apple.com/in/app/chintu/id6761411583" },
    {
      label: "Play Store",
      href: "https://play.google.com/store/apps/details?id=com.webappick.chintuapp&pcampaignid=web_share",
    },
  ],
  meta: [
    { label: "Role", value: "Frontend developer" },
    { label: "Platform", value: "iOS and Android" },
    { label: "Built with", value: "React Native, Expo, WordPress API" },
  ],
  inShort: {
    statement:
      "Everything a child can read in Chintu is one tap from the home screen, and everything they read comes from a WordPress site an editor can update without a release.",
    stats: [
      { value: "6", label: "kinds of content on the home screen" },
      { value: "2", label: "stores it ships to, from one codebase" },
    ],
  },
  cover: {
    src: "/v2/work/chintu.png",
    alt: "Chintu — a family reading together, with the app's home screen",
    width: 1794,
    height: 876,
  },
  story: [
    "Chintu is a reading app for Bangladeshi children: stories, poems, situational lessons, duas, surahs and question-and-answer quizzes, all in Bengali.",
    "The content lives in WordPress and reaches the app through its REST API, so the people writing for children never wait on a developer. The app's job is to get out of the way of the text.",
    "That shaped every screen. The home screen is six large tiles and nothing else to learn. A story opens in a plain reader with generous type; a dua shows the Arabic, its pronunciation and its meaning behind three clear tabs.",
    "It is built with React Native and Expo, with Expo Router for navigation, Redux Toolkit and RTK Query for data, and NativeWind for styling. Jest and React Testing Library cover the units, and Maestro runs the end-to-end flows.",
  ],
  notes: [
    {
      label: "The problem",
      text: "Good Bengali reading material for young children is scattered, and most apps that carry it are built for the parent, not the child.",
    },
    {
      label: "My part",
      text: "The app's screens and reading experience in React Native, wired to the WordPress content API.",
    },
    {
      label: "Result",
      text: "Live on the Play Store and the App Store, with new stories and poems appearing as soon as they are published.",
    },
  ],
  gallery: {
    kind: "phones",
    images: [
      screen(1, "Chintu home screen with six content tiles", "Home: six tiles, one tap each"),
      screen(2, "A Bengali story open in Chintu's reader", "Stories in a plain, roomy reader"),
      screen(3, "A Bengali poem in Chintu with more poems listed below", "Poems, with the next one close by"),
      screen(
        4,
        "A dua in Chintu with Arabic text and tabs for pronunciation and meaning",
        "Duas: Arabic, pronunciation, meaning"
      ),
    ],
  },
  closing: {
    label: "What I took from it",
    text: "Designing for someone who cannot read the interface yet is a useful discipline. Every label that could become a picture did, and every screen that could lose a step lost it.",
  },
  stack: ["React Native", "Expo Router", "Redux Toolkit", "RTK Query", "NativeWind", "WordPress REST API", "Maestro"],
};
