/// <reference types="vite/client" />
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import * as React from 'react'
import { DefaultCatchBoundary } from '~/components/DefaultCatchBoundary'
import { NotFound } from '~/components/NotFound'
import { TorchBeam, TorchStudioProvider } from '~/components/TorchStudio'
import { ThemeProvider, themeInitScript } from '~/components/ThemeProvider'
import { ThemeSwitcherButton, ThemeSwitcherPanel, ThemeSwitcherProvider } from '~/components/ThemeSwitcher'
import { SearchButton, SearchModal, SearchProvider } from '~/components/Search'
import appCss from '~/styles/app.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        name: 'theme-color',
        content: '#ffffff',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap',
      },
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '16x16',
        href: '/favicon-16x16.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '32x32',
        href: '/favicon-32x32.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '192x192',
        href: '/android-chrome-192x192.png',
      },
      {
        rel: 'icon',
        type: 'image/png',
        sizes: '512x512',
        href: '/android-chrome-512x512.png',
      },
      {
        rel: 'apple-touch-icon',
        sizes: '180x180',
        href: '/apple-touch-icon.png',
      },
      {
        rel: 'mask-icon',
        href: '/safari-pinned-tab.svg',
        color: '#15202B',
      },
      { rel: 'manifest', href: '/site.webmanifest' },
      {
        rel: 'alternate',
        type: 'application/rss+xml',
        title: 'Infoxicator RSS Feed',
        href: '/rss.xml',
      },
    ],
    scripts: [{ children: themeInitScript }],
  }),
  errorComponent: (props) => {
    return (
      <RootLayout>
        <DefaultCatchBoundary {...props} />
      </RootLayout>
    )
  },
  notFoundComponent: () => <NotFound />,
  component: RootComponent,
})

function RootComponent() {
  return (
    <RootLayout>
      <Outlet />
    </RootLayout>
  )
}

function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <TorchStudioProvider>
            <ThemeSwitcherProvider>
              <SearchProvider>
                <AppShell>{children}</AppShell>
                <SearchModal />
              </SearchProvider>
            </ThemeSwitcherProvider>
          </TorchStudioProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}

function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const isHomePage = pathname === '/'

  if (isHomePage) {
    return (
      <div className="lab-shell min-h-screen flex flex-col">
        <a href="#main-content" className="lab-skip-link">
          Skip to lab ledger
        </a>
        <LabHeader />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <LabFooter />
      </div>
    )
  }

  return (
    <>
      <TorchBeam />
      <Header />
      <ThemeSwitcherPanel />
      <main className="flex-1 w-full max-w-3xl mx-auto px-6 py-8">
        {children}
      </main>
      <Footer />
    </>
  )
}

function LabHeader() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  React.useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header className="w-full border-b border-[#D5DDD4] bg-[#F7F8F5]/95 backdrop-blur-sm sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 text-[#0F172A] hover:text-[#0F766E] transition-colors"
        >
          <svg
            className="w-5 h-5 text-[#0F766E] shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="8" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
            <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          </svg>
          <span className="lab-display font-bold text-base tracking-tight">
            Infoxicator
          </span>
          <span className="hidden sm:inline-block lab-mono text-[11px] uppercase tracking-[0.14em] text-[#556275] border-l border-[#D5DDD4] pl-2.5">
            Lab Ledger
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
          <Link
            to="/blog"
            className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-1.5 text-[#334155] hover:text-[#0F766E] hover:bg-white transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/speaking"
            className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-1.5 text-[#334155] hover:text-[#0F766E] hover:bg-white transition-colors"
          >
            Speaking
          </Link>
          <Link
            to="/projects"
            className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-1.5 text-[#334155] hover:text-[#0F766E] hover:bg-white transition-colors"
          >
            Projects
          </Link>
          <Link
            to="/about"
            className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-1.5 text-[#334155] hover:text-[#0F766E] hover:bg-white transition-colors"
          >
            About
          </Link>
          <a
            href="/rss.xml"
            className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-1.5 text-[#556275] hover:text-[#C2410C] hover:bg-white transition-colors"
          >
            RSS
          </a>
          <div className="pl-2 ml-1 border-l border-[#D5DDD4]">
            <SearchButton className="flex items-center justify-center w-8 h-8 bg-white border border-[#D5DDD4] text-[#334155] hover:text-[#0F766E] hover:border-[#0F766E] transition-colors" />
          </div>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <SearchButton className="flex items-center justify-center w-9 h-9 bg-white border border-[#D5DDD4] text-[#334155] hover:text-[#0F766E] transition-colors" />
          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 bg-white border border-[#D5DDD4] text-[#0F172A] hover:border-[#0F766E] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="lab-mobile-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="lab-mobile-menu"
          className="md:hidden border-t border-[#D5DDD4] bg-white px-4 py-3"
        >
          <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-2">
            <Link
              to="/blog"
              onClick={() => setIsMenuOpen(false)}
              className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-2 border border-[#D5DDD4] bg-[#F7F8F5] text-[#0F172A] hover:border-[#0F766E]"
            >
              Blog
            </Link>
            <Link
              to="/speaking"
              onClick={() => setIsMenuOpen(false)}
              className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-2 border border-[#D5DDD4] bg-[#F7F8F5] text-[#0F172A] hover:border-[#0F766E]"
            >
              Speaking
            </Link>
            <Link
              to="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-2 border border-[#D5DDD4] bg-[#F7F8F5] text-[#0F172A] hover:border-[#0F766E]"
            >
              Projects
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="lab-mono text-xs uppercase tracking-[0.08em] px-3 py-2 border border-[#D5DDD4] bg-[#F7F8F5] text-[#0F172A] hover:border-[#0F766E]"
            >
              About
            </Link>
            <a
              href="/rss.xml"
              className="col-span-2 lab-mono text-xs uppercase tracking-[0.08em] px-3 py-2 border border-[#D5DDD4] bg-[#F7F8F5] text-[#556275] hover:text-[#C2410C]"
            >
              RSS Feed (/rss.xml)
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

function LabFooter() {
  return (
    <footer className="w-full border-t border-[#D5DDD4] bg-white/90">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="lab-mono text-xs text-[#556275] flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-[#0F172A] font-medium">
            &copy; {new Date().getFullYear()} Ruben Casas
          </span>
          <span aria-hidden="true">·</span>
          <span>Public R&amp;D Bench Ledger</span>
          <span aria-hidden="true">·</span>
          <span>London, UK</span>
        </div>
        <div className="lab-mono text-xs flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[#334155]">
          <a
            href="https://x.com/Infoxicador"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F766E] transition-colors"
          >
            X / @Infoxicador
          </a>
          <a
            href="https://github.com/infoxicator"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F766E] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ruben-casas-17100383/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F766E] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://www.youtube.com/rubencasas"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0F766E] transition-colors"
          >
            YouTube
          </a>
          <a
            href="/rss.xml"
            className="text-[#C2410C] hover:text-[#9A3412] transition-colors"
          >
            RSS
          </a>
        </div>
      </div>
    </footer>
  )
}

function Header() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const isHomePage = pathname === '/'
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  React.useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  return (
    <header className="w-full border-b border-theme">
      <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link
          to="/"
          className={`text-lg font-semibold text-primary hover:text-accent transition-colors ${isHomePage ? 'nav-link-active' : ''}`}
        >
          ~/infoxicator
        </Link>
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/blog"
            className="text-sm text-muted hover:text-primary transition-colors"
            activeProps={{ className: 'text-sm text-accent nav-link-active' }}
          >
            blog
          </Link>
          <Link
            to="/speaking"
            className="text-sm text-muted hover:text-primary transition-colors"
            activeProps={{ className: 'text-sm text-accent nav-link-active' }}
          >
            speaking
          </Link>
          <Link
            to="/projects"
            className="text-sm text-muted hover:text-primary transition-colors"
            activeProps={{ className: 'text-sm text-accent nav-link-active' }}
          >
            projects
          </Link>
          <Link
            to="/about"
            className="text-sm text-muted hover:text-primary transition-colors"
            activeProps={{ className: 'text-sm text-accent nav-link-active' }}
          >
            about
          </Link>
          <SearchButton />
          <ThemeSwitcherButton />
        </nav>
        <div className="md:hidden flex items-center gap-2">
          <SearchButton />
          <ThemeSwitcherButton />
          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 bg-secondary rounded hover:bg-tertiary transition-colors"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            {isMenuOpen ? (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>
        </div>
      </div>
      <div
        id="mobile-menu"
        className={`md:hidden overflow-hidden transition-[max-height] duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-64' : 'max-h-0'
        }`}
        aria-hidden={!isMenuOpen}
      >
        <div className="px-6 pb-4 pt-2 border-t border-theme bg-secondary">
          <nav className="flex flex-col gap-3">
            <Link
              to="/blog"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm text-muted hover:text-primary transition-colors"
              activeProps={{ className: 'text-sm text-accent nav-link-active' }}
            >
              blog
            </Link>
            <Link
              to="/speaking"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm text-muted hover:text-primary transition-colors"
              activeProps={{ className: 'text-sm text-accent nav-link-active' }}
            >
              speaking
            </Link>
            <Link
              to="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm text-muted hover:text-primary transition-colors"
              activeProps={{ className: 'text-sm text-accent nav-link-active' }}
            >
              projects
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-sm text-muted hover:text-primary transition-colors"
              activeProps={{ className: 'text-sm text-accent nav-link-active' }}
            >
              about
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="w-full border-t border-theme">
      <div className="max-w-3xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <span>&copy; {new Date().getFullYear()} Ruben Casas</span>
        <div className="flex items-center gap-4">
          <a
            href="https://x.com/Infoxicador"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors flex items-center gap-1.5"
            aria-label="Twitter"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            twitter
          </a>
          <a
            href="https://github.com/infoxicator"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors flex items-center gap-1.5"
            aria-label="GitHub"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
            </svg>
            github
          </a>
          <a
            href="https://www.linkedin.com/in/ruben-casas-17100383/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors flex items-center gap-1.5"
            aria-label="LinkedIn"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            linkedin
          </a>
          <a
            href="https://www.youtube.com/rubencasas"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors flex items-center gap-1.5"
            aria-label="YouTube"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
            youtube
          </a>
        </div>
      </div>
    </footer>
  )
}
