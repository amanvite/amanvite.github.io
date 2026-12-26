import { useState, type CSSProperties } from 'react';
import { PROFILE, STACK, PROJECTS, EDUCATION } from '../data';
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
  ResumeIcon,
  ArrowUpRightIcon,
  CopyIcon,
  CheckIcon,
  TechBadgeIcon,
  CollapseIcon,
} from '../components/Icons';

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

const STACK_COLORS: Record<string, { color: string; fg?: string }> = {
  ts: { color: '#3178C6' },
  js: { color: '#D97706' },
  kotlin: { color: '#7F52FF' },
  html: { color: '#E34F26' },
  css: { color: '#2563EB' },
  react: { color: '#0EA5E9' },
  vite: { color: '#8B5CF6' },
  tailwind: { color: '#06B6D4' },
  dom: { color: '#F97316' },
  prism: { color: '#EC4899' },
  expo: { color: 'var(--ui-ink)', fg: 'var(--ui-bg)' },
  node: { color: '#16A34A' },
  express: { color: 'var(--ui-ink)', fg: 'var(--ui-bg)' },
  socket: { color: '#6366F1' },
  api: { color: '#14B8A6' },
  mongo: { color: '#10B981' },
  mongoose: { color: '#DC2626' },
  storage: { color: '#D97706' },
  git: { color: '#F05032' },
  github: { color: 'var(--ui-ink)', fg: 'var(--ui-bg)' },
  vercel: { color: 'var(--ui-ink)', fg: 'var(--ui-bg)' },
  ghpages: { color: '#3B82F6' },
};

function getDisplayHost(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default function Home({
  onOpenProjects,
}: {
  onOpenProjects: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [eduExpanded, setEduExpanded] = useState(true);

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col">
      <main className="w-full flex-1 max-w-[760px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-20 space-y-16 sm:space-y-20">
        {/* Intro & Links */}
        <section>
          <p className="text-[15px] sm:text-[17px] ui-text leading-[1.8] max-w-2xl mb-7">
            I&apos;m <span className="ui-ink font-semibold">{PROFILE.name}</span>,
            also known online as{' '}
            <span className="ui-ink font-medium">@{PROFILE.handle}</span> on
            GitHub, LinkedIn, and Instagram. A full-stack MERN and TypeScript
            developer focused on building fast, reliable web and mobile
            applications.
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.resumeUrl}
              download="Aman_Verma_Resume.pdf"
              className="h-9 px-3.5 rounded-lg ui-btn-primary inline-flex items-center gap-2 text-xs font-medium transition-opacity"
            >
              <ResumeIcon className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <button
              onClick={copyEmail}
              className="h-9 px-3.5 rounded-lg border ui-border ui-surface ui-surface-hover inline-flex items-center gap-2 text-xs font-medium ui-ink transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Email copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5 ui-muted" />
                  <span>Copy email</span>
                </>
              )}
            </button>

            <span className="hidden sm:block h-4 w-px bg-zinc-200 dark:bg-zinc-800 mx-1" />

            <div className="flex items-center gap-1.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border ui-border ui-surface ui-surface-hover flex items-center justify-center ui-text hover:opacity-90 transition-colors"
                title="GitHub"
                aria-label="GitHub"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border ui-border ui-surface ui-surface-hover flex items-center justify-center ui-text hover:opacity-90 transition-colors"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border ui-border ui-surface ui-surface-hover flex items-center justify-center ui-text hover:opacity-90 transition-colors"
                title="Instagram"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.youtube}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg border ui-border ui-surface ui-surface-hover flex items-center justify-center ui-text hover:opacity-90 transition-colors"
                title="YouTube"
                aria-label="YouTube"
              >
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        <section>
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-3xl sm:text-[34px] leading-none ui-ink ui-hand select-none">
              Selected Projects
            </h2>
            <button
              onClick={onOpenProjects}
              className="inline-flex items-center gap-1 text-xs font-medium ui-muted hover:opacity-80 transition-opacity cursor-pointer"
            >
              <span>All projects</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FEATURED_PROJECTS.map((project) => (
              <a
                key={project.id}
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="group ui-card ui-card-interactive rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 text-[11px] ui-mono ui-muted truncate">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span className="truncate">
                        {getDisplayHost(project.link)}
                      </span>
                    </span>
                    <ArrowUpRightIcon className="w-4 h-4 ui-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </div>

                  <h3 className="text-base font-semibold ui-ink tracking-tight mb-2">
                    {project.title}
                  </h3>

                  <p className="text-[13px] ui-text leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3.5 border-t ui-border">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md ui-pill text-[11px] ui-mono ui-text"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section>
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-3xl sm:text-[34px] leading-none ui-ink ui-hand select-none">
              Stack
            </h2>
          </div>

          <div className="rounded-2xl border ui-border overflow-hidden ui-bg">
            {STACK.map((row) => (
              <div
                key={row.num}
                className="grid grid-cols-1 sm:grid-cols-[150px_1fr] items-start sm:items-center gap-2.5 sm:gap-4 px-5 py-4 border-b ui-border last:border-b-0"
              >
                <span className="text-xs font-medium ui-muted">
                  {row.category}
                </span>

                <div className="flex flex-wrap items-center gap-1.5">
                  {row.items.map((item) => {
                    const token = STACK_COLORS[item.icon] ?? {
                      color: 'var(--ui-ink)',
                    };
                    return (
                      <span
                        key={item.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border ui-border ui-surface ui-surface-hover text-xs font-medium ui-ink transition-colors"
                      >
                        <span
                          className="ui-stack-icon inline-flex items-center shrink-0"
                          style={
                            {
                              '--stack-accent': token.color,
                              '--stack-fg': token.fg ?? '#ffffff',
                            } as CSSProperties
                          }
                        >
                          <TechBadgeIcon type={item.icon} />
                        </span>
                        <span>{item.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section>
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-3xl sm:text-[34px] leading-none ui-ink ui-hand select-none">
              Education
            </h2>
          </div>

          <div className="rounded-2xl border ui-border ui-bg overflow-hidden">
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="px-5 sm:px-6 py-6 border-b ui-border last:border-b-0"
              >
                <div className="flex gap-3.5">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-8 h-8 rounded-lg border ui-border ui-surface flex items-center justify-center ui-muted">
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                    </div>
                    {eduExpanded && (
                      <div className="w-3.5 flex-1 border-l border-b ui-border rounded-bl-lg ml-3.5 mt-1 mb-2.5" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div
                      onClick={() => setEduExpanded((prev) => !prev)}
                      className="flex items-start sm:items-center justify-between gap-2 cursor-pointer select-none group"
                    >
                      <h3 className="text-[15px] font-semibold ui-ink group-hover:opacity-80 transition-opacity">
                        {edu.institution}
                      </h3>
                      <div className="flex items-center gap-2 text-xs ui-muted shrink-0">
                        <span>{edu.location}</span>
                        <CollapseIcon className="w-3.5 h-3.5 ui-muted" />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs ui-muted mt-1">
                      <span>{edu.period}</span>
                      <span className="h-3 w-px ui-divider" />
                      <span>{edu.degreeShort}</span>
                      <span className="h-3 w-px ui-divider" />
                      <span>{edu.field}</span>
                    </div>

                    {eduExpanded && (
                      <div className="mt-3.5 space-y-3.5">
                        <div className="flex items-start gap-2.5 text-[13.5px] ui-ink">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2 shrink-0" />
                          <span>{edu.summary}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {edu.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-0.5 rounded-full border ui-border ui-surface text-[11px] ui-text ui-mono"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-[760px] mx-auto px-5 sm:px-6 py-8 border-t ui-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs ui-muted">
        <span className="ui-mono text-[11px]">
          © {new Date().getFullYear()} {PROFILE.name}
        </span>

        <nav className="flex flex-wrap items-center gap-5 ui-text">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:opacity-75 transition-opacity cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={onOpenProjects}
            className="hover:opacity-75 transition-opacity cursor-pointer"
          >
            Projects
          </button>
          <a
            href={PROFILE.resumeUrl}
            download="Aman_Verma_Resume.pdf"
            className="hover:opacity-75 transition-opacity"
          >
            Resume
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:opacity-75 transition-opacity"
          >
            GitHub
          </a>
        </nav>
      </footer>
    </div>
  );
}