import type {
  Experience,
  Project,
  Education,
  Contact,
  Language,
  SkillGroup,
} from "../types";

export const personalInfo = {
  name: "Gor Arestakesyan",
  title: "Software Engineer",
  location: "Yerevan, Armenia",
  availability: "Open to software engineering roles",
  workPreference: "On-site or hybrid in Armenia, or remote for companies abroad.",
  cvUrl: "/Gor_Arestakesyan_CV.pdf",
  intro:
    "I build high-performance web and mobile applications, from architecture to release.",
  summary:
    "Software engineer with 6+ years shipping web and mobile products in TypeScript, React, React Native and Node.js. I own features end to end, from system design to release, and build AI-first with coding agents every day. Took Koreez, Umolyot, Saymoji and Cadastre Mobile from zero to production.",
  contact: {
    email: "gorarestakesyan0@gmail.com",
    github: "https://github.com/GorArestakesyan",
    portfolio:
      "https://app.notion.com/p/gorarestakesyan/Gor-Arestakesyan-Portfolio-4248806d33598097b077c3e12f49bd63",
    linkedin: "https://www.linkedin.com/in/gor-arestakesyan/",
  } satisfies Contact,
};

export const experiences: Experience[] = [
  {
    id: "koreez",
    about: "Armenian ed-tech company: student competitions (koreez.am), a teacher platform and learning apps.",
    title: "Software Engineer (React, React Native)",
    company: "Koreez Ed Tech",
    location: "Yerevan, Armenia",
    period: "Feb 2026 – Present",
    start: "2026-02",
    achievements: [
      "Led the Koreez React Native app from zero to both stores, with Idram and Telcell payments, EAS and Fastlane.",
      "Built web features for koreez.am (58,000+ students in competitions) and Koreez Teacher (150,000+ questions).",
      "Scaled real-time features and in-app games to 1,000+ concurrent users.",
      "Shape product and system design for an AI lesson platform: LLM generation, AI review loops, voice narration.",
      "Run an AI-native workflow: Claude Code and Codex agents, plus MCP links to Jira, Trello and Mixpanel.",
      "Built Umolyot, a gamified learning app, in a team of 10: VK ID and Yandex ID sign-in, A/B tests, 3 stores.",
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
      "Shipped AI food scanning and meal analysis, wiring in ML models for portion detection at 92%+ accuracy.",
      "Launched subscriptions and promo codes with Apple Pay and Google Pay, simplifying checkout for users.",
      "Automated post publishing with Supabase cron jobs, speeding up content updates by 40%.",
    ],
  },
  {
    id: "shelllogix",
    about: "Software company; I worked on ESG, crypto and real-money gaming products.",
    title: "Software Engineer (React, React Native)",
    company: "ShellLogix",
    location: "Yerevan, Armenia",
    period: "Nov 2023 – Dec 2025",
    start: "2023-11",
    end: "2025-12",
    note: "Promoted twice: React Native Developer, then Frontend Developer, then Senior Frontend Engineer",
    steps: [
      { title: "React Native Developer", short: "RN", start: "2023-11", end: "2024-01" },
      { title: "Frontend Developer", short: "Frontend Dev", start: "2024-01", end: "2025-01" },
      { title: "Senior Frontend Engineer", short: "Senior Frontend", start: "2025-01", end: "2025-12" },
    ],
    achievements: [
      "Engineered a real-time event layer (Mercure, SSE) that cut notification wait times by about 50%.",
      "Introduced feature flags for remote control, speeding up rollout and testing cycles by about 30%.",
      "Built reusable React and TypeScript components for an enterprise ESG platform in an Nx monorepo.",
      "Developed a crypto news and market data app for an international publisher with React Native and GraphQL.",
      "Delivered missions, rewards, cash-out and KYC onboarding for a real-money gaming app.",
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
      "Integrated a color-matching algorithm for style recommendations, lifting feature adoption by 30%.",
    ],
  },
  {
    id: "plainkind",
    title: "Independent App Publisher",
    company: "Plainkind",
    period: "2026 – Present",
    start: "2026-01",
    independent: true,
    achievements: [
      "Designed, built and launched Saymoji on Google Play solo, with RevenueCat purchases, AdMob and Mixpanel.",
      "Building Cartly, a mobile app for grocery price comparison and meal planning, on Supabase.",
    ],
  },
];

// Sources: CV, Notion portfolio (skills + project stacks) and the previous site.
export const skillGroups: SkillGroup[] = [
  {
    label: "AI",
    items: ["AI agents (Claude Code, Codex)", "MCP integrations", "LLM product design", "Prompt engineering", "ML integration"],
  },
  { label: "Languages", items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"] },
  {
    label: "Web",
    items: ["React", "Next.js (SSR, App Router)", "Vite", "Webpack", "PWA", "Responsive design", "i18next", "React Hook Form", "MathJax", "KaTeX"],
  },
  {
    label: "Mobile",
    items: [
      "React Native",
      "Expo",
      "React Navigation",
      "Reanimated",
      "Gesture Handler",
      "Native modules",
      "Push notifications",
      "Offline storage (AsyncStorage)",
    ],
  },
  {
    label: "State and data",
    items: ["Redux Toolkit", "RTK Query", "Redux", "TanStack Query", "Axios", "MobX", "Apollo GraphQL", "GraphQL", "REST", "WebSockets", "Mercure (SSE)"],
  },
  {
    label: "Backend and services",
    items: ["Firebase (Auth, Analytics, Crashlytics)", "Supabase", "NestJS", "Node.js", "PostgreSQL", "AWS (S3)"],
  },
  {
    label: "Payments and sign-in",
    items: ["In-app payments", "Subscriptions", "Promo codes", "Apple Pay", "Google Pay", "Idram", "Telcell", "KYC onboarding", "VK ID", "Yandex ID"],
  },
  {
    label: "Performance and monitoring",
    items: ["Web Vitals", "Lazy loading", "Code splitting", "Chrome DevTools", "Sentry", "Firebase Crashlytics", "Google Analytics", "Slack alerts"],
  },
  {
    label: "UI and design",
    items: ["Ant Design", "Material UI", "Tailwind CSS", "Styled Components", "SCSS / CSS Modules", "Lottie", "Chart libraries", "Figma"],
  },
  {
    label: "Testing",
    items: ["Jest", "React Testing Library", "React Native Testing Library"],
  },
  {
    label: "Release and CI/CD",
    items: ["EAS", "Fastlane", "Mobile CI/CD", "CI/CD", "App Store", "Google Play", "RuStore"],
  },
  {
    label: "Architecture and delivery",
    items: ["Nx monorepos", "Yarn Workspaces", "Feature flags", "A/B testing", "Technical leadership", "Mentoring"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "GitLab", "Bitbucket", "Jira", "Postman", "ESLint"],
  },
];

export const education: Education[] = [
  { degree: "Front End Engineering", institution: "Armenian Code Academy (ACA)", period: "Mar 2020 – Jun 2020" },
  { degree: "Software Development", institution: "InnovaIT School", period: "Jul 2019 – Jan 2020" },
  { degree: "Network Administration", institution: "Yerevan State College of Informatics (YSCI)", period: "2016 – 2019" },
];

export const languages: Language[] = [
  { name: "Armenian", level: "Native" },
  { name: "English", level: "B2, upper-intermediate" },
  { name: "Russian", level: "B2, upper-intermediate" },
];

export const highlights = [
  { value: 1000, suffix: "+", label: "concurrent users on real-time features I optimized" },
  { value: 50, suffix: "%", label: "shorter notification wait times with a Mercure event layer" },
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
      "Real-time post creation with Supabase cron jobs, about 40% faster content updates",
      "Live post updates on a Mercure real-time event system",
      "ML models for portion detection and AI meal analysis",
      "Subscriptions and promo codes with Apple Pay and Google Pay",
      "Feature flags for remote rollout",
    ],
    stack: ["React Native", "TypeScript", "Supabase", "Mercure (SSE)", "Apple Pay", "Google Pay", "Feature flags", "ML models"],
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
    company: "Personal project",
    status: "Live",
    summary:
      "Offline party game: one player explains a secret word with emojis only, and the team guesses on one shared phone.",
    role: "Solo developer.",
    highlights: [
      "Full game loop: team setup, turns, timer, scoring, rounds and win conditions",
      "Fully offline, with player stats and achievements stored on the device",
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
    role: "Own features on the React web platform end to end, from Figma designs to production release.",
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
    role: "Own features on the React web platform end to end, from Figma designs to production release.",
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
    outcome: "About 30% faster rollout and testing cycles",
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
