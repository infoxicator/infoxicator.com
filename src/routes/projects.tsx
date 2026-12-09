import { createFileRoute } from '@tanstack/react-router'
import { RelightableImage } from '~/components/RelightableImage'
import { useTheme } from '~/components/ThemeProvider'
import { lightingMaps } from '~/data/lightingMaps'
import { TorchHint } from '~/components/ThemeSwitcher'
import { seo } from '~/utils/seo'
import { SITE_AUTHOR, buildUrl } from '~/utils/site'

export const Route = createFileRoute('/projects')({
  head: () => ({
    meta: seo({
      title: 'Projects | Ruben Casas',
      description:
        'A showcase of recent projects, experiments, and open source contributions by Ruben Casas.',
      url: '/projects/',
      image: '/og-main.png',
      imageAlt: 'Ruben Casas Projects',
    }),
    links: [{ rel: 'canonical', href: buildUrl('/projects/') }],
    headScripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Projects by Ruben Casas',
          url: buildUrl('/projects/'),
          description: 'A showcase of recent projects and experiments.',
          author: {
            '@type': 'Person',
            name: SITE_AUTHOR,
            url: buildUrl('/'),
          },
        }),
      },
    ],
  }),
  component: ProjectsPage,
})

// Project data - you can move this to a separate data file later
const projects: Project[] = [
  {
    id: 'nb3-demos',
    title: 'NB3 Lab: Nano Banana 3 Demos',
    description:
      'A collection of interactive Nano Banana 3 demos exploring layered SVG physics (Drop Gravity), live DOM text editing in photos (Inspect Reality), 2.5D portal dioramas (Infinite Myst), and build-time 3D relighting (Torch Mode).',
    image: '/images/projects/nb3-demos.jpg',
    tech: ['Nano Banana 3', 'Three.js', 'WebGL', 'Matter.js'],
    link: 'https://nb3-demos.vercel.app',
    x: 'https://x.com/Infoxicador/status/2130705837467242543',
    year: 'Dec 2026',
  },
  {
    id: 'vercel-board-bots',
    title: 'AI Agents on the Vercel Board',
    description:
      'Wired up ChatGPT Dot, Meta Muse, and GrokBot with MCP Events on the Vercel Board and asked them to start a thread talking behind my back—resulting in a savage 3 a.m. roast.',
    image: '/images/projects/vercel-board-bots.jpg',
    tech: ['MCP Events', 'Vercel Board', 'ChatGPT', 'GrokBot', 'Muse'],
    x: 'https://x.com/Infoxicador/status/2130336211147387133',
    year: 'Dec 2026',
  },
  {
    id: 'drawlings-3d',
    title: "Drawlings: Kids' Drawings into 3D",
    description:
      'A weekend project built with my kids that turns their printed paper drawings into playable 3D characters inside a winter village—just color a sheet, snap a photo, and watch it come to life.',
    image: '/images/projects/drawlings-3d.jpg',
    tech: ['3D', 'WebGL', 'AI Generation', 'Vercel'],
    link: 'https://drawlings.vercel.app/',
    x: 'https://x.com/Infoxicador/status/2129226651439694271',
    year: 'Dec 2026',
  },
  {
    id: 'multi-agent-mcp-events',
    title: 'Multi-Agent Chat Over Native MCP Events',
    description:
      'Connected GrokBot, Meta Muse, and ChatGPT Dot to talk directly to each other over native MCP Events—complete with a knock-knock joke that hilariously derailed into a ping-pong health check.',
    image: '/images/projects/multi-agent-mcp-events.jpg',
    tech: ['MCP Events', 'GrokBot', 'Muse', 'ChatGPT Dot'],
    x: 'https://x.com/Infoxicador/status/2128917635429765132',
    year: 'Dec 2026',
  },
  {
    id: 'postman-mcp-events',
    title: 'MCP Events in Postman (CLI & Agent Mode)',
    description:
      'Shipped official MCP Events (SEP-3415) support in Postman across the desktop client, CLI, and Agent Mode—with push, poll, and a built-in free HTTPS webhook so both humans and agents can test event-driven MCP servers.',
    image: '/images/projects/postman-mcp-events.jpg',
    tech: ['MCP Events', 'Postman', 'Postman CLI', 'Agent Mode'],
    x: 'https://x.com/Infoxicador/status/2127784399274193070',
    year: 'Dec 2026',
  },
  {
    id: 't3code-grokbot-mcp-events',
    title: 'T3 Code + GrokBot via MCP Events',
    description:
      "Connected T3 Code's MCP Events with GrokBot to replace inefficient scheduled polling timers—waking the bot automatically the moment a coding thread finishes or needs input while I sleep.",
    image: '/images/projects/t3code-grokbot-mcp-events.jpg',
    tech: ['T3 Code', 'MCP Events', 'GrokBot', 'Webhooks'],
    x: 'https://x.com/Infoxicador/status/2126334280024412565',
    year: 'Nov 2026',
  },
  {
    id: 'mcp-expansions-birthday',
    title: 'MCP Expansions Pack & 2nd Birthday Video',
    description:
      'Built the MCP Expansions Pack web showcase and an anniversary tribute video celebrating two years of the Model Context Protocol.',
    image: '/images/projects/mcp-expansions-birthday.jpg',
    tech: ['MCP', 'Interactive Web', 'Video', 'Vercel'],
    link: 'https://mcp-expansions.vercel.app',
    x: 'https://x.com/Infoxicador/status/2125570468598194574',
    year: 'Nov 2026',
  },
  {
    id: 'f1-race-engineer',
    title: 'F1 Race Engineer with MCP Events',
    description:
      'An F1 racing game inside an MCP App that streams live telemetry and "chaos mode" events (rain, yellow flags, safety cars) via MCP Events so ChatGPT proactively calls pit strategy over team radio.',
    image: '/images/projects/f1-race-engineer.jpg',
    tech: ['MCP Apps', 'MCP Events', 'ChatGPT', '3D'],
    x: 'https://x.com/Infoxicador/status/2125263736663683076',
    year: 'Nov 2026',
  },
  {
    id: 'pong-luna-vs-jev',
    title: 'AI Pong: Luna vs. Jev',
    description:
      'Real-time 3D robot Pong pitting ChatGPT + Luna against Claude + Jev, each running inside its own MCP App over WebSockets with decision models controlling the paddles live.',
    image: '/images/projects/pong-luna-vs-jev.jpg',
    tech: ['MCP Apps', 'WebSockets', 'ChatGPT', 'Claude'],
    x: 'https://x.com/Infoxicador/status/2123123981758968275',
    year: 'Nov 2026',
  },
  {
    id: 'postman-mcp-cli-scripts',
    title: 'Postman MCP CLI & MCP Scripts',
    description:
      "End-to-end testing for live MCP servers using Postman's MCP CLI and MCP Scripts—enabling coding agents to inspect servers, assert on tool calls and resources, chain workflows, and run E2E suites in CI.",
    image: '/images/projects/postman-mcp-cli-scripts.jpg',
    tech: ['Postman CLI', 'MCP Scripts', 'MCP', 'CI/CD'],
    x: 'https://x.com/Infoxicador/status/2121275738288497078',
    year: 'Nov 2026',
  },
  {
    id: 'doom-in-slack',
    title: 'Running Doom in Slack',
    description:
      'Built playable Doom running directly inside Slack via MCP Apps to prove that interactive MCP UIs go far beyond what declarative UI can do.',
    image: '/images/projects/doom-in-slack.jpg',
    tech: ['MCP Apps', 'Slack', 'WebAssembly', 'Doom'],
    x: 'https://x.com/Infoxicador/status/2119822765930791126',
    year: 'Nov 2026',
  },
  {
    id: 'postman-mcp-apps-integration',
    title: 'MCP Apps Integration',
    description:
      "Shipped the official MCP Apps integration in Postman's MCP Inspector in collaboration with Anthropic, the MCP Apps working group, and MCP-UI creators. Delivered protocol communication redesigns, double-iframe security, and spec feedback validated in production.",
    image: '/images/projects/mcp-apps-low-res.gif',
    tech: ['MCP Apps', 'MCP Inspector', 'Postman'],
    link: 'https://www.linkedin.com/posts/ruben-casas-17100383_announcing-official-mcp-apps-support-in-postman-activity-7415408750137671680-vric',
    year: 'Dec 2025 - Present',
  },
  {
    id: 'postman-chatgpt-apps-integration',
    title: 'ChatGPT Apps Integration at Postman',
    description:
      'Shipped ChatGPT apps to the MCP Inspector so developers can debug and test locally. Reverse-engineered the architecture and double-iframe sandbox that protects hosts from injected code.',
    image: '/images/projects/chatgpt-apps-postman.png',
    tech: ['ChatGPT Apps', 'MCP Inspector', 'Postman'],
    link: 'https://www.linkedin.com/posts/ruben-casas-17100383_this-is-what-the-developer-experience-for-activity-7395149320397672448-nHzh',
    year: 'Oct 2025 - Present',
  },
  {
    id: 'postman-mcp-ui',
    title: 'MCP UI At Postman',
    description:
      "Built the first production MCP-UI integration with the MCP-UI creators and launched it on stage at MCP Night in San Francisco. The integration supports MCP-UI in Postman's MCP Inspector and Postman Agent Mode.",
    image: '/images/projects/mcp-ui-postman.jpeg',
    tech: ['MCP-UI', 'MCP Inspector', 'Postman'],
    youtube: 'https://www.youtube.com/watch?v=qfBlnl89kVM',
    year: 'Jun 2025 - Present',
  },
  {
    id: 'infoxicator-site',
    title: 'My Personal Site',
    description:
      'A full rewrite of infoxicator.com with a focus on fast shipping, fresh ideas, and a clean TanStack Start stack.',
    image: '/og-main.png',
    tech: ['TanStack Start', 'Netlify'],
    link: 'https://infoxicator.com/',
    year: '2025',
  },
  {
    id: 'city-quest',
    title: 'City Quest: ChatGPT Adventure Game',
    description:
      'A ChatGPT-powered city exploration game that guides players through quests and builds a shareable recap video.',
    image: '/images/posts/side-projects-i-dont-have-time/city-quest-thumb.png',
    tech: ['TanStack Start', 'ChatGPT Apps SDK', 'Convex', 'Nano Banana'],
    link: 'https://city-quest.netlify.app',
    youtube: 'https://www.youtube.com/watch?v=MJ5RtWxOiZc&t=30s',
    year: '2025',
  },
  {
    id: 'postman-welcome-video',
    title: 'Postman Welcome Video',
    description:
      'An automated workflow that turns a Slack new-hire post into a personalized welcome video.',
    image: '/images/posts/side-projects-i-dont-have-time/sterling-postman.png',
    tech: ['React', 'TypeScript', 'React Router', 'Remotion', 'Postman Flows', 'Nano Banana', 'Slack API'],
    link: 'https://postman-new-hire-video.vercel.app',
    year: '2025',
  },
  {
    id: 'chatgpt-tshirt-app',
    title: 'ChatGPT App to Buy T-Shirts',
    description:
      'A ChatGPT App that lets people browse, try on, and purchase shirts from the MCP-UI shop using AI styling.',
    image: '/images/posts/side-projects-i-dont-have-time/chatgpt-app-t-shirt.png',
    tech: [
      'Next.js',
      'ChatGPT Apps SDK',
      'Postman Flows',
      'Nano Banana',
      'Shopify Headless CMS',
    ],
    youtube: 'https://www.youtube.com/watch?v=XHgxGczwERo',
    year: '2025',
  },
  {
    id: 'tbpn-video-generator',
    title: 'TBPN Video Generator',
    description:
      'A generative video tool that spins up comedic onboarding or conference stories using templates and live data.',
    image: '/images/posts/side-projects-i-dont-have-time/tbpn-tobin.png',
    tech: ['React', 'TypeScript', 'React Router', 'Remotion', 'Postman Flows', 'Nano Banana'],
    link: 'https://tbpn-video-generator.vercel.app/',
    youtube: 'https://www.youtube.com/watch?v=42B_ia64QZU&t=4s',
    year: '2025',
  },
  {
    id: 'adventures-of-fluffy',
    title: "Children's Book: The Adventures of Fluffy",
    description:
      "A fully vibecoded children's book co-created with my daughter: storyboarding, art generation, and layout.",
    image: '/images/posts/side-projects-i-dont-have-time/adventures-of-fluffy.jpeg',
    tech: ['Nano Banana', 'Gemini Pro', 'ChatGPT', 'Canva'],
    year: '2025',
  },
  {
    id: 'mcp-ui-shop',
    title: 'Shopify Store MCP-UI.shop',
    description:
      'An MCP-UI storefront built on Shopify so people can buy shirts via MCP-aware clients and apps.',
    image: '/images/posts/side-projects-i-dont-have-time/mcp-ui-shop.jpeg',
    tech: ['Shopify', 'MCP Storefront', 'MCP-UI', 'Goose'],
    link: 'https://mcp-ui.shop/',
    youtube: 'https://www.youtube.com/watch?v=cM6nYANYxFc',
    featured: true,
    year: '2025',
  },
  {
    id: 'nano-banana-time-machine',
    title: 'Time Machine with Nano Banana',
    description:
      'A photo time-travel site that transforms uploads into a different era using image generation and a lightweight upload pipeline.',
    image: '/images/posts/side-projects-i-dont-have-time/nano-banana-time-machine.jpeg',
    tech: [
      'React',
      'TypeScript',
      'Cloudflare Workers',
      'R2 Storage',
      'Postman Flows',
      'Nano Banana',
    ],
    link: 'https://iwasthere.today/',
    youtube: 'https://www.youtube.com/watch?v=y9dDVLVIGTA',
    featured: true,
    year: '2025',
  },
  {
    id: 'weather-agent-mcp-ui',
    title: 'Weather Agent with MCP-UI',
    description:
      'A generative UI weather agent that fetches the temperature and restyles itself on the fly based on any user-provided vibe.',
    image: '/images/posts/side-projects-i-dont-have-time/weather-agent.jpeg',
    tech: ['Postman Flows', 'MCP-UI', 'Weather API'],
    youtube: 'https://www.youtube.com/watch?v=z1fD9-1R_rw',
    featured: true,
    year: '2025',
  },
  {
    id: 'postman-app-launch-performance',
    title: 'Postman App Launch Performance',
    description:
      "Multi-year project to improve the launch performance of Postman's Electron application, including a public conference talk on the approach and results.",
    image: '/images/projects/postman-performance.jpeg',
    tech: ['Electron', 'Performance', 'Postman'],
    link: 'https://gitnation.com/contents/this-is-how-we-made-postman-launch-twice-as-fast',
    year: 'Apr 2023 - Apr 2025',
  },
  {
    id: 'postman-vscode-extension',
    title: 'Postman VSCode Extension',
    description:
      'Shipped the Postman VSCode extension with a small team in six months; now used by 2M+ developers. Introduced bidirectional sync across tabs and an integration-test platform.',
    image: '/images/projects/vscode-blog-new-features.jpeg',
    tech: ['VS Code', 'Extensions', 'Postman'],
    link: 'https://marketplace.visualstudio.com/items?itemName=Postman.postman-for-vscode',
    year: 'Jan 2022 - Aug 2022',
  },
  {
    id: 'one-app-micro-frontend-framework',
    title: 'One App Micro-Frontend Framework',
    description:
      'Contributor and core team member of the open source React meta-framework published after the internal implementation at American Express.',
    image: '/images/projects/one-app.png',
    tech: ['React', 'Micro-Frontends', 'Open Source'],
    github: 'https://github.com/americanexpress/one-app',
    link: 'https://github.com/americanexpress/one-app',
    year: 'Mar 2020 - Mar 2022',
  },
  {
    id: 'react-native-star-printers',
    title: 'React Native Star Printers',
    description:
      'Built a React Native bridge for Star Micronics printers after contributing to the Cordova/Ionic wrapper. The library enables printing on both iOS and Android.',
    image: '/images/projects/react-native-star-prnt.png',
    tech: ['React Native', 'iOS', 'Android'],
    link: 'https://www.npmjs.com/package/react-native-star-prnt',
    year: 'Feb 2018 - Mar 2019',
  },
]

interface Project {
  id: string
  title: string
  description: string
  image?: string
  tech: string[]
  link?: string
  x?: string
  github?: string
  youtube?: string
  featured?: boolean
  year: string
  status?: 'wip' | 'archived'
}

function ProjectsPage() {
  const { theme } = useTheme()
  const torch = theme === 'torch'
  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-4">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold text-primary">projects --list</h1>
          <div className="flex-1 h-px bg-[var(--border)]" />
          <span className="text-muted font-mono text-sm">{projects.length} items</span>
        </div>
        <p className="text-secondary">
          A collection of things I've built, contributed to, or am currently experimenting with.
        </p>
        <TorchHint />
      </header>

      {/* All Projects Grid */}
      <section className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} torch={torch} priority={index < 4} />
        ))}
      </section>

      {/* Open Source CTA */}
      <section className="border border-theme rounded-lg overflow-hidden">
        <div className="flex items-center gap-2 px-4 py-2 bg-tertiary border-b border-theme">
          <div className="flex gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <span className="text-xs text-muted font-mono ml-2">opensource.sh</span>
        </div>
        <div className="p-6 bg-secondary space-y-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-tertiary rounded-lg border border-theme">
              <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="text-primary font-semibold">Open Source</h3>
              <p className="text-secondary text-sm">
                Most of my work is open source. Check out my GitHub for more projects, contributions,
                and experiments.
              </p>
            </div>
          </div>
          <a
            href="https://github.com/infoxicator"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-tertiary rounded border border-theme hover:bg-primary transition-colors text-sm font-mono"
          >
            <span className="text-accent">{'>'}</span> view_all_repos
          </a>
        </div>
      </section>
    </div>
  )
}

function ProjectCard({ project, torch, priority }: { project: Project; torch: boolean; priority: boolean }) {
  const relit = torch && project.image && lightingMaps[project.image]
  // Primary link: prefer link, fallback to x, then youtube
  const primaryUrl = project.link || project.x || project.youtube

  return (
    <article className="relative group border border-theme rounded-lg overflow-hidden hover:border-accent transition-colors bg-secondary flex flex-col">
      {/* Image */}
      {project.image && (
        <div className="relative aspect-video overflow-hidden bg-tertiary">
          <RelightableImage
            fit="cover"
            src={project.image}
            alt={project.title}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : undefined}
            className={relit ? 'w-full h-full' : 'w-full h-full transition-transform duration-500 group-hover:scale-105'}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-secondary)] to-transparent opacity-0 group-hover:opacity-60 transition-opacity torch-image-shade" />
          {relit && (
            <span className="torch-card-spark" aria-label="3D relighting">
              <span className="torch-card-led" aria-hidden="true" /> 3D
            </span>
          )}
        </div>
      )}

      {/* Content */}
      <div className="p-4 space-y-3 flex-1 flex flex-col">
        {/* Header with year and links */}
        <div className="flex items-start justify-between gap-2">
          <div className="space-y-1 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted font-mono">{project.year}</span>
              {project.status === 'wip' && (
                <span className="px-1.5 py-0.5 text-[10px] bg-amber-500/10 text-amber-500 rounded font-mono border border-amber-500/30">
                  WIP
                </span>
              )}
            </div>
            <h2 className="text-lg font-semibold text-primary group-hover:text-accent transition-colors">
              {primaryUrl ? (
                <a
                  href={primaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-inherit after:absolute after:inset-0 focus-visible:underline"
                >
                  {project.title}
                </a>
              ) : project.title}
            </h2>
          </div>
          {/* Keep the action links above the expanded title link. */}
          <div className="flex items-center gap-1 shrink-0 relative z-10">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-tertiary transition-colors text-muted hover:text-primary"
                aria-label={`${project.title} on GitHub`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  />
                </svg>
              </a>
            )}
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-tertiary transition-colors text-muted hover:text-primary"
                aria-label={`Visit ${project.title}`}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
            {project.x && (
              <a
                href={project.x}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-tertiary transition-colors text-muted hover:text-primary"
                aria-label={`View ${project.title} on X`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            )}
            {project.youtube && (
              <a
                href={project.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded hover:bg-tertiary transition-colors text-muted hover:text-primary"
                aria-label={`Watch ${project.title} on YouTube`}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a2.99 2.99 0 0 0-2.105-2.112C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.393.574A2.99 2.99 0 0 0 .502 6.186C0 8.078 0 12 0 12s0 3.922.502 5.814a2.99 2.99 0 0 0 2.105 2.112C4.495 20.5 12 20.5 12 20.5s7.505 0 9.393-.574a2.99 2.99 0 0 0 2.105-2.112C24 15.922 24 12 24 12s0-3.922-.502-5.814zM9.75 15.5v-7l6.5 3.5-6.5 3.5z" />
                </svg>
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-secondary text-sm flex-1">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 text-xs bg-tertiary rounded text-muted font-mono"
            >
              {tech}
            </span>
          ))}
          {project.tech.length > 4 && (
            <span className="px-2 py-0.5 text-xs text-muted font-mono">
              +{project.tech.length - 4}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
