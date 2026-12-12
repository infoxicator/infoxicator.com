import type { TorchPreset, TorchSettings } from '~/components/TorchStudio'

const vertexSource = `
attribute vec2 position;
varying vec2 screenUV;

void main() {
  screenUV = position * vec2(0.5, -0.5) + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const fragmentSource = `
precision mediump float;
varying vec2 screenUV;
uniform sampler2D albedoMap;
uniform sampler2D normalMap;
uniform sampler2D depthMap;
uniform vec2 pointerUV;
uniform vec2 rimUV;
uniform vec2 crop;
uniform vec2 aspect;
uniform vec2 beamAspect;
uniform vec3 keyColor;
uniform vec3 rimColor;
uniform bool neon;
uniform bool portrait;
uniform float intensity;
uniform float specular;
uniform int view;

const float depthScale = 0.58;
const float lightHeight = 0.79;

float visibility(vec2 uv, float surfaceHeight, vec2 lightUV, float screenDistance) {
  vec2 direction = lightUV - uv;
  // Trace toward the light through the depth field. Keep the trace local and soften
  // the occlusion threshold with distance to approximate a small area light.
  float reach = min(0.88, 0.66 / max(screenDistance, 0.02));
  // Portrait depth gradients need more separation before they count as blockers.
  float bias = portrait ? 0.036 : 0.024;
  float softness = portrait ? 0.105 : 0.079;
  float occlusion = 0.0;
  for (int i = 1; i <= 8; i++) {
    float t = float(i) * reach / 8.0;
    vec2 sampleUV = uv + direction * t;
    float heightAlongRay = mix(surfaceHeight, lightHeight, t);
    float blocker = texture2D(depthMap, sampleUV).r * depthScale;
    float excess = blocker - heightAlongRay;
    float inside = step(0.0, sampleUV.x) * step(sampleUV.x, 1.0)
                 * step(0.0, sampleUV.y) * step(sampleUV.y, 1.0);
    occlusion = max(occlusion, inside * smoothstep(bias, softness + t * 0.035, excess));
  }
  return mix(portrait ? 0.45 : 0.07, 1.0, 1.0 - occlusion);
}

vec3 illuminate(vec2 uv, float depth, vec3 normal, vec3 albedo, vec2 lamp, vec3 color, float power) {
  vec2 delta = (lamp - screenUV) * aspect;
  float distance = length(delta);
  float beamDistance = length((lamp - screenUV) * beamAspect);
  float cone = 1.0 - smoothstep(0.12, 1.0, beamDistance);
  float hotspot = 1.0 - smoothstep(0.0, 0.45, beamDistance);
  if (cone <= 0.0) return vec3(0.0);

  float surfaceHeight = depth * depthScale;
  vec3 light = normalize(vec3(delta * vec2(1.0, -1.0) * 1.65, lightHeight - surfaceHeight));
  vec3 halfway = normalize(light + vec3(0.0, 0.0, 1.0));
  float lambert = max(dot(normal, light), 0.0);
  float diffuse = pow(lambert, 1.55);
  float glint = pow(max(dot(normal, halfway), 0.0), portrait ? 30.0 : 42.0) * smoothstep(0.0, 0.26, lambert);
  vec2 lightUV = (lamp - 0.5) * crop + 0.5;
  float shadow = visibility(uv, surfaceHeight, lightUV, distance);
  vec3 reflection = mix(color, vec3(1.0, 0.95, 0.88), 0.24);
  return (albedo * diffuse * color + glint * (portrait ? 0.48 : 0.62) * specular * reflection)
       * (cone * (1.0 + 0.36 * hotspot) * shadow * power * intensity);
}

void main() {
  vec2 uv = (screenUV - 0.5) * crop + 0.5;
  if (view == 1) {
    gl_FragColor = vec4(texture2D(normalMap, uv).rgb, 1.0);
    return;
  }
  float depth = texture2D(depthMap, uv).r;
  if (view == 2) {
    gl_FragColor = vec4(vec3(depth), 1.0);
    return;
  }

  vec2 sway = clamp(pointerUV - 0.5, -0.6, 0.6);
  uv = clamp(uv + sway * crop * (depth - 0.45) * 0.024, 0.5 - crop * 0.5, 0.5 + crop * 0.5);
  depth = texture2D(depthMap, uv).r;
  vec3 albedo = pow(texture2D(albedoMap, uv).rgb, vec3(2.2));
  vec3 normal = normalize(texture2D(normalMap, uv).rgb * 2.0 - 1.0 + vec3(0.0, 0.0, 0.001));
  // The page shroud also attenuates the fill. Keep enough albedo for both layers.
  vec3 fill = neon ? vec3(0.30, 0.34, 0.43) : vec3(0.33, 0.36, 0.41);
  if (portrait) fill += vec3(0.04);
  vec3 lit = albedo * pow(fill, vec3(2.2));
  lit += illuminate(uv, depth, normal, albedo, pointerUV, keyColor, 1.9);
  if (neon) {
    lit += illuminate(uv, depth, normal, albedo, rimUV, rimColor, 1.55);
  }

  // Preserve the linear midtones, then ease bright peaks into a filmic shoulder.
  // Scale RGB together so the shoulder preserves the hue of the key.
  float peak = max(max(lit.r, lit.g), lit.b);
  float shoulder = 0.5 + 0.5 * (1.0 - exp(-2.0 * max(peak - 0.5, 0.0)));
  lit *= min(1.0, shoulder / max(peak, 0.0001));
  gl_FragColor = vec4(pow(max(lit, 0.0), vec3(1.0 / 2.2)), 1.0);
}
`

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
const coarsePointerQuery = '(hover: none), (pointer: coarse)'
const desktopRenderEdge = 1024
const mobileRenderEdge = 768

type Point = { x: number; y: number }
type Color = [number, number, number]
type ImageSet = [HTMLImageElement, HTMLImageElement, HTMLImageElement]
type TextureSet = {
  users: number
  images?: ImageSet | null
  textures?: WebGLTexture[] | null
}
type Surface = {
  context: CanvasRenderingContext2D
  source: string
  entry: TextureSet
  fit?: 'cover'
}

const keyColors: Record<TorchPreset, Color> = {
  tungsten: [255, 204, 146],
  banana: [255, 225, 53],
  neon: [64, 238, 255],
  orbit: [255, 204, 146],
}
const rimColor: Color = [255, 57, 198]
const linearColors = Object.fromEntries(
  Object.entries(keyColors).map(([preset, color]) => [preset, toLinear(color)])
) as Record<TorchPreset, Color>
const linearRim = toLinear(rimColor)

function toLinear(color: Color): Color {
  const [r, g, b] = color.map((channel) => (channel / 255) ** 2.2)
  return [r, g, b]
}

function createRelighter(gl: WebGLRenderingContext) {
  const program = gl.createProgram()
  const vertices = gl.createBuffer()

  function dispose() {
    gl.useProgram(null)
    gl.deleteBuffer(vertices)
    gl.deleteProgram(program)
  }

  try {
    if (!program || !vertices) throw new Error('WebGL resource allocation failed')
    for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
      const shader = gl.createShader(type)
      if (!shader) throw new Error('WebGL shader allocation failed')
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      const compiled = gl.getShaderParameter(shader, gl.COMPILE_STATUS)
      if (compiled) gl.attachShader(program, shader)
      gl.deleteShader(shader)
      if (!compiled) throw new Error('WebGL shader compilation failed')
    }

    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error('WebGL program linking failed')
    gl.useProgram(program)

    const position = gl.getAttribLocation(program, 'position')
    gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(position)
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE)
    const uniformNames = [
      'albedoMap', 'normalMap', 'depthMap', 'pointerUV', 'rimUV', 'crop', 'aspect',
      'beamAspect', 'keyColor', 'rimColor', 'neon', 'portrait', 'intensity', 'specular', 'view',
    ] as const
    const uniforms = Object.fromEntries(uniformNames.map((name) => [name, gl.getUniformLocation(program, name)])) as
      Record<(typeof uniformNames)[number], WebGLUniformLocation | null>
    const samplers = [uniforms.albedoMap, uniforms.normalMap, uniforms.depthMap]
    samplers.forEach((sampler, index) => gl.uniform1i(sampler, index))
    gl.uniform3f(uniforms.rimColor, ...linearRim)

    const isCoarse = typeof window !== 'undefined' && window.matchMedia(coarsePointerQuery).matches
    const maxTextureEdge = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE), isCoarse ? mobileRenderEdge : desktopRenderEdge)
    const staging = document.createElement('canvas')
    const stagingContext = staging.getContext('2d')

    function upload(images: ImageSet) {
      const textures: WebGLTexture[] = []
      try {
        images.forEach((image, index) => {
          const texture = gl.createTexture()
          if (!texture) throw new Error('WebGL texture allocation failed')
          textures.push(texture)
          gl.activeTexture(gl.TEXTURE0 + index)
          gl.bindTexture(gl.TEXTURE_2D, texture)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
          const scale = maxTextureEdge / Math.max(image.naturalWidth, image.naturalHeight)
          let pixels: TexImageSource = image
          if (scale < 1 && stagingContext) {
            staging.width = Math.max(1, Math.round(image.naturalWidth * scale))
            staging.height = Math.max(1, Math.round(image.naturalHeight * scale))
            stagingContext.drawImage(image, 0, 0, staging.width, staging.height)
            pixels = staging
          }
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, pixels)
        })
        if (gl.getError() !== gl.NO_ERROR) throw new Error('WebGL texture upload failed')
        return textures
      } catch {
        textures.forEach((texture) => gl.deleteTexture(texture))
        return null
      } finally {
        staging.width = staging.height = 1
      }
    }

    return {
      upload,
      draw(
        textures: WebGLTexture[], imageAspect: number, surface: Surface, rect: DOMRect,
        primary: Point, rim: Point, radius: number, { preset, view, intensity, specular }: TorchSettings
      ) {
        const { canvas } = surface.context
        const shortEdge = Math.min(rect.width, rect.height)
        const scale = surface.fit === 'cover' ? rect.width / rect.height / imageAspect : 1
        textures.forEach((texture, index) => {
          gl.activeTexture(gl.TEXTURE0 + index)
          gl.bindTexture(gl.TEXTURE_2D, texture)
        })
        gl.viewport(0, gl.drawingBufferHeight - canvas.height, canvas.width, canvas.height)
        gl.uniform2f(uniforms.pointerUV, (primary.x - rect.left) / rect.width, (primary.y - rect.top) / rect.height)
        gl.uniform2f(uniforms.rimUV, (rim.x - rect.left) / rect.width, (rim.y - rect.top) / rect.height)
        gl.uniform2f(uniforms.crop, Math.min(1, scale), Math.min(1, 1 / scale))
        gl.uniform2f(uniforms.aspect, rect.width / shortEdge, rect.height / shortEdge)
        gl.uniform2f(uniforms.beamAspect, rect.width / radius, rect.height / radius)
        gl.uniform3f(uniforms.keyColor, ...linearColors[preset])
        gl.uniform1i(uniforms.portrait, surface.source === '/profile.jpg' ? 1 : 0)
        gl.uniform1i(uniforms.neon, preset === 'neon' ? 1 : 0)
        gl.uniform1f(uniforms.intensity, intensity)
        gl.uniform1f(uniforms.specular, specular)
        gl.uniform1i(uniforms.view, view === 'normals' ? 1 : view === 'depth' ? 2 : 0)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
      },
      dispose,
    }
  } catch (error) {
    dispose()
    throw error
  }
}

const textureCache = new Map<string, TextureSet>()
const surfaces = new Set<Surface>()
const maxIdleSets = 16
let resizeObserver: ResizeObserver | undefined
let beam: HTMLDivElement | undefined
let settings: TorchSettings | undefined
let pointer: Point | undefined
let motion: MediaQueryList | undefined
let coarsePointer: MediaQueryList | undefined
let frame = 0

// Fast Refresh can replace this dependency without running its dispose hook.
const hotWindow = import.meta.hot && typeof window !== 'undefined'
  ? window as Window & { __torchWebGL?: { canvas: HTMLCanvasElement; release?: () => void } }
  : undefined
let webglCanvas: HTMLCanvasElement | undefined
let gl: WebGLRenderingContext | null | undefined
let renderer: ReturnType<typeof createRelighter> | undefined
let rendererFailed = false

async function loadImage(src: string, existing?: HTMLImageElement | null) {
  if (existing && existing.complete && existing.naturalWidth > 0) {
    await existing.decode().catch(() => undefined)
    return existing
  }
  const image = new Image()
  image.decoding = 'async'
  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve()
    image.onerror = () => reject(new Error(`Could not load ${src}`))
    image.src = src
  })
  // Some browsers reject decode() for an otherwise drawable animated image.
  await image.decode().catch(() => undefined)
  return image
}

export function registerRelightSurface(
  canvas: HTMLCanvasElement,
  source: string,
  maps: { normal: string; depth: string },
  fit?: 'cover',
  sourceImage?: HTMLImageElement | null,
) {
  const context = canvas.getContext('2d', { alpha: false })
  if (!context) {
    canvas.dataset.fallback = ''
    return
  }

  const key = JSON.stringify([source, maps.normal, maps.depth])
  let entry = textureCache.get(key)
  if (!entry) {
    const pending: TextureSet = { users: 0 }
    entry = pending
    void Promise.all([loadImage(source, sourceImage), loadImage(maps.normal), loadImage(maps.depth)])
      .then((images) => {
        pending.images = images
        scheduleFrame()
      })
      .catch(() => {
        pending.images = null
        for (const s of surfaces) {
          if (s.entry === pending) s.context.canvas.dataset.fallback = ''
        }
        if (!pending.users && textureCache.get(key) === pending) textureCache.delete(key)
      })
  } else if (entry.images === null || entry.textures === null) {
    canvas.dataset.fallback = ''
  }
  textureCache.delete(key)
  textureCache.set(key, entry)
  entry.users++

  const surface = { context, source, entry, fit }
  surfaces.add(surface)
  resizeObserver ??= new ResizeObserver(scheduleFrame)
  resizeObserver.observe(canvas)
  scheduleFrame()

  return () => {
    resizeObserver?.unobserve(canvas)
    surfaces.delete(surface)
    delete canvas.dataset.ready
    delete canvas.dataset.fallback
    entry.users--
    if (!entry.users && (entry.images === null || entry.textures === null)) {
      textureCache.delete(key)
    }
    trimTextureCache()
  }
}

function trimTextureCache() {
  const idle = [...textureCache].filter(([, entry]) => !entry.users)
  for (const [key, entry] of idle.slice(0, Math.max(0, idle.length - maxIdleSets))) {
    entry.textures?.forEach((texture) => gl?.deleteTexture(texture))
    textureCache.delete(key)
  }
}

function handleContextLost(event: Event) {
  event.preventDefault()
  renderer = undefined
  for (const entry of textureCache.values()) entry.textures = undefined
  for (const { context } of surfaces) delete context.canvas.dataset.ready
}

function handleContextRestored() {
  rendererFailed = false
  scheduleFrame()
}

function getRenderer() {
  if (gl === undefined) {
    if (hotWindow) {
      const shared = hotWindow.__torchWebGL ??= { canvas: document.createElement('canvas') }
      shared.release?.()
      shared.release = releaseRenderer
      webglCanvas = shared.canvas
    } else {
      webglCanvas = document.createElement('canvas')
    }
    gl = webglCanvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
    webglCanvas.addEventListener('webglcontextlost', handleContextLost)
    webglCanvas.addEventListener('webglcontextrestored', handleContextRestored)
  }
  if (!gl || gl.isContextLost() || rendererFailed) return
  try {
    renderer ??= createRelighter(gl)
    return renderer
  } catch {
    rendererFailed = true
  }
}

export function updateTorchSettings(next: TorchSettings) {
  settings = next
  scheduleFrame()
}

export function connectTorchBeam(element: HTMLDivElement) {
  beam = element
  motion = window.matchMedia(reducedMotionQuery)
  coarsePointer = window.matchMedia(coarsePointerQuery)

  const move = (event: PointerEvent) => {
    if (motion?.matches || event.pointerType === 'touch' || coarsePointer?.matches) return
    pointer = { x: event.clientX, y: event.clientY }
    scheduleFrame()
  }
  const reset = () => {
    pointer = undefined
    scheduleFrame()
  }
  const leave = (event: PointerEvent) => {
    if (!event.relatedTarget && event.pointerType !== 'touch') reset()
  }
  const updateMotion = () => {
    if (motion?.matches) delete element.dataset.lit
    reset()
  }

  window.addEventListener('pointerdown', move, { passive: true })
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerout', leave, { passive: true })
  window.addEventListener('blur', reset)
  window.addEventListener('resize', scheduleFrame)
  window.addEventListener('scroll', scheduleFrame, { capture: true, passive: true })
  motion.addEventListener('change', updateMotion)
  coarsePointer.addEventListener('change', reset)
  scheduleFrame()

  return () => {
    window.removeEventListener('pointerdown', move)
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerout', leave)
    window.removeEventListener('blur', reset)
    window.removeEventListener('resize', scheduleFrame)
    window.removeEventListener('scroll', scheduleFrame, true)
    motion?.removeEventListener('change', updateMotion)
    coarsePointer?.removeEventListener('change', reset)
    cancelAnimationFrame(frame)
    frame = 0
    beam = motion = coarsePointer = pointer = undefined
  }
}

function scheduleFrame() {
  if (!frame && beam && settings && !motion?.matches) frame = requestAnimationFrame(drawFrame)
}

function drawFrame(time: number) {
  frame = 0
  if (!beam || !settings || motion?.matches) return

  const width = document.documentElement.clientWidth
  const height = window.innerHeight
  const isMobile = Boolean(coarsePointer?.matches)
  const radius = isMobile
    ? Math.max(210, Math.min(340, Math.min(width, height) * 0.62))
    : Math.max(240, Math.min(500, Math.min(width, height) * 0.56))
  const orbit = settings.preset === 'orbit' && settings.view === 'lit'
  const phase = time * (2 * Math.PI / 4800)
  const center = { x: width * 0.5, y: height * 0.5 }
  const primary = orbit
    ? { x: width * (0.5 + 0.28 * Math.cos(phase)), y: height * (0.5 + 0.29 * Math.sin(phase)) }
    : isMobile
      ? center
      : pointer ?? center
  const rim = { x: width - primary.x, y: height - primary.y }
  const ready = [...surfaces]
    .filter(({ entry }) => entry.images && entry.textures !== null)
    .map((surface) => ({ surface, rect: surface.context.canvas.getBoundingClientRect() }))

  beam.toggleAttribute('data-lit', settings.view === 'lit')
  beam.toggleAttribute('data-neon', settings.preset === 'neon')
  const style = beam.style
  style.setProperty('--torch-radius', `${radius}px`)
  style.setProperty('--torch-x', `${primary.x}px`)
  style.setProperty('--torch-y', `${primary.y}px`)
  style.setProperty('--torch-rim-x', `${rim.x}px`)
  style.setProperty('--torch-rim-y', `${rim.y}px`)
  style.setProperty('--torch-center-darkness', String(Math.max(0, 1 - settings.intensity)))
  style.setProperty('--torch-glow', String(0.25 * settings.intensity))
  style.setProperty('--torch-key', keyColors[settings.preset].join(' '))
  style.setProperty('--torch-rim', rimColor.join(' '))

  const shared = ready.length ? getRenderer() : undefined
  let hasMoreWarmup = false
  if (shared && webglCanvas) {
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2)
    // Full-width article figures can be much larger than project thumbnails.
    // Match the texture resolution cap to bound the work per figure.
    const maxCanvasEdge = isMobile ? mobileRenderEdge : desktopRenderEdge
    let offscreenWarmed = 0
    for (const { surface, rect } of ready) {
      const { context, entry } = surface
      if (!rect.width || !rect.height || !entry.images || gl?.isContextLost()) continue
      const { canvas } = context
      const inView = rect.bottom >= -60 && rect.top <= height + 60 && rect.right >= -60 && rect.left <= width + 60
      if (!inView) {
        // Pre-warm off-screen surfaces one per frame so they are already relit
        // before entering the viewport, without blocking scroll frames.
        if (canvas.dataset.ready !== undefined) continue
        if (offscreenWarmed >= 1) {
          hasMoreWarmup = true
          continue
        }
        offscreenWarmed++
      }

      entry.textures ??= shared.upload(entry.images)
      if (!entry.textures) {
        canvas.dataset.fallback = ''
        continue
      }

      const scale = Math.min(dpr, maxCanvasEdge / Math.max(rect.width, rect.height))
      const pixelWidth = Math.max(1, Math.round(rect.width * scale))
      const pixelHeight = Math.max(1, Math.round(rect.height * scale))
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight
      // Render and copy each tile in the same frame. Grow the backing buffer
      // only when necessary so differently sized images can share it cheaply.
      if (webglCanvas.width < pixelWidth) webglCanvas.width = pixelWidth
      if (webglCanvas.height < pixelHeight) webglCanvas.height = pixelHeight
      const [albedo] = entry.images
      shared.draw(entry.textures, albedo.naturalWidth / albedo.naturalHeight, surface, rect, primary, rim, radius, settings)
      context.drawImage(webglCanvas, 0, 0, pixelWidth, pixelHeight, 0, 0, pixelWidth, pixelHeight)
      canvas.dataset.ready = ''
    }
  } else if (rendererFailed || gl === null) {
    for (const { surface } of ready) {
      surface.context.canvas.dataset.fallback = ''
    }
  }
  if (orbit || hasMoreWarmup) scheduleFrame()
}

function releaseRenderer() {
  cancelAnimationFrame(frame)
  frame = 0
  resizeObserver?.disconnect()
  webglCanvas?.removeEventListener('webglcontextlost', handleContextLost)
  webglCanvas?.removeEventListener('webglcontextrestored', handleContextRestored)
  for (const entry of textureCache.values()) {
    entry.textures?.forEach((texture) => gl?.deleteTexture(texture))
    entry.textures = undefined
  }
  renderer?.dispose()
  renderer = undefined
  rendererFailed = true
}

if (import.meta.hot) {
  import.meta.hot.dispose(() => {
    if (hotWindow?.__torchWebGL?.release === releaseRenderer) {
      releaseRenderer()
      delete hotWindow.__torchWebGL.release
    }
  })
}
