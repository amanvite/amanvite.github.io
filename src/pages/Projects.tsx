import { useState } from 'react';
import { PROJECTS, UTILITY_PACKAGES, PROFILE } from '../data';
import {
  ArrowUpRightIcon,
  TerminalIcon,
  GithubIcon,
  RepoIcon,
} from '../components/Icons';

const FILTERS = ['All', 'TypeScript', 'JavaScript', 'React', 'Node.js', 'Kotlin'];

function SearchIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function getDisplayHost(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export default function Projects({
  onOpenHome,
}: {
  onOpenHome: () => void;
}) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [query, setQuery] = useState('');

  const normalizedQuery = query.trim().toLowerCase();

  const visibleProjects = PROJECTS.filter((project) => {
    const matchesFilter =
      activeFilter === 'All' || project.tech.includes(activeFilter);
    const matchesQuery =
      !normalizedQuery ||
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery) ||
      project.tag.toLowerCase().includes(normalizedQuery) ||
      project.tech.some((t) => t.toLowerCase().includes(normalizedQuery));
    return matchesFilter && matchesQuery;
  });

  const visibleUtilities = UTILITY_PACKAGES.filter((pkg) => {
    if (!normalizedQuery) return true;
    return (
      pkg.name.toLowerCase().includes(normalizedQuery) ||
      pkg.description.toLowerCase().includes(normalizedQuery) ||
      pkg.tech.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });

  const resetFilters = () => {
    setActiveFilter('All');
    setQuery('');
  };

  return (
    <div className="w-full flex-1 flex flex-col pf-bg">
      <main className="w-full flex-1 max-w-[1040px] mx-auto px-4 sm:px-8 py-10 sm:py-14">
        {/* Top Showcase Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <p
              className="text-[11px] uppercase tracking-[0.18em] pf-muted mb-2"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              Work &amp; Repositories
            </p>
            <div className="flex items-baseline gap-3">
              <h1 className="text-3xl sm:text-4xl font-bold pf-title tracking-tight">
                Projects
              </h1>
              <span
                className="text-xs pf-muted"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                {PROJECTS.length + UTILITY_PACKAGES.length} shipped
              </span>
            </div>
          </div>

          <a
            href={`${PROFILE.github}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border pf-border pf-subtle pf-hover text-xs font-mono pf-title transition-colors self-start sm:self-auto"
          >
            <GithubIcon className="w-4 h-4" />
            <span>github.com/{PROFILE.handle}</span>
            <ArrowUpRightIcon className="w-3.5 h-3.5 pf-muted" />
          </a>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-6 mb-8 border-b pf-border">
          <div className="flex flex-wrap items-center gap-1.5">
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-3 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                    active
                      ? 'pf-btn-primary font-semibold'
                      : 'pf-subtle pf-text border pf-border pf-hover'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-64">
            <SearchIcon className="w-3.5 h-3.5 pf-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border pf-border pf-card text-xs pf-title placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-zinc-400 dark:focus:ring-zinc-600 transition-all"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        {visibleProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            {visibleProjects.map((project, idx) => {
              const isLive = project.link !== project.githubUrl;

              return (
                <article
                  key={project.id}
                  className="group rounded-2xl border pf-border pf-card overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-sm"
                >
                  <div>
                    {/* Mini Browser / Repo Preview Strip */}
                    <div className="px-5 py-4 border-b pf-border pf-subtle pf-dots flex flex-col justify-between gap-5">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                          <span className="w-2 h-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        </div>

                        <a
                          href={project.link}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-0.5 rounded-md border pf-border pf-card text-[10.5px] font-mono pf-muted hover:opacity-80 truncate max-w-[220px]"
                        >
                          {getDisplayHost(project.link)}
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="text-[10px] px-2 py-0.5 rounded-md border pf-border pf-card pf-title font-medium uppercase tracking-wider"
                            style={{ fontFamily: '"JetBrains Mono", monospace' }}
                          >
                            {project.tag}
                          </span>
                          {project.featured && (
                            <span
                              className="text-[10px] px-2 py-0.5 rounded-md pf-pill pf-muted uppercase tracking-wider"
                              style={{ fontFamily: '"JetBrains Mono", monospace' }}
                            >
                              Featured
                            </span>
                          )}
                        </div>

                        <span
                          className="inline-flex items-center gap-1.5 text-[10.5px] pf-muted"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isLive ? 'bg-emerald-500' : 'bg-zinc-400'
                            }`}
                          />
                          <span>{isLive ? 'Live App' : 'Open Source'}</span>
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-6 pb-5">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className="inline-flex items-center gap-1.5 text-[11px] pf-muted"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          <RepoIcon className="w-3.5 h-3.5" />
                          <span>{project.repoName}</span>
                        </span>
                        <span
                          className="text-[11px] pf-muted"
                          style={{ fontFamily: '"JetBrains Mono", monospace' }}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 mb-2.5 group/title"
                      >
                        <h2 className="text-lg sm:text-xl font-bold pf-title group-hover/title:underline tracking-tight">
                          {project.title}
                        </h2>
                        <ArrowUpRightIcon className="w-4 h-4 pf-muted group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5 transition-transform" />
                      </a>

                      <p className="text-[13.5px] pf-text leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {project.notes && (
                        <p className="text-xs pf-muted leading-relaxed pl-3 border-l-2 pf-border mb-5">
                          {project.notes}
                        </p>
                      )}

                      {/* Language Breakdown Bar */}
                      {project.langBar.length > 0 && (
                        <div className="mb-5">
                          <div className="w-full h-1.5 rounded-full overflow-hidden flex pf-pill mb-2">
                            {project.langBar.map((lang) => (
                              <div
                                key={lang.name}
                                style={{
                                  width: `${lang.pct}%`,
                                  backgroundColor: lang.color,
                                }}
                                title={`${lang.name} ${lang.pct}%`}
                              />
                            ))}
                          </div>
                          <div
                            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10.5px] pf-muted"
                            style={{ fontFamily: '"JetBrains Mono", monospace' }}
                          >
                            {project.langBar.map((lang) => (
                              <span
                                key={lang.name}
                                className="inline-flex items-center gap-1.5"
                              >
                                <span
                                  className="w-2 h-2 rounded-full"
                                  style={{ backgroundColor: lang.color }}
                                />
                                <span>{lang.name}</span>
                                <span>{lang.pct}%</span>
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2.5 py-0.5 pf-pill pf-text rounded-md text-[11px] font-mono border pf-border"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Footer Actions */}
                  <div className="px-6 py-3.5 border-t pf-border pf-subtle flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono pf-text hover:underline"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Source code</span>
                    </a>

                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg pf-btn-primary text-xs font-medium transition-opacity"
                    >
                      <span>{isLive ? 'Launch app' : 'Open repo'}</span>
                      <ArrowUpRightIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border pf-border pf-subtle p-10 text-center mb-14">
            <p className="text-sm pf-title font-medium mb-1">
              No matching projects found
            </p>
            <p className="text-xs pf-muted mb-4">
              Try clearing your search or switching the technology filter.
            </p>
            <button
              onClick={resetFilters}
              className="px-3.5 py-1.5 rounded-lg pf-btn-primary text-xs font-medium cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* Compact Utilities & Packages Directory */}
        {visibleUtilities.length > 0 && (
          <section>
            <div className="flex items-baseline justify-between gap-4 mb-4">
              <div className="flex items-baseline gap-2.5">
                <h2 className="text-lg font-bold pf-title tracking-tight">
                  Utilities &amp; Tools
                </h2>
                <span
                  className="text-xs pf-muted"
                  style={{ fontFamily: '"JetBrains Mono", monospace' }}
                >
                  ({visibleUtilities.length})
                </span>
              </div>
              <span
                className="text-[11px] pf-muted hidden sm:inline"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                Lightweight Browser Tools
              </span>
            </div>

            <div className="rounded-2xl border pf-border pf-card overflow-hidden">
              {visibleUtilities.map((pkg) => (
                <a
                  key={pkg.name}
                  href={pkg.link}
                  target="_blank"
                  rel="noreferrer"
                  className="grid grid-cols-1 md:grid-cols-[240px_1fr_auto] items-start md:items-center gap-3 md:gap-6 px-5 sm:px-6 py-4 border-b pf-border last:border-b-0 pf-hover transition-colors group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <TerminalIcon className="w-4 h-4 pf-muted shrink-0" />
                    <span
                      className="text-sm font-semibold pf-title group-hover:underline truncate"
                      style={{ fontFamily: '"JetBrains Mono", monospace' }}
                    >
                      {pkg.name}
                    </span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded pf-pill pf-muted border pf-border shrink-0">
                      {pkg.version}
                    </span>
                  </div>

                  <p className="text-xs sm:text-[13px] pf-text leading-relaxed">
                    {pkg.description}
                  </p>

                  <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
                    <div className="flex flex-wrap gap-1.5">
                      {pkg.tech.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 pf-pill pf-text rounded text-[10px] font-mono border pf-border"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <ArrowUpRightIcon className="w-4 h-4 pf-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0" />
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Clean Open Footer */}
      <footer className="w-full max-w-[1040px] mx-auto px-4 sm:px-8 py-9 border-t pf-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs pf-muted shrink-0">
        <nav className="flex flex-wrap items-center justify-center gap-6 pf-text font-medium">
          <button onClick={onOpenHome} className="hover:underline cursor-pointer">
            Home
          </button>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hover:underline cursor-pointer"
          >
            Projects
          </button>
          <a
            href={PROFILE.resumeUrl}
            download="Aman_Verma_Resume.pdf"
            className="hover:underline"
          >
            Resume
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
        </nav>

        <div
          className="text-[11px]"
          style={{ fontFamily: '"JetBrains Mono", monospace' }}
        >
          © {new Date().getFullYear()}. All rights reserved.
        </div>
      </footer>
    </div>
  );
}