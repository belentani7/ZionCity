import { useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { useUniverse, effectiveGalaxyCount, effectiveLineCount, TIERS } from '../state/universe'
import {
  BUILDAI_JUDAS_MANIFESTO,
  ECOSYSTEM_PLACES,
  EXTENDED_DEV_PLUGINS,
  PARALLEL_PROCESSES,
  type EcosystemPlace,
  type ParallelProcess,
} from '../data/ecosystem_hub'
import { RECOVERED_EDITIONS } from '../data/editions'

type PlaceGroupFilter = 'ALL' | EcosystemPlace['group']

export function EcosystemHub({ onCloseDrawer }: { onCloseDrawer?: () => void }) {
  const lang = useUniverse((s) => s.lang)
  const edition = useUniverse((s) => s.edition)
  const palette = useUniverse((s) => s.palette)
  const tier = useUniverse((s) => s.tier)
  const galaxy = useUniverse((s) => s.galaxy)
  const sim = useUniverse((s) => s.sim)
  const fx = useUniverse((s) => s.fx)
  const tuningHz = useUniverse((s) => s.tuningHz)
  const setEdition = useUniverse((s) => s.setEdition)
  const setPalette = useUniverse((s) => s.setPalette)
  const setGalaxy = useUniverse((s) => s.setGalaxy)
  const setSim = useUniverse((s) => s.setSim)
  const setFx = useUniverse((s) => s.setFx)
  const setTuningHz = useUniverse((s) => s.setTuningHz)
  const setArchiveTab = useUniverse((s) => s.setArchiveTab)
  const toast = useUniverse((s) => s.toast)

  const [groupFilter, setGroupFilter] = useState<PlaceGroupFilter>('ALL')
  const [activeProc, setActiveProc] = useState<ParallelProcess['id']>('guerrero')
  const [importText, setImportText] = useState('')
  const tweenRef = useRef<gsap.core.Tween | null>(null)

  const places = useMemo(
    () =>
      groupFilter === 'ALL'
        ? ECOSYSTEM_PLACES
        : ECOSYSTEM_PLACES.filter((p) => p.group === groupFilter),
    [groupFilter]
  )

  const activateProcess = (proc: ParallelProcess) => {
    setActiveProc(proc.id)
    setPalette(proc.palette)
    setTuningHz(proc.hz)
    setGalaxy({ branches: proc.branches })

    // Smooth harmonic transition driven by GSAP
    tweenRef.current?.kill()
    const proxy = {
      spin: useUniverse.getState().galaxy.spin,
      curl: useUniverse.getState().sim.curl,
      bloom: useUniverse.getState().fx.bloom,
    }
    tweenRef.current = gsap.to(proxy, {
      spin: proc.spin,
      curl: proc.curl,
      bloom: proc.bloom,
      duration: 1.2,
      ease: 'power3.out',
      onUpdate: () => {
        setGalaxy({ spin: Number(proxy.spin.toFixed(2)) })
        setSim({ curl: Number(proxy.curl.toFixed(2)) })
        setFx({ bloom: Number(proxy.bloom.toFixed(2)) })
      },
    })
    toast(`${proc.label[lang] || proc.label.es} · ${proc.hz} Hz`, 'ok')
  }

  const exportPresetJson = async () => {
    const st = useUniverse.getState()
    const payload = JSON.stringify(
      {
        ecosystem: 'BELENTANI // OMEGA CORE — JUDAS ERA',
        edition: st.edition,
        palette: st.palette,
        tuningHz: st.tuningHz,
        galaxy: st.galaxy,
        sim: st.sim,
        fx: st.fx,
        cam: st.cam,
        activeProcess: activeProc,
        exportedAt: new Date().toISOString(),
      },
      null,
      2
    )
    try {
      await navigator.clipboard.writeText(payload)
      toast('Preset JSON copiado al portapapeles', 'ok')
    } catch {
      setImportText(payload)
      toast('Preset JSON generado en el cuadro inferior', 'info')
    }
  }

  const applyPresetJson = () => {
    try {
      const parsed = JSON.parse(importText) as Record<string, unknown>
      if (typeof parsed.palette === 'string') {
        setPalette(parsed.palette as typeof palette)
      }
      if (parsed.tuningHz === 432 || parsed.tuningHz === 440) {
        setTuningHz(parsed.tuningHz)
      }
      if (parsed.galaxy && typeof parsed.galaxy === 'object') {
        setGalaxy(parsed.galaxy as Partial<typeof galaxy>)
      }
      if (parsed.sim && typeof parsed.sim === 'object') {
        setSim(parsed.sim as Partial<typeof sim>)
      }
      if (parsed.fx && typeof parsed.fx === 'object') {
        setFx(parsed.fx as Partial<typeof fx>)
      }
      toast('Preset JSON aplicado armónicamente', 'ok')
    } catch {
      toast('JSON inválido: verifica el formato', 'warn')
    }
  }

  const currentStars = effectiveGalaxyCount(useUniverse.getState())
  const currentLines = effectiveLineCount(useUniverse.getState())

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      {/* Unified BuildAI.space / Judas Era Banner */}
      <section className="obsidian-glass" style={{ padding: '22px 24px', borderRadius: 14, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.2em', color: '#ff0024' }}>
            {BUILDAI_JUDAS_MANIFESTO.headline} · {BUILDAI_JUDAS_MANIFESTO.frequency}
          </span>
          <span className="mono" style={{ fontSize: 10.5, color: '#cfaab1' }}>
            {BUILDAI_JUDAS_MANIFESTO.origin}
          </span>
        </div>

        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.62, color: '#f6e7ea', maxWidth: '72ch' }}>
          {BUILDAI_JUDAS_MANIFESTO.tagline[lang] || BUILDAI_JUDAS_MANIFESTO.tagline.es}
        </p>

        {/* 5-Phase Narrative Strip */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 8 }}>
          {BUILDAI_JUDAS_MANIFESTO.fivePhases.map((ph) => (
            <div
              key={ph.phase}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: '#050001',
                border: '1px solid rgba(255, 0, 36, 0.24)',
                display: 'grid',
                gap: 4,
              }}
            >
              <span className="mono" style={{ fontSize: 10, color: '#ff2b45', letterSpacing: '0.16em' }}>
                FASE {ph.phase} · {ph.name}
              </span>
              <span style={{ fontSize: 12, color: '#cdb6bb', lineHeight: 1.4 }}>{ph.detail}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <a
            href="https://judas-experience-13898.buildaispace.app/"
            target="_blank"
            rel="noreferrer"
            className="voyage-btn mono"
            data-active="true"
          >
            Abrir BuildAI.space Judas Experience ↗
          </a>
          <button
            type="button"
            className="voyage-btn mono"
            onClick={() => setArchiveTab('drive')}
          >
            Google Drive Vault
          </button>
          <button
            type="button"
            className="voyage-btn mono"
            onClick={() => {
              setEdition('noiacore_labs')
              onCloseDrawer?.()
            }}
          >
            NOIACORE LABS HTML
          </button>
          <button
            type="button"
            className="voyage-btn mono"
            onClick={() => {
              setEdition('zion_original')
              onCloseDrawer?.()
            }}
          >
            ZION Original HTML
          </button>
        </div>
      </section>

      {/* Interactive 4+1 Parallel OS Processes Deck (GSAP Harmonized) */}
      <section style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
            SISTEMA OPERATIVO HUMANO · 4 PROCESOS PARALELOS + HOMBRE INTEGRADO (GSAP)
          </span>
          <span className="mono" style={{ fontSize: 10.5, color: '#b89ea3' }}>
            Click para armonizar la galaxia en tiempo real
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))', gap: 10 }}>
          {PARALLEL_PROCESSES.map((proc) => {
            const active = activeProc === proc.id
            return (
              <button
                key={proc.id}
                type="button"
                className="obsidian-glass"
                onClick={() => activateProcess(proc)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderRadius: 12,
                  borderColor: active ? proc.hex : 'rgba(255,0,36,0.24)',
                  boxShadow: active ? `0 0 22px ${proc.hex}40` : undefined,
                  display: 'grid',
                  gap: 6,
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                  <span className="mono" style={{ fontSize: 10, color: proc.hex, letterSpacing: '0.16em' }}>
                    {proc.code}
                  </span>
                  <span className="mono" style={{ fontSize: 10, color: '#cbb3b8' }}>
                    {proc.hz} Hz
                  </span>
                </div>
                <strong style={{ fontSize: 15, color: '#fff' }}>
                  {proc.label[lang] || proc.label.es}
                </strong>
                <span className="mono" style={{ fontSize: 9.5, color: proc.hex }}>
                  {proc.role}
                </span>
                <span style={{ fontSize: 12, color: '#ceb8bc', lineHeight: 1.42 }}>
                  {proc.manifesto[lang] || proc.manifesto.es}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      {/* All 6 Internal Editions Quick Matrix */}
      <section style={{ display: 'grid', gap: 10 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
          EDICIONES INTERNAS CONMUTABLES ({RECOVERED_EDITIONS.length})
        </span>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {RECOVERED_EDITIONS.map((ed) => (
            <button
              key={ed.id}
              type="button"
              className="voyage-btn mono"
              data-active={edition === ed.id ? 'true' : 'false'}
              onClick={() => {
                setEdition(ed.id)
                onCloseDrawer?.()
                toast(ed.names[lang] || ed.names.es, 'ok')
              }}
            >
              {ed.code} · {ed.names[lang] || ed.names.es}
            </button>
          ))}
        </div>
      </section>

      {/* Live Diagnostics & Tool Suite */}
      <section className="obsidian-glass" style={{ padding: '18px 20px', borderRadius: 14, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
            HERRAMIENTAS &amp; DIAGNÓSTICO EN VIVO
          </span>
          <span className="mono" style={{ fontSize: 10.5, color: '#e5ced2' }}>
            TIER: {tier.toUpperCase()} · DPR MAX: {TIERS[tier].dpr}x · {tuningHz} Hz
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
          {[
            { k: 'Estrellas activas', v: currentStars.toLocaleString() },
            { k: 'Filamentos', v: currentLines.toLocaleString() },
            { k: 'Santuarios 3D', v: '72 ciudades' },
            { k: 'Pilones / Nodos Dyson', v: '120 / 480' },
            { k: 'Inscripciones 3D', v: '10 balizas' },
            { k: 'Raycasting Spatial', v: 'BVH O(log n)' },
          ].map((stat) => (
            <div
              key={stat.k}
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: '#050001',
                border: '1px solid rgba(255,0,36,0.22)',
                display: 'grid',
                gap: 2,
              }}
            >
              <span className="mono" style={{ fontSize: 9.5, color: '#b49ba0' }}>
                {stat.k}
              </span>
              <strong className="mono" style={{ fontSize: 14, color: '#ff3352' }}>
                {stat.v}
              </strong>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gap: 8 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="voyage-btn mono" onClick={exportPresetJson}>
              Copiar Preset JSON
            </button>
            <button type="button" className="voyage-btn mono" onClick={applyPresetJson}>
              Importar Preset JSON
            </button>
            <button type="button" className="voyage-btn mono" onClick={() => setArchiveTab('architects')}>
              Ver Códice Completo
            </button>
          </div>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={4}
            placeholder="Pega aquí un preset JSON de BELENTANI / NOIACORE para aplicarlo en vivo..."
            className="drive-textarea mono"
          />
        </div>
      </section>

      {/* Unified Places & Portals Matrix (16 Places) */}
      <section style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
            TODOS LOS LUGARES &amp; PORTALES DEL ECOSISTEMA ({places.length})
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(
              [
                'ALL',
                'BUILDAI_JUDAS',
                'INTERNAL_EDITION',
                'OMEGA_WEBGL',
                'NOIACORE_CODE',
                'MUSIC_RELEASES',
              ] as PlaceGroupFilter[]
            ).map((g) => (
              <button
                key={g}
                type="button"
                className="voyage-btn mono"
                data-active={groupFilter === g ? 'true' : 'false'}
                onClick={() => setGroupFilter(g)}
                style={{ minHeight: 26, fontSize: 9.5, padding: '3px 8px' }}
              >
                {g.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 12 }}>
          {places.map((pl) => (
            <article
              key={pl.id}
              className="obsidian-glass"
              style={{
                padding: '15px 17px',
                borderRadius: 12,
                borderColor: `${pl.accent}52`,
                display: 'grid',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 10, color: pl.accent, letterSpacing: '0.14em' }}>
                  {pl.code} · {pl.badge}
                </span>
              </div>
              <strong style={{ fontSize: 15, color: '#fff' }}>{pl.title}</strong>
              <span className="mono" style={{ fontSize: 10, color: '#a88f94', wordBreak: 'break-all' }}>
                {pl.subtitle}
              </span>
              <p style={{ margin: 0, fontSize: 13, color: '#ceb8bd', lineHeight: 1.48 }}>
                {pl.description[lang] || pl.description.es}
              </p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {pl.internalEdition ? (
                  <button
                    type="button"
                    className="voyage-btn mono"
                    data-active={edition === pl.internalEdition ? 'true' : 'false'}
                    onClick={() => {
                      setEdition(pl.internalEdition!)
                      onCloseDrawer?.()
                    }}
                    style={{ minHeight: 28, fontSize: 10 }}
                  >
                    {edition === pl.internalEdition ? 'Activa' : 'Abrir aquí'}
                  </button>
                ) : (
                  <a
                    href={pl.url}
                    target="_blank"
                    rel="noreferrer"
                    className="voyage-btn mono"
                    style={{ minHeight: 28, fontSize: 10 }}
                  >
                    Visitar portal ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Extended 2025/2026 Developer Plugins Matrix */}
      <section style={{ display: 'grid', gap: 12 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
          STACK DE PLUGINS &amp; HERRAMIENTAS DE DESARROLLO WEBGL / HTML ({EXTENDED_DEV_PLUGINS.length})
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 12 }}>
          {EXTENDED_DEV_PLUGINS.map((plug) => (
            <article key={plug.id} className="obsidian-glass" style={{ padding: '14px 16px', borderRadius: 12, display: 'grid', gap: 7 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="mono" style={{ fontSize: 9.5, color: plug.status === 'INSTALLED' ? '#ff3352' : '#d2b4ba', letterSpacing: '0.14em' }}>
                  {plug.ecosystem} · {plug.status}
                </span>
                <span className="mono" style={{ fontSize: 9.5, color: '#9f868b' }}>
                  {plug.license}
                </span>
              </div>
              <strong style={{ fontSize: 14.5, color: '#fff' }}>{plug.name}</strong>
              <span className="mono" style={{ fontSize: 10, color: '#c4a8ad' }}>
                {plug.creator}
              </span>
              <p style={{ margin: 0, fontSize: 12.5, color: '#cdb7bc', lineHeight: 1.46 }}>{plug.benefit}</p>
              <pre className="drive-pre mono" style={{ fontSize: 10, maxHeight: 68 }}>
                {plug.snippet}
              </pre>
              <a
                href={plug.url}
                target="_blank"
                rel="noreferrer"
                className="voyage-btn mono"
                style={{ justifySelf: 'start', minHeight: 26, fontSize: 10, padding: '2px 8px' }}
              >
                Docs ↗
              </a>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
