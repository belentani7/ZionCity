import { useUniverse } from '../state/universe'

const TONE_RGB = {
  ok: '61, 220, 132',
  info: '122, 162, 255',
  warn: '255, 176, 32',
}

const PREFIX = {
  ok: '◆',
  info: '◇',
  warn: '▲',
}

export function Toasts() {
  const toasts = useUniverse((s) => s.toasts)
  const dismiss = useUniverse((s) => s.dismissToast)

  return (
    <div
      className="mono"
      role="status"
      aria-live="polite"
      style={{
        position: 'fixed',
        top: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 70,
        display: 'grid',
        gap: 8,
        pointerEvents: 'none',
      }}
    >
      {toasts.map((item) => {
        const rgb = TONE_RGB[item.tone] || TONE_RGB.info
        return (
          <button
            key={item.id}
            type="button"
            aria-label={`Dismiss notification: ${item.text}`}
            onClick={() => dismiss(item.id)}
            style={{
              pointerEvents: 'auto',
              padding: '10px 16px',
              fontSize: 11,
              letterSpacing: '0.14em',
              borderRadius: 8,
              border: `1px solid rgb(${rgb})`,
              color: `rgb(${rgb})`,
              background: 'var(--overlay)',
              boxShadow: `0 8px 28px rgba(0, 0, 0, 0.72), 0 0 24px rgba(${rgb}, 0.22)`,
              animation: 'toastIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              whiteSpace: 'nowrap',
            }}
          >
            {PREFIX[item.tone]} {item.text}
          </button>
        )
      })}
      <style>{`@keyframes toastIn{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}`}</style>
    </div>
  )
}
