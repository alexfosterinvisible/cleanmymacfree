import { AppShell } from '../components/AppShell'

const CATEGORIES = [
  { name: 'Duplicates',     detail: '41 sets · 890 MB'   },
  { name: 'Similar photos', detail: '128 pairs · 1.4 GB' },
  { name: 'Screenshots',    detail: '612 files · 3.8 GB' },
  { name: 'Old downloads',  detail: '82 files · 2.1 GB'  },
  { name: 'Video junk',     detail: '12 files · 680 MB'  },
]

const PHOTOS = [
  { file: 'IMG_0421.HEIC', keep: true  },
  { file: 'IMG_0422.HEIC', keep: false },
  { file: 'IMG_0423.HEIC', keep: false },
  { file: 'IMG_0424.HEIC', keep: false },
]

export default function MyClutter() {
  return (
    <AppShell title="My Clutter" state="REVIEW" active="clutter">
      <h1 className="ct-title">My Clutter</h1>
      <div className="ct-sub">Duplicates, similar photos, screenshots, old downloads</div>
      <div className="row" style={{ gap: 8, marginBottom: 12 }}>
        {CATEGORIES.map(({ name, detail }) => (
          <div key={name} className="col card dashed" style={{ padding: 8 }}>
            <div style={{ fontSize: 13, fontWeight: 600 }}>{name}</div>
            <div className="tiny muted">{detail}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 10 }}>
        <div className="hand" style={{ fontSize: 18, marginBottom: 6 }}>Similar photos — group 14 of 128</div>
        <div className="row" style={{ gap: 6 }}>
          {PHOTOS.map(({ file, keep }) => (
            <div key={file} className="col" style={{ textAlign: 'center' }}>
              <div className="ph" style={{ height: 80 }}>{file}</div>
              <div className="tiny muted mono" style={{ marginTop: 4 }}>{keep ? '★ keep' : 'remove'}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="between" style={{ marginTop: 10 }}>
        <div className="note">
          Explainer: Clutter = softer calls than Cleanup. Smart-pick suggests keeper; user can override per group.
        </div>
        <button className="btn primary">Remove selected →</button>
      </div>
    </AppShell>
  )
}
