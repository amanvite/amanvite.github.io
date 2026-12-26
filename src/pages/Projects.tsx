import { useState } from 'react';
import { PROJECTS, UTILITY_PACKAGES, PROFILE } from '../data';
import {
  ArrowUpRightIcon,
  TerminalIcon,
  GithubIcon,
} from '../components/Icons';

const FILTERS = ['All', 'TypeScript', 'JavaScript', 'React', 'Node.js', 'Kotlin'];

function getDisplayHost(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default function Projects({
  onOpenHome,
}: {
  onOpenHome: () => void;
}) {
  const [activeFilter, setActiveFilter] = useState('All');

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.tech.includes(activeFilter));

  return (
    <div className="w-full flex-1 flex flex-col">
      <main className="w-full flex-1 max-w-[760px] mx-auto px-5 sm:px-6 pt-10 sm:pt-14 pb-20 space-y-14">
        {/* Header & Filter Strip */}
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
            <div className="flex items-baseline gap-3">
              <h1 className="text-4xl sm:text-[42px] leading-none ui-ink ui-hand select-none">
                Projects
              </h1>
              <span className="text-xs ui-mono ui-muted">
                {visibleProjects.length} / {PROJECTS.length}
              </span>
            </div>

            <a
              href={`${PROFILE.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border ui-border ui-surface ui-surface-hover text-xs ui-mono ui-ink transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>@{PROFILE.handle}</span>
              <ArrowUpRightIcon className="w-3 h-3 ui-muted" />
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1 rounded-full text-xs transition-all cursor-pointer ${
                    active
                      ? 'ui-btn-primary font-medium'
                      : 'ui-surface ui-text border ui-border ui-surface-hover'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </section>

        {/* Sleek Project Cards */}
        <section className="space-y-3.5">
          {visibleProjects.map((project) => {
            const isLive = project.link !== project.githubUrl;
            const primaryLang = project.langBar[0];

            return (
              <article
                key={project.id}
                className="group ui-card ui-card-interactive rounded-2xl p-5 sm:p-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 group/title"
                    >
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          isLive ? 'bg-emerald-500' : 'bg-zinc-400'
                        }`}
                      />
                      <h2 className="text-base sm:text-[17px] font-semibold ui-ink tracking-tight group-hover/title:underline">
                        {project.title}
                      </h2>
                    </a>

                    <span className="px-2 py-0.5 rounded-md ui-pill text-[10px] ui-mono ui-muted uppercase tracking-wider">
                      {project.tag}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-lg border ui-border ui-surface ui-surface-hover flex items-center justify-center ui-text transition-colors"
                      title="View Source on GitHub"
                      aria-label={`${project.title} GitHub repository`}
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="h-8 px-3 rounded-lg border ui-border ui-surface ui-surface-hover inline-flex items-center gap-1.5 text-xs ui-mono ui-ink transition-colors"
                    >
                      <span className="max-w-[160px] truncate">
                        {isLive ? getDisplayHost(project.link) : 'Repository'}
                      </span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5 ui-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                    </a>
                  </div>
                </div>

                <p className="text-[13.5px] ui-text leading-relaxed mb-4 max-w-2xl">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t ui-border">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md ui-pill text-[11px] ui-mono ui-text"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {primaryLang && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] ui-mono ui-muted shrink-0">
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: primaryLang.color }}
                      />
                      <span>{primaryLang.name}</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </section>

        {/* Compact Utilities Grid */}
        <section>
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-3xl sm:text-[32px] leading-none ui-ink ui-hand select-none">
              Utilities
            </h2>
            <span className="text-xs ui-mono ui-muted">
              {UTILITY_PACKAGES.length} tools
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {UTILITY_PACKAGES.map((pkg) => (
              <a
                key={pkg.name}
                href={pkg.link}
                target="_blank"
                rel="noreferrer"
                className="group ui-card ui-card-interactive rounded-2xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2 min-w-0">
                      <TerminalIcon className="w-3.5 h-3.5 ui-muted shrink-0" />
                      <span className="text-sm font-semibold ui-ink ui-mono group-hover:underline truncate">
                        {pkg.name}
                      </span>
                    </div>
                    <ArrowUpRightIcon className="w-3.5 h-3.5 ui-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </div>

                  <p className="text-xs ui-text leading-relaxed mb-4">
                    {pkg.description}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t ui-border">
                  <div className="flex flex-wrap gap-1.5">
                    {pkg.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md ui-pill text-[10.5px] ui-mono ui-text"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="text-[10px] ui-mono ui-muted shrink-0">
                    {pkg.version}
                  </span>
                </div>
              </a>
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
            onClick={onOpenHome}
            className="hover:opacity-75 transition-opacity cursor-pointer"
          >
            Home
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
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