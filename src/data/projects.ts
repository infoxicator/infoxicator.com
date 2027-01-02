export interface Project {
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

export const projects: Project[] = [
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
    github: 'https://github.com/infoxicator/mcp-events-grand-prix',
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

export function getAllProjects(): Project[] {
  return projects
}

export function getProjectById(id: string): Project | undefined {
  return projects.find((project) => project.id === id)
}

export function getProjectPrimaryUrl(project: Project): string | undefined {
  return project.link || project.x || project.youtube || project.github
}
