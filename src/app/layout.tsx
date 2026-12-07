import type { Metadata, Viewport } from "next";
import { EB_Garamond, Geist_Mono, Inter_Tight } from "next/font/google";
import { resume } from "@/content/site";
import "./globals.css";

const sans = Inter_Tight({ variable: "--font-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });
const serif = EB_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const title = `${resume.name} · ${resume.role}`;
const description = `${resume.name} — ${resume.role} at ${resume.company}. ${resume.summary}`;

export const viewport: Viewport = {
  themeColor: "#000000",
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${sans.variable} ${mono.variable} ${serif.variable} bg-black font-sans text-white/80 antialiased selection:bg-white/20 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
