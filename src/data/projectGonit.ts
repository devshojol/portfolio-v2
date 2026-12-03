import type { ProjectDetail } from "./projectDetails";

const screen = (n: number, alt: string, caption: string) => ({
  src: `/v2/projects/gonit-screen-${n}.webp`,
  alt,
  caption,
  width: 780,
  height: 1696,
});

/** Case study for Gonit. Screens are captured from the app running in the iOS simulator. */
export const gonitDetail: ProjectDetail = {
  slug: "gonit",
  name: "Gonit",
  summary: "A Math Olympiad practice app that turns a daily habit into short, instantly checked sets of questions.",
  client: "WebAppick",
  period: "2025",
  links: [
    { label: "App Store", href: "https://apps.apple.com/us/app/gonit-practice-math-olympiad/id6746192772" },
    { label: "Play Store", href: "https://play.google.com/store/search?q=gonit%20math%20olympiad&c=apps" },
  ],
  meta: [
    { label: "Role", value: "Frontend developer, in a team" },
    { label: "Platform", value: "iOS, Android and web" },
    { label: "Built with", value: "React Native, Expo, Express" },
  ],
  inShort: {
    statement:
      "Olympiad-style practice in five-question sets: pick an answer, see straight away whether it was right, and watch the streak and XP move.",
    stats: [
      { value: "3,000+", label: "original questions, by grade and topic" },
      { value: "2", label: "stores it ships to, from one codebase" },
    ],
  },
  cover: {
    src: "/v2/work/gonit.png",
    alt: "Gonit — master problem-solving skills, shown on three phones",
    width: 2850,
    height: 1650,
  },
  story: [
    "Gonit is a math practice platform for school students, built as a team at WebAppick. I worked across the mobile and web apps, building screens and refining how the whole thing feels to use, on top of an Express and MongoDB API.",
    "The core loop is deliberately small. A student picks a lesson or just presses Start, answers a short set, and gets the result of each question the moment they check it — the correct answer, their own, and the XP it earned.",
    "Around that loop sit the things that bring a student back tomorrow: a daily streak across the week, lessons grouped by grade and topic, and a leaderboard to climb.",
    "The mobile app is React Native with Expo and NativeWind, so the same codebase goes to the Play Store and the App Store. Units are covered with Jest and the full flows with Maestro before a release goes out.",
  ],
  notes: [
    {
      label: "The problem",
      text: "Olympiad preparation is mostly worksheets. Practice needed to be something a child opens without being asked.",
    },
    {
      label: "My part",
      text: "Screens and interaction on both the mobile and web apps, plus the API endpoints a screen needed when it didn't have one yet.",
    },
    {
      label: "Result",
      text: "Live on the Play Store and the App Store, with progress that follows the student from one session to the next.",
    },
  ],
  gallery: {
    kind: "phones",
    images: [
      screen(
        1,
        "Gonit home screen with daily streak, start practice and lessons",
        "Home: streak, one Start button, lessons"
      ),
      screen(2, "A Gonit word problem with four answer choices", "One question at a time, four answers"),
      screen(3, "Gonit showing a correct answer and ten XP earned", "Checked instantly, XP on the spot"),
      screen(4, "Gonit lessons listed by topic for grade three", "Lessons by grade and topic"),
    ],
  },
  closing: {
    label: "What I took from it",
    text: "Most of the work was in the seconds between tapping an answer and knowing if it was right. Getting that feedback immediate and unmistakable mattered more than any single screen.",
  },
  stack: ["React Native", "Expo", "NativeWind", "Express.js", "MongoDB", "Jest", "Maestro"],
};
