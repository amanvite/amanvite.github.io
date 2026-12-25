import { useState, useEffect, type MouseEvent } from 'react';
import { PROFILE, STACK, PROJECTS, EDUCATION } from '../data';
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  YoutubeIcon,
  ResumeIcon,
  VerifiedIcon,
  ArrowUpRightIcon,
  CopyIcon,
  CheckIcon,
  TechBadgeIcon,
  CollapseIcon,
} from '../components/Icons';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
];

const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured);

function HatchedBand() {
  return <div className="w-full h-7 border-b pf-border pf-hatch shrink-0" />;
}

export default function Home({
  onOpenProjects,
}: {
  onOpenProjects: () => void;
}) {
  const [greeting, setGreeting] = useState('Good morning');
  const [copied, setCopied] = useState(false);
  const [eduExpanded, setEduExpanded] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const bottomReached =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 60;

      if (bottomReached) {
        setActiveSection(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      let current = SECTIONS[0].id;
      for (const sec of SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.getBoundingClientRect().top <= 220) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const jumpTo = (e: MouseEvent, id: string) => {
    e.preventDefault();
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full flex-1 flex flex-col relative">
      <section id="home" className="w-full border-b pf-border scroll-mt-20">
        <div className="w-full lg:max-w-[820px] mx-auto lg:border-x pf-border pf-card px-5 sm:px-8 py-6 sm:py-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border pf-border shadow-xs bg-zinc-100 shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-xl sm:text-2xl font-bold pf-title tracking-tight leading-tight">
                  {PROFILE.name}
                </h1>
                <VerifiedIcon className="w-[18px] h-[18px] shrink-0" />
              </div>
              <p
                className="text-xs pf-muted mt-1"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                @{PROFILE.handle}
              </p>
            </div>
          </div>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border pf-border pf-subtle pf-hover text-[11px] font-mono pf-text transition-colors shrink-0"
          >
            <GithubIcon className="w-3.5 h-3.5" />
            <span>github.com/{PROFILE.handle}</span>
          </a>
        </div>
      </section>

      <div className="w-full border-b pf-border">
        <div className="w-full lg:max-w-[820px] mx-auto lg:border-x pf-border px-5 sm:px-8 py-3.5 flex items-center pf-subtle relative">
          <div
            className="hidden xl:flex items-center absolute -left-[104px] top-1 z-20 pf-muted select-none pointer-events-none"
            style={{ fontFamily: '"Caveat", cursive' }}
          >
            <span className="text-[23px] font-bold -rotate-12 leading-none whitespace-nowrap">
              Follow me
            </span>
            <svg
              className="w-11 h-8 -ml-1 translate-y-2 pf-muted"
              viewBox="0 0 56 36"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M2 8 C 16 26, 34 26, 52 17" strokeLinecap="round" />
              <path
                d="M45 13 L 52 17 L 46 23"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-md border pf-border pf-card flex items-center justify-center pf-text pf-hover transition-all"
              title="GitHub"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-md border pf-border pf-card flex items-center justify-center pf-text pf-hover transition-all"
              title="LinkedIn"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-md border pf-border pf-card flex items-center justify-center pf-text pf-hover transition-all"
              title="Instagram"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.youtube}
              target="_blank"
              rel="noreferrer"
              className="w-8 h-8 rounded-md border pf-border pf-card flex items-center justify-center pf-text pf-hover transition-all"
              title="YouTube"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.resumeUrl}
              download="Aman_Verma_Resume.pdf"
              className="h-8 px-2.5 rounded-md border pf-border pf-card inline-flex items-center gap-1.5 text-[11px] font-mono pf-title pf-hover transition-all"
              title="Download Resume"
            >
              <ResumeIcon className="w-3.5 h-3.5 pf-muted" />
              <span>Resume</span>
            </a>
            <button
              onClick={copyEmail}
              className="h-8 px-2.5 rounded-md border pf-border pf-card inline-flex items-center gap-1.5 text-[11px] font-mono pf-text pf-hover transition-all cursor-pointer"
              title="Copy Email Address"
            >
              {copied ? (
                <>
                  <CheckIcon className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <CopyIcon className="w-3.5 h-3.5 pf-muted" />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <HatchedBand />

      <section id="about" className="w-full border-b pf-border scroll-mt-20">
        <div className="w-full lg:max-w-[820px] mx-auto lg:border-x pf-border pf-card px-5 sm:px-8 py-8">
          <h2
            className="text-4xl pf-title mb-4 tracking-normal select-none"
            style={{
              fontFamily: '"Caveat", "Segoe Print", "Bradley Hand", cursive',
              fontWeight: 700,
            }}
          >
            {greeting}
          </h2>

          <p className="text-[15px] pf-text leading-relaxed">
            I&apos;m {PROFILE.name}, also known online as{' '}
            <strong className="pf-title font-medium">@{PROFILE.handle}</strong> on GitHub, LinkedIn, and Instagram. A full-stack MERN and TypeScript developer focused on building fast, reliable web and mobile applications.
          </p>
        </div>
      </section>

      <HatchedBand />

      <section id="stack" className="w-full border-b pf-border scroll-mt-20">
        <div className="w-full lg:max-w-[820px] mx-auto lg:border-x pf-border pf-card">
          <div className="px-5 sm:px-8 py-5 border-b pf-border">
            <h2 className="text-xl font-bold pf-title tracking-tight">Stack</h2>
          </div>

          <div>
            {STACK.map((row) => (
              <div
                key={row.num}
                className="grid grid-cols-1 sm:grid-cols-[180px_1fr] px-5 sm:px-8 py-3.5 border-b pf-border last:border-b-0 items-start sm:items-center gap-2 sm:gap-4"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="text-xs pf-muted"
                    style={{ fontFamily: '"JetBrains Mono", monospace' }}
                  >
                    {row.num}
                  </span>
                  <span className="text-[13px] font-medium pf-text">
                    {row.category}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {row.items.map((item) => (
                    <span
                      key={item.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border pf-border pf-subtle text-xs font-medium pf-title"
                    >
                      <TechBadgeIcon type={item.icon} />
                      <span>{item.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <HatchedBand />

      <section id="projects" className="w-full border-b pf-border scroll-mt-20">
        <div className="w-full lg:max-w-[820px] mx-auto lg:border-x pf-border pf-card">
          <div className="px-5 sm:px-8 py-5 border-b pf-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold pf-title tracking-tight">
                Projects
              </h2>
              <span
                className="text-xs pf-muted"
                style={{ fontFamily: '"JetBrains Mono", monospace' }}
              >
                ({FEATURED_PROJECTS.length})
              </span>
            </div>
            <button
              onClick={onOpenProjects}
              className="text-xs font-medium pf-muted hover:underline transition-colors inline-flex items-center gap-1 cursor-pointer"
            >
              View all projects <ArrowUpRightIcon className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2">
            {FEATURED_PROJECTS.map((project, idx) => {
              const isLastRowDesktop =
                idx >=
                FEATURED_PROJECTS.length -
                  (FEATURED_PROJECTS.length % 2 === 0 ? 2 : 1);
              const isLastItem = idx === FEATURED_PROJECTS.length - 1;

              return (
                <a
                  key={project.id}
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className={`group pf-card p-6 flex flex-col justify-between pf-hover transition-colors border-b pf-border ${
                    idx % 2 === 0 ? 'sm:border-r' : ''
                  } ${isLastRowDesktop ? 'sm:border-b-0' : ''} ${
                    isLastItem ? 'border-b-0' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-bold pf-title group-hover:underline">
                        {project.title}
                      </h3>
                      <ArrowUpRightIcon className="w-4 h-4 pf-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>

                    <p className="text-xs pf-text leading-relaxed mb-5">
                      {project.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-3 border-t pf-border">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 pf-pill pf-text rounded text-[11px] font-medium border pf-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <HatchedBand />

      <section
        id="education"
        className="w-full flex-1 flex flex-col border-b pf-border scroll-mt-20"
      >
        <div className="w-full flex-1 lg:max-w-[820px] mx-auto lg:border-x pf-border pf-card">
          <div className="px-5 sm:px-8 py-5 border-b pf-border">
            <h2 className="text-xl font-bold pf-title tracking-tight">
              Education
            </h2>
          </div>

          <div>
            {EDUCATION.map((edu) => (
              <div
                key={edu.id}
                className="px-5 sm:px-8 py-6 border-b pf-border last:border-b-0"
              >
                <div className="flex gap-3.5">
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-8 h-8 rounded-lg border pf-border pf-subtle flex items-center justify-center pf-muted">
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
                      <div className="w-3.5 flex-1 border-l border-b pf-border rounded-bl-lg ml-3.5 mt-1 mb-2.5" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div
                      onClick={() => setEduExpanded((prev) => !prev)}
                      className="flex items-start sm:items-center justify-between gap-2 cursor-pointer select-none group"
                    >
                      <h3 className="text-[15px] font-semibold pf-title group-hover:opacity-80 transition-opacity">
                        {edu.institution}
                      </h3>
                      <div className="flex items-center gap-2 text-xs pf-muted shrink-0">
                        <span>{edu.location}</span>
                        <CollapseIcon className="w-3.5 h-3.5 pf-muted" />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs pf-muted mt-1">
                      <span>{edu.period}</span>
                      <span className="h-3 w-px pf-grid-bg" />
                      <span>{edu.degreeShort}</span>
                      <span className="h-3 w-px pf-grid-bg" />
                      <span>{edu.field}</span>
                    </div>

                    {eduExpanded && (
                      <div className="mt-3.5 space-y-3.5">
                        <div className="flex items-start gap-2.5 text-[13.5px] pf-title">
                          <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 mt-2 shrink-0" />
                          <span>{edu.summary}</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          {edu.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-3 py-0.5 rounded-full border pf-border pf-subtle text-[11px] pf-text"
                              style={{ fontFamily: '"JetBrains Mono", monospace' }}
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
        </div>
      </section>

      <HatchedBand />

      <div className="w-full shrink-0">
        <footer className="w-full lg:max-w-[820px] mx-auto lg:border-x pf-border pf-card px-5 sm:px-8 py-9 flex flex-col items-center gap-4 text-xs pf-muted">
          <nav className="flex flex-wrap items-center justify-center gap-6 pf-text font-medium">
            <button onClick={scrollToTop} className="hover:underline cursor-pointer">
              Home
            </button>
            <button onClick={onOpenProjects} className="hover:underline cursor-pointer">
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

      <aside className="hidden xl:block fixed top-32 left-[calc(50%+442px)] w-40 z-30">
        <div>
          <h4
            className="text-[10px] font-semibold pf-muted uppercase tracking-[0.18em] mb-3 pl-5"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            Index
          </h4>

          <nav className="flex flex-col space-y-1">
            {SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => jumpTo(e, item.id)}
                  className={`h-7 flex items-center text-xs transition-all duration-200 ${
                    isActive
                      ? 'pf-title font-semibold'
                      : 'pf-muted hover:opacity-80 font-normal pl-5'
                  }`}
                >
                  {isActive && (
                    <span className="w-3 h-[1.5px] pf-indicator mr-2 shrink-0" />
                  )}
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      </aside>
    </div>
  );
}