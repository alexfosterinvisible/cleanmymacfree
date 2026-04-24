import { useState } from 'react'
import { AppShell } from '../components/AppShell'

const APPS = [
  { name: 'Figma',           size: '124.3', meta: 'v125 → v128',               action: 'update',    tag: 'acc'  },
  { name: 'Slack',           size: '220.1', meta: 'v4.38 → v4.42',             action: 'update',    tag: 'acc'  },
  { name: 'Adobe Reader',    size: '812.0', meta: 'last used 8 months ago',    action: 'uninstall', tag: 'warn' },
  { name: 'VLC',             size: '88.4',  meta: 'up to date',                action: null,        tag: ''     },
  { name: 'Zoom',            size: '412.0', meta: 'v5.17 (current)',           action: null,        tag: ''     },
  { name: 'Logitech Options', size: null,   meta: 'leftover files (app gone)', action: 'remove',    tag: 'warn' },
]

const FILTERS = ['All 142', 'Updates 7', 'Unused 12', 'Leftovers 3', '32-bit 0']

export default function Applications() {
  const [filter, setFilter] = useState(0)

  return (
    <AppShell title="Applications" state="REVIEW" active="apps">
      <h1 className="ct-title">Applications</h1>
      <div className="ct-sub">Uninstaller + updater · 142 apps · 38 GB</div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
        {FILTERS.map((t, i) => (
          <span
            key={t}
            className={`tag ${filter === i ? 'acc' : ''}`}
            style={{ padding: '4px 10px', cursor: 'pointer' }}
            onClick={() => setFilter(i)}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="card" style={{ padding: 0 }}>
        {APPS.map(({ name, size, meta, action, tag }) => (
          <div key={name} className="lrow" style={{ padding: '10px 12px' }}>
            <span className="chk" />
            <span className="sb-icon">{name[0]}</span>
            <div className="grow">
              <div style={{ fontWeight: 600 }}>{name}</div>
              <div className="fname">{size && `${size} MB · `}{meta}</div>
            </div>
            {tag && <span className={`tag ${tag}`}>{action}</span>}
            <button className="btn sm ghost">Open</button>
          </div>
        ))}
      </div>
      <div className="note" style={{ marginTop: 10 }}>
        Explainer: unified table · filter tabs · multi-select bulk actions. Leftover detection for apps dragged to Trash manually.
      </div>
    </AppShell>
  )
}
