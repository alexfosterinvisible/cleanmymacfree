import { AppShell } from '../components/AppShell'

const PROVIDERS = [
  { name: 'iCloud Drive',  status: 'connected',    size: '112 GB' },
  { name: 'Google Drive',  status: 'connected',    size: '28 GB'  },
  { name: 'Dropbox',       status: 'disconnected', size: '—'      },
  { name: 'OneDrive',      status: 'not linked',   size: '—'      },
]

const ITEMS = [
  { name: 'old_screenshots/',          meta: 'iCloud · 4,211 files',   size: '2.1 GB'  },
  { name: 'duplicate PDFs (17)',        meta: 'Drive · flagged',        size: '480 MB'  },
  { name: 'large-videos > 1GB (6)',     meta: 'iCloud',                 size: '11.8 GB' },
  { name: 'shared-with-me expired',    meta: 'Drive · not accessed 1y+', size: '3.2 GB' },
]

export default function CloudCleanup() {
  return (
    <AppShell title="Cloud Cleanup" state="REVIEW" active="cloud">
      <h1 className="ct-title">Cloud Cleanup</h1>
      <div className="ct-sub">Review files across iCloud, Drive, Dropbox, OneDrive</div>
      <div className="row" style={{ marginBottom: 10 }}>
        {PROVIDERS.map(({ name, status, size }) => (
          <div key={name} className="col card dashed" style={{ padding: 8, textAlign: 'center' }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{name}</div>
            <div className="tiny muted">{status}</div>
            <div className="mono tiny" style={{ marginTop: 4 }}>{size}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 0 }}>
        {ITEMS.map(({ name, meta, size }) => (
          <div key={name} className="lrow" style={{ padding: '8px 12px' }}>
            <span className="chk on">✓</span>
            <div className="grow">
              <div>{name}</div>
              <div className="fname">{meta}</div>
            </div>
            <span className="tag">{size}</span>
          </div>
        ))}
      </div>
      <div className="between" style={{ marginTop: 10 }}>
        <div className="note">
          Explainer: OAuth to each provider; scans for dups, old, oversized. Actions preserve cloud trash for recovery.
        </div>
        <button className="btn primary">Remove selected</button>
      </div>
    </AppShell>
  )
}
