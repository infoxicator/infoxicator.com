// Run explicitly with Node 22+ and ImageMagick. Site builds use the saved JPEGs.
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { homedir } from 'node:os'
import { basename, extname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseEnv } from 'node:util'

const root = fileURLToPath(new URL('..', import.meta.url))
const demo = join(homedir(), 'Documents/infoxicator/nb3-demos')
const postImages = '/images/posts/side-projects-i-dont-have-time'
const fixtureSource = `${postImages}/nano-banana-time-machine.jpeg`
const sources = [
  fixtureSource,
  '/profile.jpg',
  '/images/projects/chatgpt-apps-postman.png',
  '/images/projects/mcp-ui-postman.jpeg',
  `${postImages}/mcp-ui-shop.jpeg`,
  `${postImages}/adventures-of-fluffy.jpeg`,
  `${postImages}/city-quest-thumb.png`,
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

mkdirSync(join(publicDir, output), { recursive: true })
const manifest = {}
let failures = 0

for (const src of sources) {
  const stem = basename(src, extname(src))
  const maps = { normal: `${output}/${stem}_normal.jpg`, depth: `${output}/${stem}_depth.jpg` }
  const sourcePath = join(publicDir, src)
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
      } else {
        input ??= execFileSync('magick', [sourcePath, '-auto-orient', '-resize', '1536x1536>', '-strip', 'jpeg:-'])
        console.log(`Generating ${url}`)
        const bytes = await generate(input, prompts[kind])
        // Sample all maps in the source frame, regardless of Gemini's output resolution.
        execFileSync('magick', [
          '-', '-auto-orient', '-resize', `${width}x${height}!`, '-strip', '-sampling-factor', '4:4:4',
          '-quality', '91', `jpeg:${temp}`,
        ], { input: bytes })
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
