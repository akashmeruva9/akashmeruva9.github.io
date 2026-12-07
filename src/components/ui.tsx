"use client";

import { useState } from "react";

type IconProps = { className?: string };

export function GitHubIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function MailIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function ArrowIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className={className}>
      <path d="M5 11 11 5M6 5h5v5" />
    </svg>
  );
}

/**
 * Shows my email address; clicking copies it, with a short "Copied" confirmation.
 * "light" is the primary (white) style used in the hero and closing; "dark" is the quiet style.
 */
export function CopyEmail({ email, variant = "dark" }: { email: string; variant?: "light" | "dark" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard can be blocked (e.g. insecure context); the address is visible on the button anyway.
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  const light = variant === "light";
  return (
    <button
      type="button"
      onClick={copy}
      className={`${light ? "btn-light" : "btn-dark"} max-w-full`}
      aria-label={`Copy email address ${email}`}
      title="Click to copy"
    >
      <MailIcon className="h-4 w-4 shrink-0" />
      <span className="truncate select-all">{email}</span>
      <span className={`shrink-0 text-[12px] ${light ? "text-black/45" : "text-white/45"}`}>
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}

/** Slim "connect" row for email: shows the address and copies it on click. */
export function EmailCard({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button type="button" onClick={copy} className="connect-row group w-full text-left" aria-label={`Copy email address ${email}`}>
      <span className="tile h-9 w-9 shrink-0">
        <MailIcon className="h-4 w-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[11px] text-white/40">Email</span>
        <span className="block truncate text-[14px] text-white">{email}</span>
      </span>
      <span className="shrink-0 text-[12px] text-white/40 transition-colors group-hover:text-white">
        {copied ? "Copied ✓" : "Copy"}
      </span>
    </button>
  );
}
