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

/** One row of the hero's "Currently" widget. */
export type StatusRow = {
  label: string;
  value: string;
  /** A logo under public/, or an emoji when there's no logo. */
  logo?: string;
  emoji?: string;
  /** Optional link for the value. */
  url?: string;
};

// Exact representation of Akash Meruva's Resume
export const resume = {
  name: "Akash Meruva",
  role: "Software Development Engineer",
  company: "Autodesk",
  location: "Bangalore, India",
  summary:
    "Software Development Engineer at Autodesk building agentic AI: multi-agent systems that monitor, fix and run real infrastructure.",

  /** Short, personal about-me: the main hero text. The last sentence renders dimmer, with a soft glow. */
  about: [
    "Hey, I'm Akash.",
    "I love turning rough ideas into things people actually use.",
    "Give me a real problem and a tight deadline, and I'll probably ship it overnight.",
  ],

  /** Hero "Currently" widget: what I'm building now, shown like a now-playing card. */
  currently: {
    building: {
      title: "Pambi",
      subtitle: "Voice-first AI assistant · PambiLabs",
      logo: "/logos/pambilabs.svg",
      url: "https://www.pambilabs.com/",
    },
    /** Mirrors my LinkedIn headline. */
    rows: [
      { label: "Role", value: "SDE-1 @ Autodesk", logo: "/logos/autodesk.png" },
      { label: "Mentor", value: "GSoC @ Mifos", logo: "/logos/gsoc.png" },
      {
        label: "Wins",
        value: "6x hackathon winner",
        emoji: "🏆",
        url: "#wins",
      },
    ] as StatusRow[],
  },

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
        "Built SAOMA, an agent that keeps 15+ build servers healthy on its own.",
        "Built StoreboxAI, a 10-agent Slack assistant that cut daily monitoring from 6 hours to 1.",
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
      caption: "Sahayak & UCXP, 2nd of 220+ teams.",
      date: "Jul 2026",
      badge: "Runner-up",
      image: "/posts/sarvam.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7488923920335560704/",
    },
    {
      title: "Won Smart India Hackathon 2024",
      caption: "Out of ~88,000 teams, a first for SRM AP.",
      date: "Dec 2024",
      badge: "Winner",
      image: "/posts/sih-2024.jpg",
      url: "https://www.linkedin.com/feed/update/urn:li:activity:7274431387351359488/",
    },
    {
      title: "Won CoinDCX Unfold 2023",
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
