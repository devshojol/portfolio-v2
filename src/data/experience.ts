export const experience = [
  {
    company: "WebAppick",
    role: "Frontend Developer",
    location: "Dhaka, Bangladesh",
    period: "Sep 2024 — Present",
    current: true,
    points: [
      "I build on both sides — React for web, React Native + Expo for mobile. Same components either way, so I barely notice the switch.",
      "Wrote the API when a screen needed one — Express and MongoDB.",
      "Tests before ship. Jest for units, Maestro and Cypress for the full run. Boring releases are good releases.",
      "Git Flow, Jira. Sitting next to seniors who don't let sloppy code through.",
    ],
    stack: ["React", "React Native", "TypeScript", "Express.js", "MongoDB", "Jira"],
  },
] as const;

export const education = [
  {
    title: "B.B.A (Hons) in Marketing",
    org: "Mohammadpur Kendriya College, Dhaka",
    period: "2025 — Present",
  },
] as const;

export const certifications = [
  { title: "Complete Web Development", org: "Programming Hero" },
  { title: "Next Level Web Development", org: "Programming Hero" },
  { title: "Computer Science Fundamentals", org: "Phitron" },
] as const;
