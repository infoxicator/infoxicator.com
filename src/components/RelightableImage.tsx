import * as React from 'react'
import { useTheme } from './ThemeProvider'
import { useTorchStudio } from './TorchStudio'
import { lightingMaps } from '~/data/lightingMaps'
import { createRelighter } from '~/utils/relighting'

interface ImageProps extends Pick<React.ComponentPropsWithoutRef<'img'>, 'className' | 'loading'> {
  src: string
  alt: string
  fit?: 'cover'
}

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'
let torchPointer: { x: number; y: number } | undefined
type Maps = NonNullable<(typeof lightingMaps)[string]>

export function RelightableImage({ fit, ...props }: ImageProps) {
  const maps = lightingMaps[props.src]
  if (!maps) return <img {...props} style={fit && { objectFit: fit }} />
  return <MappedImage key={props.src} {...props} fit={fit} maps={maps} />
}

function MappedImage({ className, fit, maps, ...props }: ImageProps & { maps: Maps }) {
  const { theme } = useTheme()
  const imageRef = React.useRef<HTMLImageElement>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const image = imageRef.current
    if (theme !== 'torch' || !image) return

    const motion = window.matchMedia(reducedMotionQuery)
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting && !motion.matches))
    const update = () => {
      if (motion.matches) {
        observer.disconnect()
        setVisible(false)
      } else {
        observer.observe(image)
      }
    }
    update()
    motion.addEventListener('change', update)
    return () => {
      observer.disconnect()
      motion.removeEventListener('change', update)
      setVisible(false)
    }
  }, [theme])

  return (
    <span className={`relightable-image ${className ?? ''}`}>
      <img
        ref={imageRef}
        {...props}
        width={maps.width}
        height={maps.height}
        className={fit && 'relightable-image-cover'}
      />
      {theme === 'torch' && visible && <RelightingCanvas imageRef={imageRef} maps={maps} fit={fit} />}
    </span>
  )
}

async function loadImage(src: string) {
  const image = new Image()
  image.src = src
  await image.decode()
  return image
}

function RelightingCanvas({
  imageRef,
  maps,
  fit,
}: {
  imageRef: React.RefObject<HTMLImageElement | null>
  maps: Maps
  fit?: 'cover'
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const [generation, setGeneration] = React.useState(0)
  const studio = useTorchStudio()
  const settings = React.useRef(studio)
  const requestDraw = React.useRef<() => void>(null)

  React.useEffect(() => {
    settings.current = studio
    requestDraw.current?.()
  }, [studio])

  React.useEffect(() => {
    const canvas = canvasRef.current
    const image = imageRef.current
    if (!canvas || !image) return

    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false })
    if (!gl) return
    const surface = canvas

    let renderer: ReturnType<typeof createRelighter> | undefined
    let frame = 0
    let disposed = false
    let x = 0.5
    let y = 0.5

    const scheduleFrame = () => {
      if (!frame && renderer && !gl.isContextLost()) frame = requestAnimationFrame(draw)
    }

    const draw = (time: number) => {
      frame = 0
      if (!renderer || gl.isContextLost()) return
      const rect = surface.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.max(1, Math.round(rect.width * dpr))
      const height = Math.max(1, Math.round(rect.height * dpr))
      if (surface.width !== width) surface.width = width
      if (surface.height !== height) surface.height = height

      const pointer = torchPointer
      const studio = settings.current
      const { preset, view } = studio
      const orbit = preset === 'orbit' && view === 'lit'
      const phase = time * (2 * Math.PI / 4800)
      const targetX = orbit ? 0.5 + 0.48 * Math.cos(phase) : pointer ? (pointer.x - rect.left) / rect.width : 0.5
      const targetY = orbit ? 0.5 + 0.30 * Math.sin(2 * phase) : pointer ? (pointer.y - rect.top) / rect.height : 0.5
      const moving = Math.hypot((targetX - x) * rect.width, (targetY - y) * rect.height) > 0.2
      x = moving ? x + (targetX - x) * 0.2 : targetX
      y = moving ? y + (targetY - y) * 0.2 : targetY
      renderer.draw(width, height, rect.width, rect.height, x, y, studio)
      surface.dataset.ready = ''
      if (orbit || (view === 'lit' && moving)) scheduleFrame()
    }

    const contextLost = (event: Event) => {
      event.preventDefault()
      delete surface.dataset.ready
    }
    const contextRestored = () => setGeneration((previous) => previous + 1)

    requestDraw.current = scheduleFrame
    const resize = new ResizeObserver(scheduleFrame)
    resize.observe(image)
    window.addEventListener('pointermove', scheduleFrame, { passive: true })
    window.addEventListener('pointerout', scheduleFrame, { passive: true })
    window.addEventListener('blur', scheduleFrame)
    window.addEventListener('resize', scheduleFrame)
    window.addEventListener('scroll', scheduleFrame, { capture: true, passive: true })
    surface.addEventListener('webglcontextlost', contextLost)
    surface.addEventListener('webglcontextrestored', contextRestored)
    void Promise.all([image.decode(), loadImage(maps.normal), loadImage(maps.depth)])
      .then(([, normal, depth]) => {
        if (disposed || gl.isContextLost()) return
        renderer = createRelighter(gl, [image, normal, depth], fit)
        scheduleFrame()
      })
      .catch(() => {
        // Keep the underlying image visible if decoding or WebGL setup fails.
      })

    return () => {
      disposed = true
      requestDraw.current = null
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('pointermove', scheduleFrame)
      window.removeEventListener('pointerout', scheduleFrame)
      window.removeEventListener('blur', scheduleFrame)
      window.removeEventListener('resize', scheduleFrame)
      window.removeEventListener('scroll', scheduleFrame, true)
      surface.removeEventListener('webglcontextlost', contextLost)
      surface.removeEventListener('webglcontextrestored', contextRestored)
      delete surface.dataset.ready
      renderer?.dispose()
      // Browsers can retain detached contexts until GC. Release the context as
      // cards leave view, without touching a canvas whose effect is restarting.
      if (!surface.isConnected && !gl.isContextLost()) {
        gl.getExtension('WEBGL_lose_context')?.loseContext()
      }
    }
  }, [fit, generation, imageRef, maps])

  return <canvas ref={canvasRef} className="relightable-image-canvas" aria-hidden="true" />
}

export function TorchBeam() {
  const { theme } = useTheme()

  React.useEffect(() => {
    if (theme !== 'torch') return
    const root = document.documentElement
    const motion = window.matchMedia(reducedMotionQuery)
    let frame = 0
    const move = (event: PointerEvent) => {
      if (motion.matches) return
      torchPointer = { x: event.clientX, y: event.clientY }
      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0
          if (!torchPointer) return
          root.style.setProperty('--torch-x', `${torchPointer.x}px`)
          root.style.setProperty('--torch-y', `${torchPointer.y}px`)
        })
      }
    }
    const reset = () => {
      torchPointer = undefined
      root.style.removeProperty('--torch-x')
      root.style.removeProperty('--torch-y')
    }
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) reset()
    }

    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerout', leave, { passive: true })
    window.addEventListener('blur', reset)
    motion.addEventListener('change', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerout', leave)
      window.removeEventListener('blur', reset)
      motion.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
      reset()
    }
  }, [theme])

  return null
}
