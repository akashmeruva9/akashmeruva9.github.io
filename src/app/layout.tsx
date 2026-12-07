import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Caveat, Inter } from "next/font/google";
import { resume } from "@/content/site";
import "./globals.css";

const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const sans = Inter({ variable: "--font-inter", subsets: ["latin"] });
const hand = Caveat({ variable: "--font-caveat", subsets: ["latin"] });

const title = `${resume.name} · ${resume.role}`;
const description = `${resume.name} — ${resume.role} at ${resume.company}. ${resume.summary}`;

export const viewport: Viewport = {
  themeColor: "#080808",
};

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Akash Meruva",
    "Software Development Engineer",
    "Autodesk",
    "Agentic AI",
    "LangGraph",
    "Multi-agent systems",
    "SAOMA",
    "StoreboxAI",
    "DNSQ",
    "PambiAI",
  ],
  authors: [{ name: resume.name }],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: resume.name,
    url: "https://akashmeruva.in",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

/**
 * Sets the theme before the first paint: the visitor's saved choice, else dark.
 * Runs synchronously while the HTML parses, so there is no light/dark flash.
 */
const themeScript = `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className={`${display.variable} ${sans.variable} ${hand.variable} bg-bg font-sans text-fg antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
