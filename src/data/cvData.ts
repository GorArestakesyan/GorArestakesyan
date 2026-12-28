import type {
  Experience,
  Project,
  Education,
  Highlight,
  Contact,
  Language,
  SkillGroup,
} from "../types";

export const personalInfo = {
  name: "Gor Arestakesyan",
  title: "Software Engineer | React, React Native & TypeScript",
  location: "Yerevan, Armenia",
  availability: "Open to software engineering roles",
  workPreference: "On-site or hybrid in Armenia, or remote for companies abroad.",
  cvUrl: "/Gor_Arestakesyan_CV.pdf",
  intro:
    "I build web and mobile apps from zero to production, including Koreez, Umolyot, Saymoji and Cadastre Mobile.",
  summary:
    "Software engineer with 6+ years building web and mobile products with TypeScript, React, React Native and Node.js. I work on the whole product, not only the code: design, payments, analytics and store launch.",
  contact: {
    email: "gorarestakesyan0@gmail.com",
    github: "https://github.com/GorArestakesyan",
    portfolio:
      "https://app.notion.com/p/gorarestakesyan/Projects-Portfolio-Gor-Arestakesyan-2b48806d3359802181f2f1c0888d37fe",
    linkedin: "https://www.linkedin.com/in/gor-arestakesyan/",
  } satisfies Contact,
};

export const experiences: Experience[] = [
  {
    id: "koreez",
    about: "Armenian ed-tech company: student competitions (koreez.am), a teacher platform and learning apps.",
    title: "Software Engineer",
    company: "Koreez Ed Tech",
    location: "Yerevan, Armenia",
    period: "Feb 2026 – Present",
    start: "2026-02",
    achievements: [
      "Led the Koreez React Native app from zero to live on both stores: architecture, API layer, Idram and Telcell payments, EAS and Fastlane releases.",
      "Built web features for koreez.am (58,000+ students in competitions) and Koreez Teacher (150,000+ questions).",
      "Optimized real-time features and in-app games for 1,000+ concurrent users.",
      "Built Umolyot, a gamified learning app, in a team of 10: VK ID and Yandex ID sign-in, A/B tests, 3 stores.",
      "Help design an AI lesson platform: an LLM writes each lesson, another model reviews it, and a voice reads it out.",
      "Redesigned teacher rewards, so reaching many students earns more than giving tasks to just one or two.",
      "Work daily with Claude Code and Codex, and connect AI agents to Jira, Trello and Mixpanel through MCP.",
      "Mentor engineers, take part in technical decisions and run hiring interviews.",
    ],
  },
  {
    id: "nutreva",
    about: "US company building an AI nutrition and wellness app.",
    title: "Full Stack Developer",
    company: "Nutreva AI",
    location: "Chicago, IL (remote)",
    period: "Sep 2025 – Feb 2026",
    start: "2025-09",
    end: "2026-02",
    partTime: true,
    note: "Part-time, alongside a full-time role",
    achievements: [
      "Built AI food scanning and meal analysis, using ML models to recognize food and estimate portions.",
      "Added subscriptions and promo codes with Apple Pay and Google Pay.",
      "Automated scheduled post publishing with Supabase cron jobs.",
    ],
  },
  {
    id: "shelllogix",
    about: "Software company; I worked on ESG, crypto and real-money gaming products.",
    title: "Software Engineer",
    company: "ShellLogix",
    location: "Yerevan, Armenia",
    period: "Nov 2023 – Dec 2025",
    start: "2023-11",
    end: "2025-12",
    note: "Promoted twice",
    achievements: [
      "Built real-time updates and notifications with Mercure (SSE), so users see changes without refreshing.",
      "Introduced feature flags, so the team could turn features on or off without a new release.",
      "Built reusable React and TypeScript components for an enterprise ESG platform in an Nx monorepo.",
      "Developed a crypto news and market data app for an international publisher with React Native and GraphQL.",
      "Built missions, rewards, cash-out and KYC onboarding for a real-money gaming app.",
    ],
  },
  {
    id: "webex",
    about: "Enterprise web and mobile apps with real-time communication and maps.",
    title: "Front End Engineer",
    company: "Webex Technologies",
    location: "Yerevan, Armenia",
    period: "Sep 2021 – Oct 2023",
    start: "2021-09",
    end: "2023-10",
    note: "React and React Native",
    achievements: [
      "Built Cadastre Mobile, Armenia’s official property app, from zero to live on the App Store and Google Play.",
      "Built real-time WebSocket features, interactive maps and multiplayer games that work across several devices.",
    ],
  },
  {
    id: "wearify",
    about: "Fashion-tech app with personalized style recommendations.",
    title: "React Native Developer",
    company: "Wearify",
    location: "Yerevan, Armenia",
    period: "Aug 2020 – Sep 2021",
    start: "2020-08",
    end: "2021-09",
    achievements: [
      "Built a pocket stylist in React Native: it analyzes a user's colors and recommends styles that suit them.",
    ],
  },
  {
    id: "plainkind",
    about: "My own app brand.",
    title: "Founder and Solo Engineer",
    company: "Plainkind",
    period: "2026 – Present",
    start: "2026-01",
    independent: true,
    achievements: [
      "Took Saymoji from idea to Google Play alone: product, design, code, privacy, store compliance and launch.",
      "Added in-app purchases (RevenueCat), ads (AdMob) and analytics (Mixpanel).",
      "Building Cartly, a mobile app for grocery price comparison and meal planning, on Supabase.",
    ],
  },
];

// Sources: CV, Notion portfolio (skills + project stacks) and the previous site.
export const skillGroups: SkillGroup[] = [
  {
    label: "AI",
    items: ["AI agents and LLM tools (Claude Code, Codex)", "MCP", "Prompt engineering", "ML model integration"],
  },
  {
    label: "Frontend",
    items: ["TypeScript", "JavaScript", "React", "Next.js", "Redux Toolkit", "TanStack Query", "MobX", "Tailwind", "Material UI", "Vite", "Ant Design"],
  },
  {
    label: "Mobile",
    items: ["React Native", "Expo", "Reanimated", "Gesture Handler", "Native modules", "Push notifications", "EAS", "Fastlane", "Apple Pay", "Google Pay"],
  },
  {
    label: "Backend",
    items: ["Node.js", "NestJS", "Supabase", "Firebase", "AWS (S3)", "GraphQL", "REST", "WebSockets", "Mercure", "PostgreSQL"],
  },
  {
    label: "Delivery",
    items: ["CI/CD", "Nx monorepos", "Feature flags", "A/B testing", "Jest", "Testing Library", "Sentry", "Crashlytics", "Git", "Figma"],
  },
];

export const education: Education[] = [
  { degree: "Front End Engineering", institution: "Armenian Code Academy (ACA)", period: "2020" },
  { degree: "Software Development", institution: "InnovaIT School", period: "2019 – 2020" },
  { degree: "Network Administration", institution: "Yerevan State College of Informatics (YSCI)", period: "2016 – 2019" },
];

export const languages: Language[] = [
  { name: "Armenian", level: "Native" },
  { name: "English", level: "B2" },
  { name: "Russian", level: "B2" },
];

export const highlights: Highlight[] = [
  { value: 1000, suffix: "+", label: "concurrent users on real-time features I optimized" },
  { text: "End-to-end", label: "led the Koreez app, from architecture and payments to App Store and Google Play release" },
  { value: 6, suffix: "+", label: "years shipping React and React Native products" },
  { value: 2, suffix: "×", label: "promoted at ShellLogix in two years" },
];

export const stack = [
  "React",
  "TypeScript",
  "Next.js",
  "React Native",
  "Expo",
  "Redux Toolkit",
  "TanStack Query",
  "GraphQL",
  "WebSockets",
  "Mercure",
  "Nx",
  "Tailwind CSS",
  "Sentry",
  "Firebase",
  "Jest",
];

// Sources: CV, the Notion portfolio and the live sites. Only add facts that appear
// in one of them. Order = strongest first.
export const projects: Project[] = [
  {
    tier: "featured",
    title: "Umolyot",
    shotKind: "phone",
    shots: ["umolyot-1", "umolyot-2", "umolyot-3", "umolyot-4"],
    company: "Koreez Ed Tech",
    status: "Live",
    summary:
      "Learning app for schoolchildren: short assignments, quizzes and game-based lessons that adapt to each student's level.",
    role: "React Native engineer in a team of 10. Built the app from scratch and owned its store releases.",
    highlights: [
      "Built the app from scratch and implemented the UI from the designs",
      "VK ID and Yandex ID sign-in, plus native modules such as sound",
      "GitLab feature flags for A/B testing and remote rollout",
      "Released to the App Store, Google Play and RuStore, with Fastlane automating builds",
      "Contributed to the NestJS backend",
    ],
    stack: ["React Native", "TypeScript", "NestJS", "Fastlane", "GitLab feature flags", "VK ID", "Yandex ID", "Native modules"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/ru/app/id6802281905" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.umolet" },
      { label: "RuStore", href: "https://www.rustore.ru/catalog/app/com.umolet" },
    ],
  },
  {
    tier: "featured",
    title: "Nutreva AI",
    shotKind: "phone",
    shots: ["nutreva-1", "nutreva-2", "nutreva-3", "nutreva-4"],
    company: "Nutreva AI",
    status: "Live",
    summary: "AI nutrition app: meal tracking, food scanning, calorie goals and a community feed.",
    role: "React Native engineer (part-time, remote) in a team of 6.",
    highlights: [
      "Scheduled post publishing with Supabase cron jobs",
      "AI food scanning and meal analysis, with ML models that recognize food and estimate portions",
      "Subscriptions and promo codes with Apple Pay and Google Pay",
    ],
    stack: ["React Native", "TypeScript", "Supabase", "Apple Pay", "Google Pay", "ML models"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/nutreva-nutrition-companion/id6746819437" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.nuetreva.app" },
    ],
  },
  {
    tier: "featured",
    title: "Koreez mobile app",
    shotKind: "phone",
    shots: ["koreez-1", "koreez-2", "koreez-3", "koreez-4"],
    company: "Koreez Ed Tech",
    status: "Live",
    summary: "React Native companion to the Koreez web platform, with real-time in-app games.",
    role: "Led development from scratch: navigation, state and API layer, real-time performance, builds and store submission.",
    highlights: [
      "Real-time in-app games tuned for 1,000+ concurrent users",
      "Idram and Telcell payments",
      "EAS and Fastlane builds and store submission",
      "Crashlytics crash alerts sent to Slack",
    ],
    outcome: "Real-time games for 1,000+ concurrent users",
    stack: ["React Native", "Expo", "TypeScript", "Idram", "Telcell", "EAS", "Fastlane", "Firebase Crashlytics"],
    links: [
      { label: "App Store", href: "https://apps.apple.com/am/app/koreez/id6465207992" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.koreez" },
    ],
  },

  {
    tier: "featured",
    title: "Saymoji",
    shotKind: "phone",
    shots: ["saymoji-1", "saymoji-2", "saymoji-3", "saymoji-4"],
    company: "Plainkind",
    status: "Live",
    summary:
      "Offline party game: one player explains a secret word with emojis only, and the team guesses on one shared phone.",
    role: "Solo developer.",
    highlights: [
      "Full game loop: team setup, turns, timer, scoring, rounds and win conditions",
      "Playable offline, with player stats and achievements stored on the device",
      "Searchable emoji picker that auto-bans emojis giving the word away",
      "English, Russian and Armenian UI with device language detection",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Reanimated", "Gesture Handler", "React Navigation", "AsyncStorage"],
    links: [{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.saymoji.app" }],
  },

  // Main projects: the two web platforms (with screenshots) first, then NDA work.
  // An odd last card spans the full row.
  {
    tier: "main",
    title: "koreez.am",
    shotKind: "web",
    shots: ["koreezam-1"],
    company: "Koreez Ed Tech",
    status: "Live",
    summary:
      "Armenia's educational competitions platform for grades 1 to 12: registration, competitions, schedules and leaderboards.",
    role: "Build features for the React web platform, from Figma designs to production release.",
    highlights: [
      "58,000+ students have taken part in Koreez competitions",
      "Competition registration, schedules and leaderboards",
    ],
    stack: [
      "Next.js (App Router)",
      "React",
      "TypeScript",
      "Redux Toolkit",
      "TanStack Query",
      "Axios",
      "Ant Design",
      "SCSS Modules",
      "i18next",
      "React Hook Form",
      "Idram",
      "Telcell",
      "Sentry",
      "Lottie",
      "Day.js",
      "Figma",
    ],
    links: [{ label: "Website", href: "https://www.koreez.am" }],
  },
  {
    tier: "main",
    title: "Koreez Teacher",
    shotKind: "web",
    shots: ["teacher-1"],
    company: "Koreez Ed Tech",
    status: "Live",
    summary:
      "Free platform where teachers assign homework from ready-made questions, share a link with the class and see results.",
    role: "Build features for the React web platform, from Figma designs to production release.",
    highlights: [
      "150,000+ ready-made questions for grades 1 to 10",
      "Assign homework to a class in about 2 minutes",
    ],
    stack: [
      "React",
      "Vite",
      "TypeScript",
      "Redux Toolkit",
      "RTK Query",
      "Axios",
      "Ant Design",
      "CSS Modules",
      "i18next",
      "React Hook Form",
      "MathJax",
      "KaTeX",
      "QR codes",
      "Idram",
      "Telcell",
      "Firebase",
      "Google Analytics",
      "Lottie",
      "Day.js",
      "Figma",
    ],
    links: [{ label: "Website", href: "https://teacher.koreez.am" }],
  },
  {
    tier: "main",
    title: "Real-money gaming app",
    company: "ShellLogix",
    status: "Private (NDA)",
    summary: "React Native app where players complete missions, earn rewards and cash out real money.",
    role: "Built the app's core flows in React Native.",
    highlights: [
      "Missions, gameplay flows and rewards",
      "Cash-out flow for real-money winnings",
      "KYC onboarding to verify player identity",
      "Live updates over a Mercure real-time layer",
    ],
    stack: ["React Native", "TypeScript", "Mercure (SSE)", "KYC onboarding", "Cash-out payments"],
  },
  {
    tier: "main",
    title: "Crypto news and market data",
    company: "ShellLogix",
    status: "Private (NDA)",
    summary:
      "Mobile app for an international crypto news publisher: verified crypto and blockchain news alongside live prices for coins such as BTC, ETH and XRP.",
    role: "Developed the app and its data layer.",
    highlights: [
      "Crypto news feed and market data screens",
      "Data layer combining REST APIs and Apollo GraphQL",
    ],
    stack: ["React Native", "TypeScript", "REST APIs", "Apollo GraphQL"],
  },
  {
    tier: "main",
    title: "ESG metrics platform",
    company: "ShellLogix",
    status: "Private (NDA)",
    summary:
      "Enterprise sustainability and ESG reporting platform: companies collect ESG and carbon data, track KPIs on dashboards and produce reports for investors and regulators.",
    role: "Built responsive UI components and introduced feature flags.",
    highlights: [
      "Reusable, responsive React and TypeScript components",
      "Feature flags for remote feature control",
    ],
    stack: ["React", "TypeScript", "Nx monorepo", "Feature flags"],
  },

  // More live apps (the portfolio lists only a description and store links).
  {
    tier: "more",
    title: "Style DNA",
    shotKind: "phone",
    shots: ["styledna-1", "styledna-2", "styledna-3"],
    status: "Live",
    summary: "AI styling and color analysis app with outfit recommendations based on the user's appearance.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/style-dna-ai-stylist-closet/id1358319821" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=style.dna.app" },
    ],
  },
  {
    tier: "more",
    title: "Cadastre Mobile",
    shotKind: "phone",
    shots: ["cadastre-1", "cadastre-2", "cadastre-3"],
    status: "Live",
    summary: "Armenia's official cadastre app: property applications, ownership information and restrictions.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/am/app/cadastre-mobile/id6450672543" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.cadastreapp" },
    ],
  },
  {
    tier: "more",
    title: "Moni",
    shotKind: "phone",
    shots: ["moni-1", "moni-2", "moni-3"],
    status: "Live",
    summary: "Income and expense tracker: log spending in seconds, scan receipts into transactions and see daily, monthly and yearly stats.",
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/moni-income-expense-tracker/id6740729952" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=lat.moni.app" },
    ],
  },
];
