// Run explicitly with Node 22+ and ImageMagick. Site builds use the saved JPEGs.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, dirname, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseEnv } from 'node:util'

const root = fileURLToPath(new URL('..', import.meta.url))
const demo = join(homedir(), 'Documents/infoxicator/nb3-demos')
const postImages = '/images/posts/side-projects-i-dont-have-time'
const fixtureSource = `${postImages}/nano-banana-time-machine.jpeg`
const articles = {
  'mcp-isnt-dead-mcp-best-practices-are': [
    'cover.jpg',
    'everyone-gets-an-mcp-server.png',
    'fastmcp-openapi-converter.jpg',
    'mcp-context-window.jpg',
    'mario-zechner-blog-post.jpg',
    'jeremiah-lowin-talk.png',
    'postman-toolsets.jpg',
    'workflow-tools-comparison.jpg',
    'wild-code-mode.png',
    'tool-search-context.jpg',
    'code-mode-execution.jpg',
    'cloudflare-token-comparison.jpg',
    'github-label-distribution.jpg',
  ],
  'mcp-won-now-what-designing-mcp-servers-in-2026': [
    'cover.jpg',
    'call-an-ambulance.png',
    'openapi-to-mcp-again.png',
    'code-mode-inception.png',
    'client-vs-server-code-mode.jpg',
    '2026-mcp-design-playbook.jpg',
  ],
}
const articleSources = Object.entries(articles).flatMap(([slug, files]) =>
  files.map(file => `/images/posts/${slug}/${file}`),
)
// Planar UI and logo thumbnails use a shallow relief derived from the source.
const reliefSources = new Set([
  '/og-main.png',
  '/images/projects/mcp-apps-low-res.gif',
  '/images/projects/one-app.png',
  '/images/projects/vscode-blog-new-features.jpeg',
  '/images/projects/react-native-star-prnt.png',
])
const sources = [
  fixtureSource,
  '/profile.jpg',
  '/images/projects/nb3-demos.jpg',
  '/images/projects/vercel-board-bots.jpg',
  '/images/projects/drawlings-3d.jpg',
  '/images/projects/multi-agent-mcp-events.jpg',
  '/images/projects/postman-mcp-events.jpg',
  '/images/projects/t3code-grokbot-mcp-events.jpg',
  '/images/projects/mcp-expansions-birthday.jpg',
  '/images/projects/f1-race-engineer.jpg',
  '/images/projects/pong-luna-vs-jev.jpg',
  '/images/projects/postman-mcp-cli-scripts.jpg',
  '/images/projects/doom-in-slack.jpg',
  '/images/projects/chatgpt-apps-postman.png',
  '/images/projects/mcp-ui-postman.jpeg',
  `${postImages}/mcp-ui-shop.jpeg`,
  `${postImages}/adventures-of-fluffy.jpeg`,
  `${postImages}/city-quest-thumb.png`,
  `${postImages}/sterling-postman.png`,
  `${postImages}/chatgpt-app-t-shirt.png`,
  `${postImages}/tbpn-tobin.png`,
  `${postImages}/weather-agent.jpeg`,
  '/images/projects/postman-performance.jpeg',
  ...reliefSources,
  ...articleSources,
]
const prompts = {
  normal: 'Generate a pixel-aligned camera-space 3D surface normals map of this exact image using standard XYZ-to-RGB encoding (R=X right, G=Y up, B=Z toward camera, mapped from [-1,1] to [0,255]). Keep exact alignment and composition. Return the full frame with no cropping, added borders, text or legend.',
  depth: 'Generate a pixel-aligned grayscale depth map of this exact image where closer surfaces are brighter (white = nearest) and farther surfaces are darker (black = farthest). Preserve exact alignment and silhouettes. Return the full frame with no cropping, added borders, text or legend.',
}
const fixtures = { normal: 'normals_0.jpg', depth: 'depth_0.jpg' }
const endpoint = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent'
const publicDir = join(root, 'public')
const output = '/images/lighting-maps'
const force = process.argv.slice(2).includes('--force')
let apiKey

async function generate(input, prompt) {
  if (!apiKey) {
    const envFile = join(demo, '.env.local')
    apiKey = process.env.GEMINI_API_KEY ||
      (existsSync(envFile) && parseEnv(readFileSync(envFile, 'utf8')).GEMINI_API_KEY)
    if (!apiKey) throw new Error('Set GEMINI_API_KEY or provide the demo .env.local')
  }

  let response
  try {
    response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [
          { inlineData: { mimeType: 'image/jpeg', data: input.toString('base64') } },
          { text: prompt },
        ] }],
        generationConfig: { responseModalities: ['IMAGE'], imageConfig: { imageSize: '1K' } },
      }),
      signal: AbortSignal.timeout(120_000),
    })
  } catch (error) {
    throw new Error(`Gemini request failed (${error.cause?.code ?? error.name})`)
  }
  if (!response.ok) throw new Error(`Gemini returned HTTP ${response.status}`)

  const body = await response.json()
  const image = body.candidates?.[0]?.content?.parts?.find(({ inlineData }) =>
    ['image/jpeg', 'image/png'].includes(inlineData?.mimeType)
  )?.inlineData
  if (!image?.data) throw new Error('Gemini returned no JPEG or PNG')
  return Buffer.from(image.data, 'base64')
}

function writeRelief(sourcePath, target, kind, width, height) {
  // Limit relief processing resolution. All textures share the full source framing.
  const scale = Math.min(1, 1024 / Math.max(width, height))
  const w = Math.round(width * scale)
  const h = Math.round(height * scale)
  const luma = execFileSync('magick', [
    sourcePath, '-auto-orient', '-background', '#181818', '-alpha', 'remove',
    '-resize', `${w}x${h}!`, '-colorspace', 'gray', '-blur', '0x1.5', '-depth', '8', 'gray:-',
  ])
  const size = `${w}x${h}`
  if (kind === 'depth') {
    const depth = luma.map(value => 100 + Math.round(value * 0.20))
    execFileSync('magick', ['-size', size, '-depth', '8', 'gray:-', '-quality', '91', `jpeg:${target}`], { input: depth })
    return
  }

  const normals = Buffer.alloc(w * h * 3)
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (luma[y * w + Math.max(x - 1, 0)] - luma[y * w + Math.min(x + 1, w - 1)]) / 220
      const dy = (luma[Math.min(y + 1, h - 1) * w + x] - luma[Math.max(y - 1, 0) * w + x]) / 220
      const length = Math.hypot(dx, dy, 1)
      const index = (y * w + x) * 3
      normals[index] = Math.round((dx / length + 1) * 127.5)
      normals[index + 1] = Math.round((dy / length + 1) * 127.5)
      normals[index + 2] = Math.round((1 / length + 1) * 127.5)
    }
  }
  execFileSync('magick', [
    '-size', size, '-depth', '8', 'rgb:-', '-sampling-factor', '4:4:4', '-quality', '91', `jpeg:${target}`,
  ], { input: normals })
}

const manifest = {}
let failures = 0

for (const src of sources) {
  const stem = basename(src, extname(src))
  const parentDir = basename(dirname(src))
  const mapDir = Object.hasOwn(articles, parentDir) ? `${output}/${parentDir}` : output
  const maps = { normal: `${mapDir}/${stem}_normal.jpg`, depth: `${mapDir}/${stem}_depth.jpg` }
  mkdirSync(join(publicDir, mapDir), { recursive: true })
  // WebGL uploads the first frame of animated images as a static texture.
  const sourcePath = join(publicDir, src) + (extname(src) === '.gif' ? '[0]' : '')
  const [width, height] = execFileSync('magick', [sourcePath, '-auto-orient', '-format', '%w %h', 'info:'], {
    encoding: 'utf8',
  }).trim().split(' ').map(Number)
  let input

  // Each successful map is saved immediately so a partial run can resume without API calls.
  const results = await Promise.allSettled(Object.entries(maps).map(async ([kind, url]) => {
    const dest = join(publicDir, url)
    if (!force && existsSync(dest)) return
    const temp = `${dest}.${process.pid}.tmp`
    try {
      const fixture = src === fixtureSource && join(demo, 'probe/fixtures', fixtures[kind])
      if (fixture && existsSync(fixture)) {
        writeFileSync(temp, readFileSync(fixture))
        console.log(`Reused fixture for ${url}`)
      } else if (reliefSources.has(src)) {
        writeRelief(sourcePath, temp, kind, width, height)
        console.log(`Derived relief for ${url}`)
      } else {
        input ??= execFileSync('magick', [sourcePath, '-auto-orient', '-resize', '1536x1536>', '-strip', 'jpeg:-'])
        console.log(`Generating ${url}`)
        const bytes = await generate(input, prompts[kind])
        // Cap lighting maps at 960px on the longest edge (still >2x retina on cards)
        // while keeping exact source framing so downloads stay tiny and fast.
        const mapArgs = kind === 'depth'
          ? ['-', '-auto-orient', '-resize', `${width}x${height}!`, '-resize', '960x960>', '-colorspace', 'gray', '-strip', '-quality', '80', `jpeg:${temp}`]
          : ['-', '-auto-orient', '-resize', `${width}x${height}!`, '-resize', '960x960>', '-strip', '-sampling-factor', '4:4:4', '-quality', '82', `jpeg:${temp}`]
        execFileSync('magick', mapArgs, { input: bytes })
      }
      renameSync(temp, dest)
    } finally {
      rmSync(temp, { force: true })
    }
  }))
  for (const result of results) {
    if (result.status === 'rejected') {
      failures++
      console.error(`${src}: ${result.reason.message}`)
    }
  }
  if (Object.values(maps).every((url) => existsSync(join(publicDir, url)))) {
    manifest[src] = { ...maps, width, height }
  }
}

writeFileSync(join(root, 'src/data/lightingMaps.ts'), `// Generated by scripts/generate-lighting-maps.mjs.
type LightingMap = { normal: string; depth: string; width: number; height: number }

export const lightingMaps: Partial<Record<string, LightingMap>> = ${JSON.stringify(manifest, null, 2)}
`)
console.log(`${Object.keys(manifest).length} image(s) with both lighting maps`)
if (failures) process.exitCode = 1
