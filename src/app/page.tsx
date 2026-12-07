import { resume } from "@/content/site";
import { ArrowIcon, CopyEmail, EmailCard, GitHubIcon, LinkedInIcon } from "@/components/ui";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images */

const { contact } = resume;

/** Prefix a public/ path with the GitHub Pages base path, if any. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** Glossy tile showing a logo image, or a serif monogram when there is none. */
function LogoTile({ logo, mark, size = "h-11 w-11" }: { logo?: string; mark: string; size?: string }) {
  if (logo) {
    return (
      <span className={`tile ${size} shrink-0 overflow-hidden !bg-none p-0`}>
        <img src={asset(logo)} alt="" className="h-full w-full object-cover" />
      </span>
    );
  }
  return <span className={`tile ${size} shrink-0 font-serif text-[20px]`}>{mark}</span>;
}

/** Small italic serif label that opens each cell. */
function Label({ children }: { children: React.ReactNode }) {
  return <h2 className="font-serif text-[19px] italic text-white/55">{children}</h2>;
}

function Socials() {
  const items = [
    { href: contact.github.url, label: "GitHub", icon: <GitHubIcon /> },
    { href: contact.linkedin.url, label: "LinkedIn", icon: <LinkedInIcon /> },
  ];
  return (
    <div className="flex gap-2.5">
      {items.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target={s.href.startsWith("http") ? "_blank" : undefined}
          rel="noreferrer"
          aria-label={s.label}
          className="tile h-10 w-10 transition-colors hover:text-white"
        >
          {s.icon}
        </a>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="grid-bg min-h-screen">
      {/* ── Top bar ── */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
        <div className="frame mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <nav className="flex rounded-[10px] border border-white/10 bg-white/[0.04] p-0.5 text-[13px]">
            <a href="#projects" className="rounded-[8px] px-2.5 py-1 text-white/55 transition-colors hover:bg-white/10 hover:text-white">
              Projects
            </a>
            <a href="#work" className="rounded-[8px] px-2.5 py-1 text-white/55 transition-colors hover:bg-white/10 hover:text-white">
              Work
            </a>
            <a href="#wins" className="rounded-[8px] px-2.5 py-1 text-white/55 transition-colors hover:bg-white/10 hover:text-white">
              Wins
            </a>
          </nav>
          <a href="#top" className="absolute left-1/2 -translate-x-1/2 text-[17px] tracking-tight text-white max-sm:hidden">
            {resume.name}
          </a>
          <a href="#contact" className="btn-light !px-3 !py-1.5 !text-[13px]">
            Let&apos;s chat
          </a>
        </div>
      </header>

      <main id="top" className="frame mx-auto max-w-[1200px]">
        {/* ── Hero: avatar + about-me left, "Currently" widget right ── */}
        <section className="cell spotlight grid items-center gap-12 px-5 pt-24 pb-14 sm:px-10 sm:pt-32 sm:pb-16 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="reveal mb-7 flex items-center gap-3.5">
              <span className="avatar">
                <img src={asset("/me.jpg")} alt={resume.name} className="h-full w-full rounded-full object-cover" />
              </span>
              <div className="leading-tight">
                <p className="text-[15px] text-white">{resume.name}</p>
                <p className="text-[13px] text-white/45">AI engineer · Bangalore</p>
              </div>
            </div>
            <h1 className="mt-2 max-w-[36rem] font-serif text-[32px] leading-[1.2] tracking-[-0.005em] text-white sm:text-[40px]">
              {resume.about.map((line, i) => (
                <span
                  key={line}
                  className={`reveal ${i === resume.about.length - 1 ? "glow-text" : ""}`}
                  style={{ animationDelay: `${0.15 + i * 0.18}s` }}
                >
                  {line}{" "}
                </span>
              ))}
            </h1>
            <div className="reveal mt-9 flex flex-wrap items-center gap-3" style={{ animationDelay: "0.8s" }}>
              <CopyEmail email={contact.email} variant="light" />
              <Socials />
            </div>
          </div>

          <aside className="reveal console" style={{ animationDelay: "0.5s" }} aria-label="What I'm up to right now">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">Currently</span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#7ee0a1]">
                <span className="pulse-dot !h-1.5 !w-1.5" />
                live
              </span>
            </div>

            {/* Now building, styled like a now-playing track */}
            <a
              href={resume.currently.building.url}
              target="_blank"
              rel="noreferrer"
              className="group block border-b border-white/10 px-5 py-5 transition-colors hover:bg-white/[0.03]"
            >
              <div className="flex items-center gap-4">
                <span className="relative">
                  <LogoTile logo={resume.currently.building.logo} mark="P" size="h-14 w-14" />
                  <span className="absolute -bottom-1 -right-1 grid h-5 w-5 place-items-center rounded-full bg-[#7ee0a1] text-[9px] text-black">
                    ▶
                  </span>
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">Building</p>
                  <p className="font-serif text-[26px] leading-tight text-white">{resume.currently.building.title}</p>
                  <p className="truncate text-[13px] text-white/50">{resume.currently.building.subtitle}</p>
                </div>
                <span className="eq" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-white/10">
                <div className="progress h-full rounded-full bg-white/80" />
              </div>
              <div className="mt-1.5 flex justify-between font-mono text-[10px] text-white/30">
                <span>idea</span>
                <span>shipping</span>
              </div>
            </a>

            <ul className="divide-y divide-white/[0.06] px-5 py-1.5">
              {resume.currently.rows.map((r, i) => {
                const inner = (
                  <>
                    <span className="grid h-8 w-8 shrink-0 place-items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] text-[15px]">
                      {r.logo ? <img src={asset(r.logo)} alt="" className="h-full w-full object-cover" /> : r.emoji}
                    </span>
                    <span className="w-[76px] shrink-0 text-[13px] text-white/40">{r.label}</span>
                    <span className="min-w-0 flex-1 truncate text-[14px] text-white/85">{r.value}</span>
                    {r.url && <ArrowIcon className="h-3 w-3 text-white/35" />}
                  </>
                );
                return (
                  <li key={r.label} className="log-line" style={{ animationDelay: `${0.9 + i * 0.15}s` }}>
                    {r.url ? (
                      <a
                        href={r.url}
                        {...(r.url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                        className="flex items-center gap-3 py-3 hover:text-white"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="flex items-center gap-3 py-3">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </aside>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="cell scroll-mt-14">
          <div className="px-5 pt-12 sm:px-10">
            <Label>Ideas I turned into products</Label>
          </div>
          <div className="mt-6 grid border-t border-white/10 md:grid-cols-3">
            {resume.projects.map((p, i) => (
              <article
                key={p.title}
                className={`group flex flex-col px-5 py-8 transition-colors hover:bg-white/[0.025] sm:px-8 ${i < resume.projects.length - 1 ? "border-b border-white/10 md:border-b-0 md:border-r" : ""}`}
              >
                <div className="flex items-center gap-3">
                  <LogoTile logo={p.logo} mark={p.title[0]} size="h-10 w-10" />
                  <h3 className="font-serif text-[28px] leading-tight text-white">{p.title}</h3>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-white/55">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {p.links.map((l) => (
                    <a key={l.label} href={l.url} target="_blank" rel="noreferrer" className="btn-dark !px-2.5 !py-1 !text-[13px]">
                      {l.label}
                      <ArrowIcon className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Experience ── */}
        <section id="work" className="cell scroll-mt-14 px-5 py-12 sm:px-10">
          <Label>Where I&apos;ve worked</Label>
          <ol className="mt-6">
            {resume.experience.map((job) => (
              <li key={job.role + job.period} className="border-b border-white/10 py-6 last:border-b-0 last:pb-0">
                <div className="flex items-start gap-4">
                  <LogoTile logo={job.logo} mark={job.mark} />
                  <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <div>
                      <h3 className="text-[16px] text-white">{job.role}</h3>
                      <p className="text-[14px] text-white/50">at {job.company}</p>
                    </div>
                    <p className="text-[14px] text-white/45 sm:text-right">
                      {job.period}
                      <span className="block text-[12px] text-white/35">{job.location}</span>
                    </p>
                  </div>
                </div>
                <ul className="mt-3 space-y-1.5 pl-0 sm:pl-[60px]">
                  {job.points.map((p) => (
                    <li key={p} className="relative pl-4 text-[15px] leading-[1.6] text-white/60">
                      <span className="absolute left-0 top-[0.7em] h-1 w-1 rounded-full bg-white/35" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Wins: hackathon wins in the same bordered grid as Projects; each links to its LinkedIn post ── */}
        <section id="wins" className="cell scroll-mt-14">
          <div className="px-5 pt-12 sm:px-10">
            <Label>Wins along the way</Label>
            <p className="mt-2 text-[15px] text-white/55">6x hackathon winner. Each one links to the story on LinkedIn.</p>
          </div>
          <div className="mt-6 grid border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {resume.achievements.map((win, i) => (
              <a
                key={win.url}
                href={win.url}
                target="_blank"
                rel="noreferrer"
                className={`group flex flex-col px-5 py-6 transition-colors hover:bg-white/[0.025] sm:px-6 ${
                  i < resume.achievements.length - 1 ? "border-b border-white/10 lg:border-b-0 lg:border-r" : ""
                } ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 2 ? "sm:border-b lg:border-b-0" : "sm:border-b-0"}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[10px] border border-white/10 bg-[#111]">
                  {win.image && (
                    <img
                      src={asset(win.image)}
                      alt={win.title}
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        win.fit === "contain" ? "object-contain" : "object-cover"
                      } ${win.focus === "bottom" ? "object-bottom" : win.focus === "top" ? "object-top" : ""}`}
                    />
                  )}
                </div>
                <p className="mt-4 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white/40">
                  {win.date}
                  {win.badge && (
                    <>
                      <span className="h-1 w-1 rounded-full bg-white/25" />
                      <span className="text-white/65">{win.badge}</span>
                    </>
                  )}
                </p>
                <h3 className="mt-1.5 font-serif text-[21px] leading-snug text-white">{win.title}</h3>
                <p className="mt-1 text-[14px] leading-[1.55] text-white/50">{win.caption}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[12px] text-white/40 transition-colors group-hover:text-white">
                  <LinkedInIcon className="h-3 w-3" />
                  LinkedIn post
                  <ArrowIcon className="h-3 w-3" />
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* ── Connect: heading left, three slim contact rows right ── */}
        <section id="contact" className="cell scroll-mt-14 grid items-center gap-8 px-5 py-14 sm:px-10 md:grid-cols-[1fr_minmax(0,400px)]">
          <div>
            <Label>Let&apos;s connect</Label>
            <h2 className="mt-3 font-serif text-[34px] leading-[1.1] text-white sm:text-[42px]">
              Got an idea worth <span className="glow-text">building?</span>
            </h2>
            <p className="mt-3 text-[15px] text-white/55">Say hi and tell me what you&apos;re working on.</p>
          </div>

          <div className="space-y-2.5">
            <EmailCard email={contact.email} />
            {[
              { label: "LinkedIn", value: "Akash Meruva", url: contact.linkedin.url, icon: <LinkedInIcon className="h-4 w-4" /> },
              { label: "GitHub", value: `@${contact.github.username}`, url: contact.github.url, icon: <GitHubIcon className="h-4 w-4" /> },
            ].map((c) => (
              <a key={c.label} href={c.url} target="_blank" rel="noreferrer" className="connect-row group">
                <span className="tile h-9 w-9 shrink-0">{c.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] text-white/40">{c.label}</span>
                  <span className="block truncate text-[14px] text-white">{c.value}</span>
                </span>
                <ArrowIcon className="h-3.5 w-3.5 shrink-0 text-white/40 transition-colors group-hover:text-white" />
              </a>
            ))}
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 px-5 py-6 font-mono text-[11px] uppercase tracking-[0.16em] text-white/30 sm:flex-row sm:px-10">
          <span>© {new Date().getFullYear()} {resume.name}</span>
          <span>Designed &amp; coded by me, one commit at a time</span>
        </footer>
      </main>
    </div>
  );
}
