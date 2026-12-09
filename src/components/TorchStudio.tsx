import * as React from 'react'
import { useTheme } from './ThemeProvider'
import { connectTorchBeam, updateTorchSettings } from '~/utils/relighting'

const presets = [
  { id: 'tungsten', label: 'Tungsten' },
  { id: 'banana', label: 'Banana Key' },
  { id: 'neon', label: 'Neon Dual' },
  { id: 'orbit', label: 'Auto Orbit' },
] as const

const views = [
  { id: 'depth', label: 'Depth' },
  { id: 'normals', label: 'Normals' },
  { id: 'lit', label: 'Lit' },
] as const

export type TorchPreset = (typeof presets)[number]['id']
export type TorchView = (typeof views)[number]['id']

export interface TorchSettings {
  preset: TorchPreset
  view: TorchView
  intensity: number
  specular: number
}

const defaults: TorchSettings = { preset: 'tungsten', view: 'lit', intensity: 1, specular: 0.55 }
const StudioContext = React.createContext(defaults)

export function TorchBeam() {
  const { theme } = useTheme()
  const settings = React.useContext(StudioContext)
  const beam = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (beam.current) return connectTorchBeam(beam.current)
  }, [theme])

  React.useEffect(() => {
    updateTorchSettings(settings)
  }, [settings])

  return theme === 'torch' ? <div ref={beam} className="torch-beam" aria-hidden="true" /> : null
}

export function TorchStudioProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()
  const [preset, setPreset] = React.useState(defaults.preset)
  const [view, setView] = React.useState(defaults.view)
  const [intensity, setIntensity] = React.useState(defaults.intensity)
  const [specular, setSpecular] = React.useState(defaults.specular)

  return (
    <StudioContext.Provider value={{ preset, view, intensity, specular }}>
      {children}
      {theme === 'torch' && (
        <details className="torch-studio">
          <summary>
            <span className="torch-studio-light" aria-hidden="true" />
            <span className="torch-studio-heading">
              <span>Torch Studio</span>
              <span className="torch-studio-caption">NB3 NORMALS</span>
            </span>
          </summary>
          <div className="torch-studio-controls">
            <fieldset>
              <legend>Light preset</legend>
              <div className="torch-studio-presets">
                {presets.map(({ id, label }) => (
                  <button key={id} type="button" aria-pressed={preset === id} onClick={() => setPreset(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>X-Ray</legend>
              <div className="torch-studio-segments">
                {views.map(({ id, label }) => (
                  <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <StudioSlider label="Beam Intensity" value={intensity} min={35} onChange={setIntensity} />
            <StudioSlider label="Specular" value={specular} min={0} onChange={setSpecular} />
          </div>
        </details>
      )}
    </StudioContext.Provider>
  )
}

function StudioSlider({ label, value, min, onChange }: {
  label: string
  value: number
  min: number
  onChange: (value: number) => void
}) {
  const percent = Math.round(value * 100)
  return (
    <label className="torch-studio-slider">
      <span>{label} <span aria-hidden="true">{percent}%</span></span>
      <input
        type="range"
        min={min}
        max={150}
        step={5}
        value={percent}
        aria-valuetext={`${percent}%`}
        onChange={(event) => onChange(event.currentTarget.valueAsNumber / 100)}
      />
    </label>
  )
}
