import * as React from 'react'
import { useTheme } from './ThemeProvider'
import { lightingMaps } from '~/data/lightingMaps'
import { reducedMotionQuery, registerRelightSurface } from '~/utils/relighting'

interface ImageProps extends Pick<React.ComponentPropsWithoutRef<'img'>, 'className' | 'loading' | 'width' | 'height'> {
  src: string
  alt: string
  fit?: 'cover'
}

type Maps = NonNullable<(typeof lightingMaps)[string]>

export function RelightableImage({ fit, ...props }: ImageProps) {
  const maps = lightingMaps[props.src]
  if (!maps) return <img {...props} style={fit && { objectFit: fit }} />
  return <MappedImage key={props.src} {...props} fit={fit} maps={maps} />
}

function MappedImage({ className, fit, maps, width, height, ...props }: ImageProps & { maps: Maps }) {
  const { theme } = useTheme()
  const imageRef = React.useRef<HTMLImageElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const [visible, setVisible] = React.useState(false)
  const active = theme === 'torch' && visible
  const useMapDimensions = width == null && height == null

  React.useEffect(() => {
    const image = imageRef.current
    if (theme !== 'torch' || !image) return

    const motion = window.matchMedia(reducedMotionQuery)
    const observer = new IntersectionObserver((entries) => {
      const entry = entries.at(-1)
      if (entry) setVisible(entry.isIntersecting && !motion.matches)
    })
    const update = () => {
      if (motion.matches) {
        observer.disconnect()
        observer.takeRecords()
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

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!active || !canvas) return
    return registerRelightSurface(canvas, props.src, maps, fit)
  }, [active, fit, maps, props.src])

  return (
    <span className={`relightable-image ${className ?? ''}`}>
      <img
        ref={imageRef}
        {...props}
        width={useMapDimensions ? maps.width : width}
        height={useMapDimensions ? maps.height : height}
        className={fit && 'relightable-image-cover'}
      />
      {active && <canvas ref={canvasRef} className="relightable-image-canvas" aria-hidden="true" />}
    </span>
  )
}
