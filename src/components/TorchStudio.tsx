import * as React from 'react'
import { useTheme } from './ThemeProvider'

const presets = [
  { id: 'tungsten', label: 'Tungsten' },
  { id: 'neon', label: 'Neon Dual' },
  { id: 'orbit', label: 'Auto Orbit' },
] as const

const views = [
  { id: 'lit', label: 'Lit' },
  { id: 'normals', label: 'Normals' },
  { id: 'depth', label: 'Depth' },
] as const

export type TorchPreset = (typeof presets)[number]['id']
export type TorchView = (typeof views)[number]['id']

const StudioContext = React.createContext<{ preset: TorchPreset; view: TorchView }>({
  preset: 'tungsten',
  view: 'lit',
})

export function useTorchStudio() {
  return React.useContext(StudioContext)
}

export function TorchStudioProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()
  const [preset, setPreset] = React.useState<TorchPreset>('tungsten')
  const [view, setView] = React.useState<TorchView>('lit')

  return (
    <StudioContext.Provider value={{ preset, view }}>
      {children}
      {theme === 'torch' && (
        <details className="torch-studio">
          <summary>
            <span className="torch-studio-light" aria-hidden="true" />
            Torch Studio
          </summary>
          <div className="torch-studio-controls">
            <fieldset>
              <legend>Light preset</legend>
              <div className="torch-studio-options">
                {presets.map(({ id, label }) => (
                  <button key={id} type="button" aria-pressed={preset === id} onClick={() => setPreset(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend>X-Ray</legend>
              <div className="torch-studio-options">
                {views.map(({ id, label }) => (
                  <button key={id} type="button" aria-pressed={view === id} onClick={() => setView(id)}>
                    {label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </details>
      )}
    </StudioContext.Provider>
  )
}
