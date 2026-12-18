import { useId, useState, type CSSProperties } from 'react'
import {
  useUniverse,
  PALETTES,
  effectiveGalaxyCount,
  effectiveLineCount,
  type PaletteId,
  type Quality,
} from '../state/universe'
import { t } from '../i18n'
import { exporter, exportJSON } from '../webgl/Exporter'
import { pickText } from '../data/belentani'
import { PBR_SHADER_SPECS } from '../data/pbr_shader_specs'

type DeckTab = 'galaxy' | 'fluid' | 'optics' | 'camera'

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
  fmt,
}: {
  label: string
  value: number
  min: number
  max: number
  step: number
  onChange: (v: number) => void
  fmt?: (v: number) => string
}) {
  const id = useId()
  const display = fmt ? fmt(value) : value.toFixed(2)
  return (
    <div
      className="mono"
      style={{
        display: 'grid',
        gridTemplateColumns: '98px 1fr 48px',
        alignItems: 'center',
        gap: 8,
        fontSize: 11,
        letterSpacing: '0.06em',
      }}
    >
      <label
        htmlFor={id}
        style={{
          color: '#b89ea3',
          textTransform: 'uppercase',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          cursor: 'pointer',
        }}
      >
        {label}
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        aria-valuetext={display}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: '100%', accentColor: '#ff002b', height: 18, cursor: 'pointer' }}
      />
      <span style={{ color: '#ff4d6a', textAlign: 'right', fontWeight: 700 }}>{display}</span>
    </div>
  )
}

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className="mono whitespace-nowrap"
      style={{
        padding: '7px 11px',
        fontSize: 11,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        borderRadius: 7,
        border: `1px solid ${on ? '#ff002b' : 'rgba(255, 0, 43, 0.25)'}`,
        color: on ? '#ffffff' : '#a88c92',
        background: on ? 'rgba(255, 0, 43, 0.24)' : 'rgba(10, 2, 4, 0.85)',
        boxShadow: on ? '0 0 14px rgba(255, 0, 43, 0.25)' : 'none',
      }}
    >
      {label} {on ? 'ON' : 'OFF'}
    </button>
  )
}

const btnStyle: CSSProperties = {
  padding: '8px 12px',
  fontSize: 11,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
  borderRadius: 7,
  border: '1px solid rgba(255, 0, 43, 0.3)',
  background: 'rgba(12, 2, 5, 0.88)',
  color: '#f4e6e9',
}

export function ControlDeck() {
  const deckOpen = useUniverse((st) => st.deckOpen)
  const lang = useUniverse((st) => st.lang)
  const tier = useUniverse((st) => st.tier)
  const galaxy = useUniverse((st) => st.galaxy)
  const sim = useUniverse((st) => st.sim)
  const fx = useUniverse((st) => st.fx)
  const cam = useUniverse((st) => st.cam)
  const palette = useUniverse((st) => st.palette)
  const quality = useUniverse((st) => st.quality)
  const grid = useUniverse((st) => st.grid)
  const ghosted = useUniverse((st) => st.ghosted)
  const choreographyEnabled = useUniverse((st) => st.voyage.choreographyEnabled)
  const setDeckOpen = useUniverse((st) => st.setDeckOpen)
  const setGalaxy = useUniverse((st) => st.setGalaxy)
  const setSim = useUniverse((st) => st.setSim)
  const setFx = useUniverse((st) => st.setFx)
  const setCam = useUniverse((st) => st.setCam)
  const setPalette = useUniverse((st) => st.setPalette)
  const setQuality = useUniverse((st) => st.setQuality)
  const setVoyage = useUniverse((st) => st.setVoyage)
  const toggleGrid = useUniverse((st) => st.toggleGrid)
  const toggleGhosted = useUniverse((st) => st.toggleGhosted)
  const reset = useUniverse((st) => st.reset)
  const randomize = useUniverse((st) => st.randomize)

  const [tab, setTab] = useState<DeckTab>('galaxy')

  if (!deckOpen) return null

  const totalK = Math.round(
    (effectiveGalaxyCount({ tier, galaxy } as Parameters<typeof effectiveGalaxyCount>[0]) +
      effectiveLineCount({ tier, galaxy } as Parameters<typeof effectiveLineCount>[0])) /
      1000
  )
  const lineLabel = lang === 'en' ? 'Vector Lines' : lang === 'pt' ? 'Linhas 3D' : 'Líneas 3D'
  const choreoLabel = lang === 'en' ? 'ZION Curve' : 'Curva ZION'

  const s = {
    tier,
    galaxy,
    sim,
    fx,
    cam,
    palette,
    quality,
    grid,
    ghosted,
    voyage: { choreographyEnabled },
    setDeckOpen,
    setGalaxy,
    setSim,
    setFx,
    setCam,
    setPalette,
    setQuality,
    setVoyage,
    toggleGrid,
    toggleGhosted,
    reset,
    randomize,
  }

  return (
    <aside
      className="mono obsidian-glass"
      aria-label={t(lang, 'deck')}
      style={{
        position: 'fixed',
        left: '50%',
        bottom: 'calc(14px + env(safe-area-inset-bottom))',
        transform: 'translateX(-50%)',
        width: 'min(900px, calc(100vw - 24px))',
        maxHeight: '48dvh',
        zIndex: 46,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        padding: '14px 18px',
        borderRadius: 14,
        overflowY: 'auto',
      }}
    >
      {/* Top Bar: Tabs + Active 200k Element Count + Collapse */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 10,
          borderBottom: '1px solid rgba(255, 0, 43, 0.22)',
          paddingBottom: 10,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {(
            [
              { id: 'galaxy', label: t(lang, 'tab_galaxy') },
              { id: 'fluid', label: t(lang, 'tab_fluid') },
              { id: 'optics', label: t(lang, 'tab_optics') },
              { id: 'camera', label: t(lang, 'tab_camera') },
            ] as { id: DeckTab; label: string }[]
          ).map((item) => {
            const active = tab === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="voyage-btn"
                data-active={active ? 'true' : 'false'}
              >
                {item.label}
              </button>
            )
          })}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 11, color: '#ff4d6a' }}>
            {s.tier.toUpperCase()} · {totalK}k MAX
          </span>
          <button
            type="button"
            onClick={() => s.setDeckOpen(false)}
            aria-label="Hide controls"
            className="voyage-btn"
          >
            ▾ H
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {tab === 'galaxy' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px 18px' }}>
          <Slider
            label={t(lang, 'particles')}
            value={s.galaxy.count}
            min={10000}
            max={200000}
            step={5000}
            onChange={(v) => s.setGalaxy({ count: v })}
            fmt={(v) => `${Math.round(v / 1000)}k`}
          />
          <Slider
            label={lineLabel}
            value={s.galaxy.lineCount}
            min={0}
            max={200000}
            step={5000}
            onChange={(v) => s.setGalaxy({ lineCount: v })}
            fmt={(v) => `${Math.round(v / 1000)}k`}
          />
          <Slider
            label={t(lang, 'branches')}
            value={s.galaxy.branches}
            min={2}
            max={9}
            step={1}
            onChange={(v) => s.setGalaxy({ branches: v })}
            fmt={(v) => `${v}`}
          />
          <Slider
            label={t(lang, 'spin')}
            value={s.galaxy.spin}
            min={-3}
            max={3}
            step={0.05}
            onChange={(v) => s.setGalaxy({ spin: v })}
          />
          <Slider
            label={t(lang, 'radius')}
            value={s.galaxy.radius}
            min={5}
            max={36}
            step={0.5}
            onChange={(v) => s.setGalaxy({ radius: v })}
          />
          <Slider
            label={t(lang, 'chaos')}
            value={s.galaxy.randomness}
            min={0}
            max={1.2}
            step={0.01}
            onChange={(v) => s.setGalaxy({ randomness: v })}
          />
          <Slider
            label={t(lang, 'size')}
            value={s.galaxy.size}
            min={6}
            max={60}
            step={1}
            onChange={(v) => s.setGalaxy({ size: v })}
            fmt={(v) => `${v}`}
          />
          <Slider
            label={t(lang, 'twinkle')}
            value={s.galaxy.twinkle}
            min={0}
            max={1}
            step={0.01}
            onChange={(v) => s.setGalaxy({ twinkle: v })}
          />
        </div>
      )}

      {tab === 'fluid' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '10px 18px', alignItems: 'center' }}>
          <Slider
            label={t(lang, 'curl')}
            value={s.sim.curl}
            min={0}
            max={3}
            step={0.01}
            onChange={(v) => s.setSim({ curl: v })}
          />
          <Slider
            label={t(lang, 'simspeed')}
            value={s.sim.speed}
            min={0}
            max={2.5}
            step={0.01}
            onChange={(v) => s.setSim({ speed: v })}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '88px 1fr', gap: 8, fontSize: 11, alignItems: 'center' }}>
            <label htmlFor="deck-palette" style={{ color: '#b89ea3', textTransform: 'uppercase' }}>
              {t(lang, 'palette')}
            </label>
            <select
              id="deck-palette"
              value={s.palette}
              onChange={(e) => s.setPalette(e.target.value as PaletteId)}
              style={{
                background: '#090104',
                border: '1px solid rgba(255, 0, 43, 0.34)',
                borderRadius: 6,
                padding: '6px 8px',
                fontSize: 11,
                color: '#f4e6e9',
              }}
            >
              {(Object.keys(PALETTES) as PaletteId[]).map((p) => (
                <option key={p} value={p}>
                  {PALETTES[p].label}
                </option>
              ))}
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '88px 1fr', gap: 8, fontSize: 11, alignItems: 'center' }}>
            <label htmlFor="deck-quality" style={{ color: '#b89ea3', textTransform: 'uppercase' }}>
              {t(lang, 'quality')}
            </label>
            <select
              id="deck-quality"
              value={s.quality}
              onChange={(e) => s.setQuality(e.target.value as Quality)}
              style={{
                background: '#090104',
                border: '1px solid rgba(255, 0, 43, 0.34)',
                borderRadius: 6,
                padding: '6px 8px',
                fontSize: 11,
                color: '#f4e6e9',
              }}
            >
              {(['auto', 'ultra', 'high', 'balanced', 'low'] as Quality[]).map((q) => (
                <option key={q} value={q}>
                  {q.toUpperCase()}
                </option>
              ))}
            </select>
          </div>

          <div
            style={{
              gridColumn: '1 / -1',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: 8,
              paddingTop: 8,
              borderTop: '1px solid rgba(255, 0, 43, 0.16)',
            }}
          >
            {PBR_SHADER_SPECS.map((spec) => {
              const active = s.palette === spec.palette
              return (
                <button
                  key={spec.id}
                  type="button"
                  onClick={() => {
                    s.setPalette(spec.palette)
                    s.setSim({ curl: spec.curl, speed: spec.speed })
                    s.setFx({ bloom: spec.bloom, aberration: spec.aberration })
                  }}
                  style={{
                    textAlign: 'left',
                    padding: '8px 10px',
                    borderRadius: 7,
                    border: `1px solid ${active ? '#ff002b' : 'rgba(255, 0, 43, 0.2)'}`,
                    background: active ? 'rgba(255, 0, 43, 0.18)' : 'rgba(8, 1, 3, 0.8)',
                    display: 'grid',
                    gap: 3,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 9.5, color: '#ff4d6a' }}>
                    <span>{spec.code}</span>
                    <span>{spec.resolution}</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#f4e6e9' }}>
                    {pickText(spec.materialName, lang)}
                  </div>
                  <div style={{ fontSize: 10, color: '#a88c92', lineHeight: 1.35 }}>
                    {pickText(spec.shaderNote, lang)}
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {tab === 'optics' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px 18px' }}>
          <Slider
            label={t(lang, 'bloom')}
            value={s.fx.bloom}
            min={0}
            max={3}
            step={0.01}
            onChange={(v) => s.setFx({ bloom: v })}
          />
          <Slider
            label={t(lang, 'godrays')}
            value={s.fx.godRays}
            min={0}
            max={2}
            step={0.01}
            onChange={(v) => s.setFx({ godRays: v })}
          />
          <Slider
            label={t(lang, 'dof')}
            value={s.fx.dof}
            min={0}
            max={6}
            step={0.1}
            onChange={(v) => s.setFx({ dof: v })}
          />
          <Slider
            label={t(lang, 'aberration')}
            value={s.fx.aberration}
            min={0}
            max={0.006}
            step={0.0001}
            onChange={(v) => s.setFx({ aberration: v })}
            fmt={(v) => v.toFixed(4)}
          />
          <Slider
            label={t(lang, 'grain')}
            value={s.fx.grain}
            min={0}
            max={0.5}
            step={0.01}
            onChange={(v) => s.setFx({ grain: v })}
          />
          <Slider
            label={t(lang, 'vignette')}
            value={s.fx.vignette}
            min={0}
            max={1}
            step={0.01}
            onChange={(v) => s.setFx({ vignette: v })}
          />
        </div>
      )}

      {tab === 'camera' && (
        <div style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '8px 18px' }}>
            <Slider
              label={t(lang, 'drift')}
              value={s.cam.drift}
              min={0}
              max={1}
              step={0.01}
              onChange={(v) => s.setCam({ drift: v })}
            />
            <Slider
              label={t(lang, 'distance')}
              value={s.cam.distance}
              min={6}
              max={24}
              step={0.5}
              onChange={(v) => s.setCam({ distance: v })}
              fmt={(v) => v.toFixed(1)}
            />
            <Slider
              label={t(lang, 'fov')}
              value={s.cam.fov}
              min={34}
              max={78}
              step={1}
              onChange={(v) => s.setCam({ fov: v })}
              fmt={(v) => `${v}°`}
            />
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <Toggle
                label={choreoLabel}
                on={s.voyage.choreographyEnabled}
                onClick={() => s.setVoyage({ choreographyEnabled: !s.voyage.choreographyEnabled })}
              />
              <Toggle label={t(lang, 'grid')} on={s.grid} onClick={s.toggleGrid} />
              <Toggle label={t(lang, 'ghosted')} on={s.ghosted} onClick={s.toggleGhosted} />
              <Toggle
                label={t(lang, 'autoorbit')}
                on={s.cam.autoOrbit}
                onClick={() => s.setCam({ autoOrbit: !s.cam.autoOrbit })}
              />
            </div>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button type="button" style={btnStyle} onClick={s.reset}>
                {t(lang, 'reset')}
              </button>
              <button
                type="button"
                style={{ ...btnStyle, borderColor: '#ff002b', color: '#ff4d6a' }}
                onClick={s.randomize}
              >
                {t(lang, 'random')}
              </button>
              <button
                type="button"
                style={{ ...btnStyle, borderColor: '#ff2b4d', color: '#ff6b81' }}
                onClick={() => exporter.capture()}
              >
                {t(lang, 'export_png')}
              </button>
              <button
                type="button"
                style={btnStyle}
                onClick={exportJSON}
              >
                {t(lang, 'export_json')}
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
