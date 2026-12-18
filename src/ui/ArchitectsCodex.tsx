import { useMemo, useState } from 'react'
import { useUniverse } from '../state/universe'
import {
  WEBGL_ARCHITECTS,
  WEBGL_OPTIMIZATION_CHECKLIST,
} from '../data/webgl_architects'
import {
  BELENTANI_LORE_DOSSIERS,
  NOIACORE_IDENTITY,
  NOIACORE_PROJECTS,
  evaluateSystemOne,
} from '../data/noiacore_lore'
import { NOIACORE_LABS_HTML_URL } from '../data/editions'

export function ArchitectsCodex() {
  const lang = useUniverse((s) => s.lang)
  const setEdition = useUniverse((s) => s.setEdition)
  const setVoyage = useUniverse((s) => s.setVoyage)

  const [coherence, setCoherence] = useState(0.8)
  const [tension, setTension] = useState(0.42)
  const [serenity, setSerenity] = useState(0.6)
  const [entropy, setEntropy] = useState(0.24)
  const [filter, setFilter] = useState<'ALL' | 'ACTIVE' | 'NATIVE_PATTERN' | 'RECOMMENDED'>('ALL')

  const s1 = useMemo(
    () => evaluateSystemOne({ coherence, tension, serenity, entropy }),
    [coherence, tension, serenity, entropy]
  )

  const architects = useMemo(
    () => (filter === 'ALL' ? WEBGL_ARCHITECTS : WEBGL_ARCHITECTS.filter((a) => a.statusInApp === filter)),
    [filter]
  )

  return (
    <div style={{ display: 'grid', gap: 22 }}>
      {/* Identity Header */}
      <section className="obsidian-glass" style={{ padding: '20px 22px', borderRadius: 14, display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'grid', gap: 4 }}>
            <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.2em', color: '#ff0024' }}>
              {NOIACORE_IDENTITY.handle.toUpperCase()} · {NOIACORE_IDENTITY.releaseWindow}
            </span>
            <h2 style={{ margin: 0, fontSize: 22, color: '#ffffff' }}>
              {NOIACORE_IDENTITY.founder} · Ecosistema &amp; Plugins WebGL
            </h2>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="voyage-btn mono"
              data-active="true"
              onClick={() => {
                setEdition('noiacore_labs')
                setVoyage({ drawerOpen: false })
              }}
            >
              Abrir NOIACORE LABS
            </button>
            <a href={NOIACORE_LABS_HTML_URL} target="_blank" rel="noreferrer" className="voyage-btn mono">
              HTML ↗
            </a>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, color: '#d8c2c6', lineHeight: 1.55 }}>
          Dominios: <strong>{NOIACORE_IDENTITY.domains.join(' · ')}</strong> · Sello:{' '}
          <strong>{NOIACORE_IDENTITY.label}</strong>
        </p>
      </section>

      {/* Interactive System-1 Router Simulator */}
      <section className="obsidian-glass" style={{ padding: '18px 20px', borderRadius: 14, display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: 10.5, letterSpacing: '0.18em', color: '#ff3352' }}>
            SIMULADOR DETERMINISTA · SYSTEM-ONE-UNIFIED (POST /v1/systemone)
          </span>
          <span className="mono" style={{ fontSize: 10.5, color: '#ff8a9c' }}>
            {s1.route} · {s1.deterministicHash} · conf {(s1.confidence * 100).toFixed(0)}%
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
          <label className="mono" style={{ display: 'grid', gap: 6, fontSize: 10.5, color: '#e2ccd0' }}>
            <span>Coherence: {coherence.toFixed(2)}</span>
            <input type="range" min={0} max={1} step={0.01} value={coherence} onChange={(e) => setCoherence(parseFloat(e.target.value))} />
          </label>
          <label className="mono" style={{ display: 'grid', gap: 6, fontSize: 10.5, color: '#e2ccd0' }}>
            <span>Tension: {tension.toFixed(2)}</span>
            <input type="range" min={0} max={1} step={0.01} value={tension} onChange={(e) => setTension(parseFloat(e.target.value))} />
          </label>
          <label className="mono" style={{ display: 'grid', gap: 6, fontSize: 10.5, color: '#e2ccd0' }}>
            <span>Serenity: {serenity.toFixed(2)}</span>
            <input type="range" min={0} max={1} step={0.01} value={serenity} onChange={(e) => setSerenity(parseFloat(e.target.value))} />
          </label>
          <label className="mono" style={{ display: 'grid', gap: 6, fontSize: 10.5, color: '#e2ccd0' }}>
            <span>Entropy: {entropy.toFixed(2)}</span>
            <input type="range" min={0} max={1} step={0.01} value={entropy} onChange={(e) => setEntropy(parseFloat(e.target.value))} />
          </label>
        </div>

        <p style={{ margin: 0, fontSize: 13.5, color: '#f3e3e6' }}>
          <strong>Acción:</strong> {s1.action} <span style={{ color: '#b89ea3' }}>— {s1.rationale}</span>
        </p>
      </section>

      {/* Active Optimization Checklist */}
      <section style={{ display: 'grid', gap: 10 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
          OPTIMIZACIONES ACTIVAS EN ESTA GALAXIA
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
          {WEBGL_OPTIMIZATION_CHECKLIST.map((opt) => (
            <div key={opt.title} className="obsidian-glass" style={{ padding: '14px 16px', borderRadius: 12, display: 'grid', gap: 6 }}>
              <span className="mono" style={{ fontSize: 9.5, color: '#ff3352', letterSpacing: '0.16em' }}>
                {opt.status}
              </span>
              <strong style={{ fontSize: 13.5, color: '#fff' }}>{opt.title}</strong>
              <p style={{ margin: 0, fontSize: 12.5, color: '#c8b1b6', lineHeight: 1.48 }}>{opt.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WebGL Creators Codex */}
      <section style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
            CREADORES &amp; PLUGINS OPEN-SOURCE WEBGL / THREE.JS ({architects.length})
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {(['ALL', 'ACTIVE', 'NATIVE_PATTERN', 'RECOMMENDED'] as const).map((f) => (
              <button
                key={f}
                type="button"
                className="voyage-btn mono"
                data-active={filter === f ? 'true' : 'false'}
                onClick={() => setFilter(f)}
                style={{ minHeight: 26, fontSize: 10, padding: '3px 9px' }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 12 }}>
          {architects.map((arch) => (
            <article key={arch.id} className="obsidian-glass" style={{ padding: '16px 18px', borderRadius: 12, display: 'grid', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 10, color: '#ff3352', letterSpacing: '0.12em' }}>
                  {arch.creator} ({arch.handle})
                </span>
                <span className="mono" style={{ fontSize: 10, color: '#e5cdd1' }}>
                  {arch.starsLabel}
                </span>
              </div>
              <strong style={{ fontSize: 15, color: '#ffffff' }}>{arch.plugin}</strong>
              <p style={{ margin: 0, fontSize: 13, color: '#cfb9be', lineHeight: 1.5 }}>
                {arch.summary[lang] || arch.summary.es}
              </p>
              <span className="mono" style={{ fontSize: 10, color: '#ff7086' }}>
                {arch.impactMetric}
              </span>
              <pre className="drive-pre mono" style={{ fontSize: 10.5, maxHeight: 88 }}>
                {arch.techniqueSnippet}
              </pre>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: 9.5, color: '#a58c91' }}>
                  {arch.category} · {arch.statusInApp}
                </span>
                <a href={arch.repoUrl} target="_blank" rel="noreferrer" className="voyage-btn mono" style={{ minHeight: 26, fontSize: 10, padding: '2px 8px' }}>
                  Repo ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* NOIACORE Projects */}
      <section style={{ display: 'grid', gap: 12 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
          REPOSITORIOS &amp; OBRAS · BELENTANI7 / NOIACORE
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 12 }}>
          {NOIACORE_PROJECTS.map((proj) => (
            <article key={proj.id} className="obsidian-glass" style={{ padding: '16px 18px', borderRadius: 12, display: 'grid', gap: 8, borderColor: `${proj.accent}55` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="mono" style={{ fontSize: 10, color: proj.accent, letterSpacing: '0.14em' }}>
                  {proj.code} · {proj.status}
                </span>
                <span className="mono" style={{ fontSize: 10, color: '#b49ba0' }}>
                  {proj.domain}
                </span>
              </div>
              <strong style={{ fontSize: 15.5, color: '#fff' }}>{proj.title}</strong>
              <p style={{ margin: 0, fontSize: 13, color: '#cfb9be', lineHeight: 1.5 }}>
                {proj.summary[lang] || proj.summary.es}
              </p>
              <span style={{ fontSize: 12, color: '#e6b8bf', fontStyle: 'italic' }}>{proj.loreConnection}</span>
              {proj.repo && (
                <a href={proj.repo} target="_blank" rel="noreferrer" className="voyage-btn mono" style={{ justifySelf: 'start', minHeight: 26, fontSize: 10 }}>
                  GitHub ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Expanded Lore Dossiers */}
      <section style={{ display: 'grid', gap: 12 }}>
        <span className="mono" style={{ fontSize: 11, letterSpacing: '0.18em', color: '#ff2b45' }}>
          DOSSIERS DE CANON · THE JUDAS EXPERIENCE · OMEGA · ZION · NOIACORE
        </span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 12 }}>
          {BELENTANI_LORE_DOSSIERS.map((d) => (
            <article key={d.id} className="obsidian-glass" style={{ padding: '16px 18px', borderRadius: 12, display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <span className="mono" style={{ fontSize: 10, color: '#ff3352', letterSpacing: '0.14em' }}>
                  {d.era}
                </span>
                <span className="mono" style={{ fontSize: 10, color: '#c4a8ad' }}>
                  {d.frequencyHz} Hz
                </span>
              </div>
              <strong style={{ fontSize: 16, color: '#fff' }}>{d.title}</strong>
              <span style={{ fontSize: 12.5, color: '#d7b5bc' }}>{d.subtitle}</span>
              <p style={{ margin: 0, fontSize: 13, color: '#ceb8bd', lineHeight: 1.54 }}>
                {d.summary[lang] || d.summary.es}
              </p>
              <div style={{ display: 'grid', gap: 4, borderLeft: '2px solid #ff0024', paddingLeft: 10 }}>
                {d.canonQuotes.map((q) => (
                  <em key={q} style={{ fontSize: 12.5, color: '#f2e0e4' }}>
                    «{q}»
                  </em>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
