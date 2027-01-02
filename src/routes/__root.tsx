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
        href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400;1,6..72,500&display=swap',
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
      <div className="stitched-home-shell min-h-screen flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#FAF7F0] focus:text-[#23201B] focus:border focus:border-[#3B6FA8] stitched-mono text-xs"
        >
          Skip to main content
        </a>
        <StitchedHeader />
        <main id="main-content" className="flex-1 w-full">
          {children}
        </main>
        <StitchedFooter />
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

function StitchedHeader() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false)

  return (
    <header className="w-full border-b border-dashed border-[#CBBFA8] bg-[#F5F0E4]/90 backdrop-blur-[2px]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="group inline-flex items-center gap-2.5 text-[#23201B]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="stitch-thread-svg shrink-0"
          >
            <circle cx="8" cy="8" r="5.5" fill="#D64045" />
            <path
              d="M5.4 6.7C6.4 5.2 9.4 5.1 10.5 6.8"
              stroke="rgba(255,250,240,0.6)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
          <span className="stitched-serif text-xl font-medium tracking-tight">
            infoxicator<span className="text-[#3B6FA8]">.com</span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          <a
            href="#thread-sampler"
            className="stitched-mono text-xs uppercase tracking-[0.12em] text-[#234973] font-medium border-b-2 border-dashed border-[#3B6FA8] pb-0.5"
          >
            Threads
          </a>
          <Link
            to="/blog"
            className="stitched-mono text-xs uppercase tracking-[0.12em] text-[#4B453B] hover:text-[#234973] transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/speaking"
            className="stitched-mono text-xs uppercase tracking-[0.12em] text-[#4B453B] hover:text-[#234973] transition-colors"
          >
            Speaking
          </Link>
          <Link
            to="/projects"
            className="stitched-mono text-xs uppercase tracking-[0.12em] text-[#4B453B] hover:text-[#234973] transition-colors"
          >
            Projects
          </Link>
          <Link
            to="/about"
            className="stitched-mono text-xs uppercase tracking-[0.12em] text-[#4B453B] hover:text-[#234973] transition-colors"
          >
            About
          </Link>
          <div className="[&_button]:bg-[#EDE6D6] [&_button]:text-[#23201B] [&_button]:border [&_button]:border-[#D8CEBC] [&_button]:hover:bg-[#E4DAC6]">
            <SearchButton />
          </div>
        </nav>

        <div className="md:hidden flex items-center gap-2">
          <div className="[&_button]:bg-[#EDE6D6] [&_button]:text-[#23201B] [&_button]:border [&_button]:border-[#D8CEBC]">
            <SearchButton />
          </div>
          <button
            type="button"
            className="flex items-center justify-center w-9 h-9 rounded bg-[#EDE6D6] border border-[#D8CEBC] text-[#23201B]"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
            aria-controls="stitched-mobile-menu"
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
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
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          id="stitched-mobile-menu"
          className="md:hidden border-t border-dashed border-[#CBBFA8] bg-[#FAF7F0] px-5 py-4"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-3 stitched-mono text-xs uppercase tracking-[0.12em]"
          >
            <a
              href="#thread-sampler"
              onClick={() => setIsMenuOpen(false)}
              className="text-[#234973] font-medium"
            >
              Threads
            </a>
            <Link
              to="/blog"
              onClick={() => setIsMenuOpen(false)}
              className="text-[#4B453B]"
            >
              Blog
            </Link>
            <Link
              to="/speaking"
              onClick={() => setIsMenuOpen(false)}
              className="text-[#4B453B]"
            >
              Speaking
            </Link>
            <Link
              to="/projects"
              onClick={() => setIsMenuOpen(false)}
              className="text-[#4B453B]"
            >
              Projects
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="text-[#4B453B]"
            >
              About
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}

function StitchedFooter() {
  return (
    <footer className="w-full mt-16 border-t border-dashed border-[#CBBFA8]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-sm text-[#4B453B]">
          <span
            className="w-2 h-2 rounded-full bg-[#D64045]"
            aria-hidden="true"
          />
          <span>&copy; {new Date().getFullYear()} Ruben Casas · London, UK</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 stitched-mono text-xs text-[#4B453B]">
          <a
            href="https://x.com/Infoxicador"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#234973] hover:underline underline-offset-4"
          >
            X / Twitter
          </a>
          <a
            href="https://github.com/infoxicator"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#234973] hover:underline underline-offset-4"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ruben-casas-17100383/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#234973] hover:underline underline-offset-4"
          >
            LinkedIn
          </a>
          <a
            href="https://www.youtube.com/rubencasas"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#234973] hover:underline underline-offset-4"
          >
            YouTube
          </a>
          <a
            href="/rss.xml"
            className="hover:text-[#234973] hover:underline underline-offset-4"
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
