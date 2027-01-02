export interface PlateRelatedLink {
  label: string
  href: string
  internalPostId?: string
}

export interface KaomojiPlate {
  id: string
  plateNumber: string
  romanNumeral: string
  medium: string
  title: string
  primaryUrl: string
  year: string
  description: string
  tech: string[]
  art: string
  relatedLinks: PlateRelatedLink[]
}

export const kaomojiPlates: KaomojiPlate[] = [
  {
    id: 'plate-01',
    plateNumber: '01',
    romanNumeral: 'I',
    medium: 'MCP APPS · SEP-3415 · LIVE VOICE WS',
    title: 'F1 Race Engineer (MCP Events & Live Voice)',
    primaryUrl: 'https://github.com/infoxicator/mcp-events-grand-prix',
    year: 'Nov – Dec 2026',
    description:
      'An F1 racing game inside an MCP App streaming live telemetry and Chaos Mode events (rain, yellow flags, safety cars) via MCP Events so ChatGPT proactively calls pit strategy over team radio—later extended to Live Voice over realtime MCP WebSockets.',
    tech: ['MCP Apps', 'MCP Events', 'Realtime WebSockets', 'ChatGPT Live Voice'],
    art: [
      "    '  .    .    ~ ~ ~ ~ ~ ~ ~ ~ ~ ~    '    .",
      "  .      '   ~ ~ ~ ~               ~ ~ ~ ~  .",
      '    ____            .---.',
      '   |  __\\          /  _  \\____',
      '   | |  \\\\________/  / \\______\\________',
      '   |_|   |  [01]  |  \\_/   ____        \\______',
      "     '---' .---.  |_______/    \\_______ .---. \\__",
      "          ( (O) )======================( (O) )---'",
      "           '---'                        '---'",
      '  - - - - - - - - - - - - - - - - - - - - - - - - -',
      '   PIT WALL  )))  "BOX NOW — SAFETY CAR DEPLOYED"',
      '                  (・_・)ゞ   MCP EVENTS · VOICE WS',
    ].join('\n'),
    relatedLinks: [
      {
        label: 'MCP Events Demo (X)',
        href: 'https://x.com/Infoxicador/status/2125263736663683076',
      },
      {
        label: 'Live Voice Demo (X)',
        href: 'https://x.com/Infoxicador/status/2137943791659073595',
      },
      {
        label: 'Realtime Ext Repo',
        href: 'https://github.com/infoxicator/mcp-ext-realtime',
      },
      {
        label: 'Essay: MCP in 2027',
        href: '/tool-calling-was-just-the-warm-up-mcp-in-2027',
        internalPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
      },
    ],
  },
  {
    id: 'plate-02',
    plateNumber: '02',
    romanNumeral: 'II',
    medium: 'MCP EVENTS · AMBIENT HARDWARE · MULTI-AGENT',
    title: 'Echo Spot Home for Agents',
    primaryUrl: 'https://x.com/Infoxicador/status/2132506095683792914',
    year: 'Dec 2026',
    description:
      'Gave GrokBot, Muse, and Dot a dedicated tabletop home inside an old Amazon Alexa Echo Spot connected through native MCP Events—no laptop on Tailscale required to keep agents reachable.',
    tech: ['MCP Events', 'Amazon Echo Spot', 'GrokBot', 'Muse', 'ChatGPT Dot'],
    art: [
      '                  . - ~ ~ ~ - .',
      "              , '   .-------.   ' ,",
      "            ,     .'  03:14  '.     ,",
      '           ,     /   _______   \\     ,',
      '          ,     |   | · · · |   |     ,',
      '          ,     |   |_______|   |     ,',
      '           ,     \\    echo     /     ,',
      "            ,     '.  spot   .'     ,",
      "              ,     '-------'     ,",
      "            ____' - , _ _ _ , - '____",
      "  ---------'                       '---------",
      '',
      '   GROKBOT          MUSE            DOT',
      '   (－_－) zzZ      (・ω・)ﾉ        (°▽°)/',
    ].join('\n'),
    relatedLinks: [
      {
        label: 'Watch 4m17s Demo (X)',
        href: 'https://x.com/Infoxicador/status/2132506095683792914',
      },
      {
        label: 'Board Agents Thread (X)',
        href: 'https://x.com/Infoxicador/status/2130336211147387133',
      },
      {
        label: 'Essay: MCP in 2027',
        href: '/tool-calling-was-just-the-warm-up-mcp-in-2027',
        internalPostId: 'tool-calling-was-just-the-warm-up-mcp-in-2027',
      },
    ],
  },
  {
    id: 'plate-03',
    plateNumber: '03',
    romanNumeral: 'III',
    medium: 'WEBGL · NORMAL MAPS · LAYERED PHYSICS',
    title: 'NB3 Lab (Torch Mode & Demos)',
    primaryUrl: 'https://nb3-demos.vercel.app',
    year: 'Dec 2026',
    description:
      'A collection of interactive Nano Banana 3 experiments exploring layered SVG physics (Drop Gravity), live DOM text editing in photos (Inspect Reality), 2.5D portal dioramas (Infinite Myst), and build-time 3D relighting (Torch Mode).',
    tech: ['Nano Banana 3', 'Three.js', 'WebGL', 'Matter.js'],
    art: [
      '   (✧_✧)ノ━☆',
      '            ` . _',
      "            \\  .  ' - . _    +---------------+",
      "             \\   :   .    ' -|  LAYER 01     |",
      '              \\  .   :   .  /|  +---------------+',
      '               \\   :   .   / |  |  LAYER 02     |',
      '                \\  .   :  /  +--|  +---------------+',
      '                 \\   :   /   .  |  |  TORCH BEAM   |',
      '                  \\  .  /   :   +--|   . : * : .   |',
      '                   \\   /   .       |  . : * * : .  |',
      '                    \\ /   :        +---------------+',
      "  -------------------'------------------------------",
    ].join('\n'),
    relatedLinks: [
      {
        label: 'Open NB3 Lab',
        href: 'https://nb3-demos.vercel.app',
      },
      {
        label: 'Launch Thread (X)',
        href: 'https://x.com/Infoxicador/status/2130705837467242543',
      },
    ],
  },
  {
    id: 'plate-04',
    plateNumber: '04',
    romanNumeral: 'IV',
    medium: 'PAPER-TO-3D · WEBGL · GENERATIVE ASSETS',
    title: 'Drawlings 3D',
    primaryUrl: 'https://drawlings.vercel.app/',
    year: 'Dec 2026',
    description:
      'A weekend project built with my kids that turns their printed paper drawings into playable 3D characters inside a winter village—color a sheet, snap a photo, and watch the sketch step into WebGL.',
    tech: ['3D', 'WebGL', 'AI Generation', 'Vercel'],
    art: [
      '                              .-----------.',
      '   +-------------------+     /|          /|',
      '   |  SKETCHBOOK p.04  |    +-----------+ |',
      '   |  ---------------  |    | |         | |',
      '   |      /\\_/\\        |    | +---------|-+',
      '   |     ( o.o )       |    |/  WIRE    |/',
      "   |      > ^ <   . . .|    '-----------'",
      '   |                   |       /     \\',
      '   |  ___/\\________   /|    ><(((º>   (ﾉ◕ヮ◕)ﾉ',
      '   |                 / |',
      "   +----------------+-'     2D PAPER  -->  WEBGL 3D",
    ].join('\n'),
    relatedLinks: [
      {
        label: 'Try Drawlings',
        href: 'https://drawlings.vercel.app/',
      },
      {
        label: 'Demo Post (X)',
        href: 'https://x.com/Infoxicador/status/2129226651439694271',
      },
    ],
  },
  {
    id: 'plate-05',
    plateNumber: '05',
    romanNumeral: 'V',
    medium: 'MCP-UI · SHOPIFY STOREFRONT · GENERATIVE UI',
    title: 'MCP-UI Shop & Generative UI',
    primaryUrl: 'https://mcp-ui.shop/',
    year: '2025',
    description:
      'An MCP-UI storefront built on Shopify so people can browse, style, and purchase shirts directly inside MCP-aware clients and apps—paired with live Generative UI experiments across Postman and ChatGPT.',
    tech: ['Shopify', 'MCP Storefront', 'MCP-UI', 'Goose'],
    art: [
      '   ______________________________________________',
      '  /  /  /  /  /  /  /  /  /  /  /  /  /  /  /  / \\',
      "  '--'--'--'--'--'--'--'--'--'--'--'--'--'--'--'--'",
      '  |   .------------------.    .---------------.   |',
      '  |   |   MCP-UI.SHOP    |    |  o----T----o  |   |',
      '  |   |  ==============  |    |      / \\      |   |',
      '  |   |     __    __     |    |    /|   |\\    |   |',
      '  |   |   _|  |__|  |_   |    |   /_|___|_\\   |   |',
      '  |   |  |__  TEE   __|  |    |     |   |     |   |',
      '  |   |     |______|     |    |     |___|     |   |',
      "  |   '------------------'    '---------------'   |",
      "  '-----------------------------------------------'",
      '       [( ˘▾˘ )]   SHOPIFY · MCP-UI · GENERATIVE UI',
    ].join('\n'),
    relatedLinks: [
      {
        label: 'Visit MCP-UI.shop',
        href: 'https://mcp-ui.shop/',
      },
      {
        label: 'YouTube Demo',
        href: 'https://www.youtube.com/watch?v=cM6nYANYxFc',
      },
      {
        label: 'Essay: Rethinking UI',
        href: '/rethinkin-ui-in-agent-driven-systems',
        internalPostId: 'rethinkin-ui-in-agent-driven-systems',
      },
    ],
  },
  {
    id: 'plate-06',
    plateNumber: '06',
    romanNumeral: 'VI',
    medium: 'POSTMAN · SEP-3415 · SKILLS OVER MCP',
    title: 'Postman MCP Events & Skills over MCP',
    primaryUrl: 'https://x.com/Infoxicador/status/2127784399274193070',
    year: 'Dec 2026',
    description:
      'Shipped official MCP Events (SEP-3415) across Postman desktop, CLI, and Agent Mode with push, poll, and a built-in free HTTPS webhook—alongside Skills over MCP for personalized skill delivery per user login.',
    tech: ['MCP Events', 'Skills over MCP', 'Postman CLI', 'Agent Mode'],
    art: [
      '        .---.       ~ ~ ~        +----------------+',
      '       (  *  )  )))  PUSH  )))   |  SKILL: CLI    |',
      "        '---'       ~ ~ ~       +----------------++",
      '         /|\\                    |  SKILL: AGENT  ||',
      '    ____/_|_\\____              +----------------+||',
      "   [  SEP-3415   ]  POLL <---  |  SKILL: POSTMAN||'",
      "   [  MCP ROUTER ]             |  ==============|'",
      "   '-------------'             +----------------+",
      '',
      '    (⊃｡•́‿•̀｡)⊃━═   SKILLS OVER MCP · APP · CLI',
    ].join('\n'),
    relatedLinks: [
      {
        label: 'MCP Events Demo (X)',
        href: 'https://x.com/Infoxicador/status/2127784399274193070',
      },
      {
        label: 'Skills over MCP Demo (X)',
        href: 'https://x.com/Infoxicador/status/2131043431178809741',
      },
      {
        label: 'Essay: Designing MCP Servers',
        href: '/mcp-won-now-what-designing-mcp-servers-in-2026',
        internalPostId: 'mcp-won-now-what-designing-mcp-servers-in-2026',
      },
    ],
  },
  {
    id: 'plate-07',
    plateNumber: '07',
    romanNumeral: 'VII',
    medium: 'NANO BANANA · CLOUDFLARE WORKERS · R2',
    title: 'Nano Banana Time Machine',
    primaryUrl: 'https://iwasthere.today/',
    year: '2025',
    description:
      'A photo time-travel site that transforms portrait uploads into another historical era using Nano Banana image generation, Postman Flows, and a lightweight Cloudflare Workers + R2 upload pipeline.',
    tech: ['React', 'Cloudflare Workers', 'R2 Storage', 'Postman Flows', 'Nano Banana'],
    art: [
      '           .------.                  .---.',
      "    .-----'  TIME  '----------------' 1969'-----.",
      '    |  [===]          .-------.         ( o )   |',
      "    |               .'  .---.  '.               |",
      "    |   ERA DIAL   /  .' / \\ '.  \\   SHUTTER    |",
      '    |   --------  |  |  | + |  |  |  1/250s     |',
      "    |   < 1920     \\  '. \\ / .'  /              |",
      "    |   * 1969      '.  '---'  .'    iwasthere  |",
      "    |   > 1995        '-------'        .today   |",
      "    '-------------------------------------------'",
      '',
      '       [◉°]   (☆_☆)    NANO BANANA · CLOUDFLARE R2',
    ].join('\n'),
    relatedLinks: [
      {
        label: 'Visit iwasthere.today',
        href: 'https://iwasthere.today/',
      },
      {
        label: 'YouTube Demo',
        href: 'https://www.youtube.com/watch?v=y9dDVLVIGTA',
      },
      {
        label: 'Essay: Side Projects',
        href: '/sideprojects-i-dont-have-time-for-that',
        internalPostId: 'sideprojects-i-dont-have-time-for-that',
      },
    ],
  },
]
