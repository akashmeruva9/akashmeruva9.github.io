import { resume, type Job, type MarginNote, type Segment } from "@/content/site";
import { ArrowIcon, Clock, CopyEmail, ThemeToggle, Ticks } from "@/components/ui";

/* eslint-disable @next/next/no-img-element -- static export with unoptimized images */

const { contact } = resume;

/** Prefix a public/ path with the GitHub Pages base path, if any. */
const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const external = { target: "_blank", rel: "noreferrer" } as const;

/** Curved hand-drawn arrow pointing at the column. */
function NoteArrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 30"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`mt-3 h-[30px] w-[48px] shrink-0 ${flip ? "-scale-x-100" : ""}`}
    >
      <path d="M3 26C9 13 22 6 43 9" />
      <path d="M36 4l7 5-6 6" />
    </svg>
  );
}

/** A handwritten note in the margin beside a section (hidden below 1300px). */
function Note({ note, side, top = "top-0" }: { note: MarginNote; side: "left" | "right"; top?: string }) {
  return (
    <aside aria-hidden className={`note note-${side} ${top}`}>
      <div className={side === "right" ? "text-left" : ""}>
        <p className="text-[19px] leading-tight">{note.title}</p>
        <p className="mt-1.5 text-[17px] leading-snug opacity-90">{note.body}</p>
      </div>
      <NoteArrow flip={side === "right"} />
    </aside>
  );
}

/** One intro paragraph: plain text, with named places shown as logo + underlined link. */
function IntroLine({ parts }: { parts: Segment[] }) {
  return (
    <p>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <a key={i} href={part.url} {...external} className="mention">
            {part.logo && <img src={asset(part.logo)} alt="" />}
            {part.label}
          </a>
        ),
      )}
    </p>
  );
}

/** Section heading with an optional quiet label on the right. */
function SectionHead({ title, aside, sub }: { title: string; aside?: React.ReactNode; sub?: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <h2 className="font-display text-[22px] font-semibold tracking-[-0.02em] text-fg">{title}</h2>
        {sub && <p className="mt-1 text-[14px] text-muted">{sub}</p>}
      </div>
      {aside && <div className="shrink-0 pt-1.5 text-[13px] text-muted">{aside}</div>}
    </div>
  );
}

/** Square thumbnail: a logo, or a monogram when there is none. */
function Thumb({ logo, mark }: { logo?: string; mark: string }) {
  return (
    <span className="grid h-[72px] w-[72px] shrink-0 place-items-center overflow-hidden bg-card">
      {logo ? (
        <img src={asset(logo)} alt="" className="h-9 w-9 object-contain" />
      ) : (
        <span className="font-display text-[26px] font-semibold text-muted">{mark}</span>
      )}
    </span>
  );
}

/** Small rounded logo for an experience entry, or a monogram. */
function Logo({ logo, mark }: { logo?: string; mark: string }) {
  return (
    <span className="mt-0.5 grid h-7 w-7 place-items-center overflow-hidden rounded-md bg-card">
      {logo ? (
        <img src={asset(logo)} alt="" className="h-full w-full object-contain" />
      ) : (
        <span className="font-display text-[14px] font-semibold text-muted">{mark}</span>
      )}
    </span>
  );
}

/** "Jan 2025 – Jun 2025" → "Jan – Jun 2025" when both ends share a year. */
function shortPeriod(period: string) {
  const [from, to] = period.split(" – ");
  const fy = from?.split(" ")[1];
  const ty = to?.split(" ")[1];
  return fy && fy === ty ? `${from.split(" ")[0]} – ${to}` : period;
}

/**
 * Roles at the same company, newest first, become one entry so the company is named once.
 * The entry's span runs from the oldest role's start to the newest role's end.
 */
function groupByCompany(jobs: Job[]) {
  const orgs: { company: string; logo?: string; mark: string; roles: Job[]; span: string }[] = [];
  for (const job of jobs) {
    const org = orgs.find((o) => o.company === job.company);
    if (org) org.roles.push(job);
    else orgs.push({ company: job.company, logo: job.logo, mark: job.mark, roles: [job], span: "" });
  }
  for (const org of orgs) {
    const newest = org.roles[0].period.split(" – ")[1];
    const oldest = org.roles[org.roles.length - 1].period.split(" – ")[0];
    org.span = shortPeriod(`${oldest} – ${newest}`);
  }
  return orgs;
}

export default function Home() {
  const n = resume.notes;
  const socials = [
    { label: "LinkedIn", url: contact.linkedin.url },
    { label: "GitHub", url: contact.github.url },
  ];

  return (
    <div className="overflow-x-clip px-5 sm:px-8">
      <main id="top" className="column pb-10">
        {/* ── Top bar: city and local time, theme switch ── */}
        <header className="flex items-center justify-between pt-10 pb-8 text-[13px] text-muted">
          <p className="flex items-center gap-2">
            {resume.city}
            <span className="text-faint">/</span>
            <Clock timeZone={resume.timeZone} />
          </p>
          <ThemeToggle />
        </header>

        {/* ── Hero ── */}
        <section className="relative">
          <Note note={n.hero} side="left" top="top-2" />
          <div className="rise flex items-end justify-between gap-4">
            <img
              src={asset("/me.jpg")}
              alt={resume.name}
              className="portrait h-[120px] w-[120px] rounded-2xl object-cover"
            />
            <div className="flex flex-col items-end gap-3">
              <p className="hidden text-right text-[12px] leading-snug text-muted sm:block">
                {resume.status[0]}
                <br />
                {resume.status[1]}
              </p>
              <a href="#contact" className="ticked">
                <Ticks />
                Send message
                <ArrowIcon />
              </a>
            </div>
          </div>

          <h1
            className="rise mt-7 font-display text-[40px] leading-[1.05] font-semibold tracking-[-0.045em] text-fg sm:text-[44px]"
            style={{ animationDelay: "0.08s" }}
          >
            {resume.name}
          </h1>
          <p className="rise mt-2 text-[20px] tracking-[-0.01em] text-muted sm:text-[22px]" style={{ animationDelay: "0.14s" }}>
            {resume.headline}
          </p>

          <div className="relative">
            <Note note={n.intro} side="right" top="top-6" />
            <div
              className="rise mt-7 space-y-4 text-[16px] leading-[1.6] text-fg2"
              style={{ animationDelay: "0.2s" }}
            >
              {resume.intro.map((parts, i) => (
                <IntroLine key={i} parts={parts} />
              ))}
            </div>
          </div>
        </section>

        {/* ── Projects ── */}
        <section id="projects" className="divider relative mt-9 scroll-mt-8 pt-9">
          <Note note={n.projects} side="left" top="top-9" />
          <SectionHead title="Built and shipped" aside="Side projects" />
          <ul className="mt-5 space-y-2">
            {resume.projects.map((p) => {
              const primary = p.links.find((l) => l.label === "Live" || l.label === "Website") ?? p.links[0];
              const rest = p.links.filter((l) => l !== primary);
              return (
                <li key={p.title} className="flex gap-4 py-2">
                  <Thumb logo={p.logo} mark={p.title[0]} />
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[16px] font-medium text-fg">{p.title}</h3>
                    <p className="mt-0.5 text-[15px] leading-snug text-fg2">{p.summary}</p>
                    <p className="mt-1.5 text-[13px] text-muted">
                      {p.tags.join(" · ")}
                      {rest.map((l) => (
                        <a key={l.label} href={l.url} {...external} className="ml-3 underline decoration-faint underline-offset-2 hover:text-fg">
                          {l.label}
                        </a>
                      ))}
                    </p>
                  </div>
                  {primary && (
                    <a
                      href={primary.url}
                      {...external}
                      aria-label={`${p.title}: ${primary.label}`}
                      className="ticked h-9 w-9 shrink-0 justify-center self-center !p-0"
                    >
                      <Ticks />
                      <ArrowIcon className="h-3.5 w-3.5" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </section>

        {/* ── Experience ── */}
        <section id="work" className="divider relative mt-9 scroll-mt-8 pt-9">
          <SectionHead title="Where I've worked" />
          <ol className="mt-6 space-y-7">
            {groupByCompany(resume.experience).map((org) => (
              <li key={org.company} className="grid grid-cols-[28px_1fr] gap-x-3.5">
                <Logo logo={org.logo} mark={org.mark} />
                <div className="min-w-0">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[16px] leading-7 font-medium text-fg">{org.company}</h3>
                    <p className="shrink-0 text-[13px] text-muted tabular-nums">{org.span}</p>
                  </div>
                  <div className="mt-1.5 space-y-3.5">
                    {org.roles.map((job) => (
                      <div key={job.role + job.period}>
                        <div className="flex items-baseline justify-between gap-4">
                          <p className="text-[14.5px] text-fg2">{job.role}</p>
                          {org.roles.length > 1 && (
                            <p className="shrink-0 text-[12.5px] text-faint tabular-nums">{shortPeriod(job.period)}</p>
                          )}
                        </div>
                        <ul className="mt-1 space-y-0.5">
                          {job.points.map((pt) => (
                            <li key={pt} className="text-[14px] leading-[1.55] text-muted">
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Wins: photo cards, each opening its LinkedIn post ── */}
        <section id="wins" className="divider relative mt-9 scroll-mt-8 pt-9">
          <Note note={n.wins} side="right" top="top-9" />
          <SectionHead
            title="Wins along the way"
            sub="Six hackathon wins. A few of the stories."
            aside={
              <a href={contact.linkedin.url} {...external} className="ticked">
                <Ticks />
                All posts
                <ArrowIcon />
              </a>
            }
          />
          <div className="mt-6 grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2">
            {resume.achievements.map((win) => (
              <a key={win.url} href={win.url} {...external} className="group block">
                <div className="aspect-[4/3] overflow-hidden bg-card">
                  {win.image && (
                    <img
                      src={asset(win.image)}
                      alt=""
                      loading="lazy"
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        win.fit === "contain" ? "object-contain" : "object-cover"
                      } ${win.focus === "bottom" ? "object-bottom" : win.focus === "top" ? "object-top" : ""}`}
                    />
                  )}
                </div>
                <h3 className="mt-3 flex items-start gap-2 text-[15px] leading-snug font-medium text-fg">
                  {win.logo && (
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded bg-white p-0.5">
                      <img src={asset(win.logo)} alt="" className="h-full w-full object-contain" />
                    </span>
                  )}
                  {win.title}
                </h3>
                <p className="mt-1 text-[13px] text-muted">
                  {win.badge ? `${win.badge} · ` : ""}
                  {win.date}
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="divider relative mt-9 scroll-mt-8 pt-9">
          <Note note={n.contact} side="left" top="top-9" />
          <SectionHead title="Building something?" />
          <p className="mt-2 text-[16px] leading-[1.6] text-fg2">
            If it&apos;s a real problem and you care about getting it right, I&apos;d love to hear about it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <CopyEmail email={contact.email} />
          </div>
          <div className="mt-3 flex flex-wrap gap-3">
            {socials.map((s) => (
              <a key={s.label} href={s.url} {...external} className="ticked">
                <Ticks />
                {s.label}
              </a>
            ))}
          </div>
        </section>

        <footer className="divider mt-10 flex flex-wrap items-center justify-between gap-2 pt-5 text-[13px] text-muted">
          <span>
            © {new Date().getFullYear()} {resume.name}
          </span>
          <span className="max-sm:hidden">Designed and coded by me.</span>
          <a href="#top" className="underline decoration-faint underline-offset-2 hover:text-fg">
            Back to top
          </a>
        </footer>
      </main>
    </div>
  );
}
