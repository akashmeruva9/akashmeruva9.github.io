export type SkillCategory = {
  category: string;
  items: string[];
};

export type Project = {
  title: string;
  /** Optional logo under public/; projects without one get a monogram tile. */
  logo?: string;
  /** One line, shown under the title on the card. */
  summary: string;
  tags: string[];
  links: { label: string; url: string }[];
};

export type Job = {
  /** Short monogram, used when there is no logo. */
  mark: string;
  /** Company logo under public/. */
  logo?: string;
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
};

/** A hackathon win, linked to its LinkedIn post. */
export type Achievement = {
  title: string;
  /** Organiser logo under public/logos/, shown on a white chip. */
  logo?: string;
  caption: string;
  date: string;
  /** Short badge, e.g. "Winner". */
  badge?: string;
  /** Photo under public/posts/; posts without one render as a text card. */
  image?: string;
  /** "contain" for logo-style graphics that must not be cropped. */
  fit?: "cover" | "contain";
  /** Which part of a cropped photo to keep. */
  focus?: "top" | "center" | "bottom";
  url: string;
};

/** One row of the hero's spec-sheet list (mirrors the LinkedIn headline). */
export type Credential = {
  label: string;
  value: string;
  /** Optional link (external, or an on-page anchor like "#wins"). */
  url?: string;
};

/** A run of intro text: plain words, or a named place shown with its logo. */
export type Segment = string | { label: string; logo?: string; url?: string };

/** A handwritten note in the page margin (wide screens only). */
export type MarginNote = { title: string; body: string };

// Exact representation of Akash Meruva's Resume
export const resume = {
  name: "Akash Meruva",
  role: "Software Development Engineer",
  company: "Autodesk",
  location: "Bangalore, India",
  /** Shown beside the clock in the top bar. */
  city: "Bangalore",
  timeZone: "Asia/Kolkata",

  /** Hero subtitle, right under the name. */
  headline: "Software engineer, building AI agents.",
  /** Small two-line line beside the hero buttons. */
  status: ["Agents that do the work,", "not just the talking."],

  /** Hero intro: one paragraph per entry. Objects render as a logo + name. */
  intro: [
    [
      "I build AI agents that do real work: they watch systems, fix what breaks and take the boring parts off people's plates.",
    ],
    [
      "Currently an engineer at ",
      { label: "Autodesk", logo: "/logos/autodesk.png", url: "https://www.autodesk.com" },
      " and building ",
      { label: "Pambi", logo: "/logos/pambilabs.svg", url: "https://www.pambilabs.com/" },
      " at PambiLabs. Previously a mentor at ",
      { label: "Google Summer of Code", logo: "/logos/gsoc.png", url: "https://summerofcode.withgoogle.com" },
      ".",
    ],
    [
      "Give me a real problem and a tight deadline, and I'll probably ship it overnight. That habit has won me six hackathons so far.",
    ],
  ] as Segment[][],

  /** Margin notes, keyed by the section they sit beside. */
  notes: {
    hero: { title: "01 / Hi, that's me", body: "Usually mid-deploy, rarely this outdoorsy." },
    intro: { title: "02 / The short version", body: "Agents by day, Pambi by night." },
    projects: { title: "03 / Shipped, not slides", body: "Each one started as a weekend idea." },
    wins: { title: "04 / The receipts", body: "Every card opens the story on LinkedIn." },
    contact: { title: "05 / Say hi", body: "Real problems welcome. Tight deadlines too." },
  } satisfies Record<string, MarginNote>,
  summary:
    "Software Development Engineer at Autodesk building agentic AI: multi-agent systems that monitor, fix and run real infrastructure.",

  /** Short, personal about-me: the main hero text. The last sentence renders dimmer, with a soft glow. */
  about: [
    "Hey, I'm Akash.",
    "I love turning rough ideas into things people actually use.",
    "Give me a real problem and a tight deadline, and I'll probably ship it overnight.",
  ],

  /** Hero credentials: mirrors my LinkedIn headline. */
  credentials: [
    { label: "Role", value: "SDE-1 at Autodesk" },
    { label: "Building", value: "Pambi at PambiLabs", url: "https://www.pambilabs.com/" },
    { label: "Mentor", value: "Google Summer of Code, Mifos" },
    { label: "Wins", value: "SIH '24 winner · Sarvam '26 runner-up · 6x total", url: "#wins" },
  ] as Credential[],

  contact: {
    email: "akash.meruva2003@gmail.com",
    github: {
      username: "akashmeruva9",
      url: "https://github.com/akashmeruva9",
    },
    linkedin: {
      username: "akash-meruva-ab1420222",
      url: "https://www.linkedin.com/in/akash-meruva-ab1420222",
    },
  },

  experience: [
    {
      mark: "A",
      logo: "/logos/autodesk.png",
      role: "Software Development Engineer",
      company: "Autodesk",
      period: "Jul 2025 – Now",
      location: "Remote · Bangalore",
      points: [
        "SAOMA: an agent that self-heals 15+ build servers.",
        "StoreboxAI: 10 Slack agents, monitoring cut from 6h to 1h a day.",
      ],
    },
    {
      mark: "A",
      logo: "/logos/autodesk.png",
      role: "Software Development Engineer Intern",
      company: "Autodesk",
      period: "Jan 2025 – Jun 2025",
      location: "On-site · Bangalore",
      points: ["Built DNSQ, an AI agent for DNS requests, cutting processing time by 75%."],
    },
    {
      mark: "G",
      logo: "/logos/gsoc.png",
      role: "Mentor",
      company: "Google Summer of Code",
      period: "Mar 2025 – Aug 2025",
      location: "Remote",
      points: ["Mentored contributors building biometric login for a multiplatform library."],
    },
  ] as Job[],

  projects: [
    {
      title: "PambiAI",
      logo: "/logos/pambilabs.svg",
      summary: "A voice-first AI assistant for everyday tasks in India.",
      tags: ["Claude on Bedrock", "Playwright", "Sarvam", "Kotlin"],
      links: [{ label: "Website", url: "https://www.pambilabs.com/" }],
    },
    {
      title: "OpenLens",
      summary: "An AI newsroom where every story is fact-checked.",
      tags: ["Gemini", "Veo", "GCP", "Next.js"],
      links: [
        {
          label: "Pitch Video",
          url: "https://drive.google.com/file/d/1ieTQUYxL5JFkO9oQh3_xmPvbID1A4tJ3/view?usp=sharing",
        },
        {
          label: "Github",
          url: "https://github.com/akashmeruva9/open-lens",
        },
        {
          label: "Live",
          url: "https://openlens-web-948923830185.us-central1.run.app/",
        },
      ],
    },
    {
      title: "Sahayak Agent & UCXP",
      summary: "Support agents on chat, voice and WhatsApp from one JSON file.",
      tags: ["LangGraph", "Sarvam AI", "Shopify"],
      links: [
        {
          label: "Pitch Video",
          url: "https://drive.google.com/file/d/1wYmC7KAdk6p2E8STL1A-TuyYvlAwnPb0/view?usp=sharing",
        },
        {
          label: "Github",
          url: "https://github.com/akashmeruva9/sahayak-ucxp-sarvam",
        },
        {
          label: "Live",
          url: "https://sahayak-ucxp.vercel.app",
        },
      ],
    },
  ] as Project[],


  /** Hackathon wins, newest first. Each links to its LinkedIn post. */
  achievements: [
    {
      title: "2nd place at Sarvam's Epoch Buildathon",
      logo: "/logos/sarvam.png",
      caption: "Sahayak & UCXP, 2nd of 220+ teams.",
      date: "Jul 2026",
      badge: "Runner-up",
      image: "/posts/sarvam.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7488923920335560704/",
    },
    {
      title: "Won Smart India Hackathon 2024",
      logo: "/logos/sih.png",
      caption: "Out of ~88,000 teams, a first for SRM AP.",
      date: "Dec 2024",
      badge: "Winner",
      image: "/posts/sih-2024.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7274431387351359488/",
    },
    {
      title: "Won CoinDCX Unfold 2023",
      logo: "/logos/coindcx.png",
      caption: "Web3Verse, a VR metaverse built in 48 hours.",
      date: "Oct 2023",
      badge: "Winner",
      image: "/posts/unfold-2023.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:ugcPost:7122963561143816192/",
    },
    {
      title: "1st place at 9 Hacks",
      caption: "Know Me, an app that identifies lab equipment.",
      date: "Feb 2023",
      badge: "Winner",
      image: "/posts/9hacks.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:share:7036411718373150720/",
    },
  ] as Achievement[],

  skills: [
    {
      category: "Languages",
      items: ["C", "C++", "Python", "Kotlin"],
    },
    {
      category: "Agentic AI",
      items: [
        "LangGraph",
        "LangChain",
        "RAG",
        "Guardrails",
        "ADLC",
        "Agent Security",
        "Prompt Engineering",
        "AI Observability",
      ],
    },
    {
      category: "AI Tools",
      items: ["Claude Code", "Cursor", "CrewAI", "Retool"],
    },
    {
      category: "Cloud",
      items: [
        "AWS Lambda",
        "CloudFormation",
        "DynamoDB",
        "Docker",
        "API Gateway",
        "WebSockets",
      ],
    },
    {
      category: "Android",
      items: ["Jetpack Compose", "Compose Multiplatform", "MVVM", "Android Studio"],
    },
  ] as SkillCategory[],
};

export const site = resume;
