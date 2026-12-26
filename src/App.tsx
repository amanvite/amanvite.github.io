import { useState, useEffect } from 'react';
import Home from './pages/Home';
import Projects from './pages/Projects';
import { SunIcon, MoonIcon } from './components/Icons';

type PageView = 'overview' | 'projects';

const PAGE_PATHS: Record<PageView, string> = {
  overview: '/',
  projects: '/projects',
};

const PAGE_TITLES: Record<PageView, string> = {
  overview: 'Aman Verma',
  projects: 'Projects | Aman Verma',
};

function getPageFromPath(pathname: string): PageView {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  if (normalized === '/projects') return 'projects';
  return 'overview';
}

function getInitialPage(): PageView {
  try {
    const redirectPath = sessionStorage.getItem('spa_redirect');
    if (redirectPath) {
      sessionStorage.removeItem('spa_redirect');
      const page = getPageFromPath(redirectPath);
      window.history.replaceState(null, '', PAGE_PATHS[page]);
      return page;
    }
  } catch {
    // ignore storage errors
  }

  return getPageFromPath(window.location.pathname);
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>(getInitialPage);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem('aman_theme') === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const fontId = 'aman-portfolio-fonts';
    const existing = document.getElementById(fontId) as HTMLLinkElement | null;
    const href =
      'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap';

    if (existing) {
      existing.href = href;
    } else {
      const link = document.createElement('link');
      link.id = fontId;
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('aman_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.title = PAGE_TITLES[activePage];
  }, [activePage]);

  useEffect(() => {
    const handlePopState = () => {
      setActivePage(getPageFromPath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleNavigate = (page: PageView) => {
    setActivePage(page);
    const targetPath = PAGE_PATHS[page];
    if (window.location.pathname !== targetPath) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className={`min-h-dvh flex flex-col ui-bg ui-text antialiased transition-colors duration-200 ${theme}`}
      style={{
        fontFamily:
          '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <style>{`
        :root {
          --ui-bg: #ffffff;
          --ui-header: rgba(255, 255, 255, 0.85);
          --ui-surface: #fafafa;
          --ui-surface-hover: #f4f4f5;
          --ui-pill: #f4f4f5;
          --ui-border: #eaeaea;
          --ui-border-hover: #d4d4d8;
          --ui-ink: #111111;
          --ui-text: #52525b;
          --ui-muted: #71717a;
          --ui-dot: rgba(17, 17, 17, 0.08);
          --ui-shadow: 0 12px 28px -14px rgba(0, 0, 0, 0.1);
        }
        html.dark, .dark {
          --ui-bg: #0a0a0a;
          --ui-header: rgba(10, 10, 10, 0.85);
          --ui-surface: #111113;
          --ui-surface-hover: #18181b;
          --ui-pill: #18181b;
          --ui-border: #222226;
          --ui-border-hover: #35353b;
          --ui-ink: #fafafa;
          --ui-text: #a1a1aa;
          --ui-muted: #71717a;
          --ui-dot: rgba(250, 250, 250, 0.08);
          --ui-shadow: 0 12px 28px -14px rgba(0, 0, 0, 0.65);
        }
        body {
          overflow-x: clip;
          background-color: var(--ui-bg);
        }
        .ui-bg { background-color: var(--ui-bg); }
        .ui-header { background-color: var(--ui-header); }
        .ui-surface { background-color: var(--ui-surface); }
        .ui-surface-hover:hover { background-color: var(--ui-surface-hover); }
        .ui-pill { background-color: var(--ui-pill); }
        .ui-border { border-color: var(--ui-border); }
        .ui-divider { background-color: var(--ui-border); }
        .ui-card {
          background-color: var(--ui-bg);
          border: 1px solid var(--ui-border);
          transition: border-color 200ms ease, background-color 200ms ease, transform 200ms ease, box-shadow 200ms ease;
        }
        .ui-card-interactive:hover {
          border-color: var(--ui-border-hover);
          background-color: var(--ui-surface);
          transform: translateY(-1px);
        }
        .ui-pinned-card {
          background-color: var(--ui-bg);
          border: 1px solid var(--ui-border);
          transition: border-color 220ms ease, transform 220ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 220ms ease;
        }
        .ui-pinned-card:hover {
          border-color: var(--ui-border-hover);
          transform: translateY(-2px);
          box-shadow: var(--ui-shadow);
        }
        .ui-pinned-canvas {
          background-color: var(--ui-surface);
          background-image: radial-gradient(var(--ui-dot) 1px, transparent 1px);
          background-size: 14px 14px;
        }
        .ui-no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .ui-no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .ui-nav-slider {
          transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
          will-change: transform;
        }
        @keyframes uiPageFade {
          from {
            opacity: 0;
            transform: translateY(6px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .ui-page-enter {
          animation: uiPageFade 240ms cubic-bezier(0.22, 1, 0.36, 1);
        }
        .ui-stack-icon {
          color: var(--stack-accent);
        }
        .ui-stack-icon > span {
          background-color: var(--stack-accent);
          color: var(--stack-fg, #ffffff);
        }
        .ui-stack-icon svg rect:not([fill="none"]) {
          fill: var(--stack-accent);
        }
        .ui-ink { color: var(--ui-ink); }
        .ui-text { color: var(--ui-text); }
        .ui-muted { color: var(--ui-muted); }
        .ui-btn-primary {
          background-color: var(--ui-ink);
          color: var(--ui-bg);
        }
        .ui-btn-primary:hover { opacity: 0.88; }
        .ui-mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
        .ui-hand {
          font-family: "Caveat", "Segoe Print", "Bradley Hand", cursive;
          font-weight: 700;
        }
      `}</style>

      <header className="sticky top-0 z-40 ui-header backdrop-blur-md">
        <div className="w-full max-w-[760px] mx-auto h-16 px-5 sm:px-6 flex items-center justify-center">
          <div className="flex items-center gap-2.5">
            <nav className="relative grid grid-cols-2 w-[172px] p-1 rounded-full ui-surface border ui-border text-xs">
              <span
                aria-hidden="true"
                className={`ui-nav-slider pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-full ui-bg border ui-border shadow-2xs ${
                  activePage === 'projects' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              <button
                onClick={() => handleNavigate('overview')}
                className={`relative z-10 py-1.5 rounded-full text-center transition-colors duration-200 cursor-pointer ${
                  activePage === 'overview'
                    ? 'ui-ink font-medium'
                    : 'ui-muted hover:opacity-85'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => handleNavigate('projects')}
                className={`relative z-10 py-1.5 rounded-full text-center transition-colors duration-200 cursor-pointer ${
                  activePage === 'projects'
                    ? 'ui-ink font-medium'
                    : 'ui-muted hover:opacity-85'
                }`}
              >
                Projects
              </button>
            </nav>

            <button
              onClick={toggleTheme}
              className="w-8 h-8 rounded-full border ui-border ui-surface ui-surface-hover flex items-center justify-center ui-ink transition-colors cursor-pointer"
              title={
                theme === 'light'
                  ? 'Switch to dark theme'
                  : 'Switch to light theme'
              }
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <MoonIcon className="w-3.5 h-3.5" />
              ) : (
                <SunIcon className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div key={activePage} className="ui-page-enter flex-1 flex flex-col">
        {activePage === 'overview' && (
          <Home onOpenProjects={() => handleNavigate('projects')} />
        )}
        {activePage === 'projects' && (
          <Projects onOpenHome={() => handleNavigate('overview')} />
        )}
      </div>
    </div>
  );
}