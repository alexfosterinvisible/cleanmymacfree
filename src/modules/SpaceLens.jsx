import { AppShell } from '../components/AppShell'

const LARGEST = [
  { name: 'wedding-raw.mov',    size: '14.2 GB' },
  { name: 'backup-2024.dmg',    size: '8.8 GB'  },
  { name: 'screen-rec-long.mov',size: '6.1 GB'  },
  { name: 'xcode-archives/',    size: '5.4 GB'  },
]

export default function SpaceLens() {
  return (
    <AppShell title="Space Lens" state="REVIEW" active="space">
      <h1 className="ct-title">Space Lens</h1>
      <div className="ct-sub">Visual map of ~/ — click to zoom into any folder</div>
      <div className="row">
        <div className="col">
          <div
            className="treemap"
            style={{ gridTemplateColumns: '2fr 1fr 1fr', gridTemplateRows: '1fr 1fr 80px', height: 300 }}
          >
            <div className="tm-cell" style={{ gridRow: '1 / 3', background: 'var(--accent-soft)', cursor: 'pointer' }}>
              <div className="hand" style={{ fontSize: 18 }}>Movies</div>
              <div>142 GB</div>
            </div>
            <div className="tm-cell" style={{ cursor: 'pointer' }}><div className="hand" style={{ fontSize: 16 }}>Photos</div><div>68 GB</div></div>
            <div className="tm-cell" style={{ cursor: 'pointer' }}><div className="hand" style={{ fontSize: 16 }}>Library</div><div>42 GB</div></div>
            <div className="tm-cell" style={{ cursor: 'pointer' }}><div className="hand" style={{ fontSize: 16 }}>Downloads</div><div>28 GB</div></div>
            <div className="tm-cell" style={{ cursor: 'pointer' }}><div className="hand" style={{ fontSize: 16 }}>Projects</div><div>18 GB</div></div>
            <div className="tm-cell" style={{ gridColumn: '1 / 4', fontSize: 11 }}>
              <div>Documents · Music · Desktop · misc · &lt; 5 GB each</div>
            </div>
          </div>
          <div className="mono tiny muted" style={{ marginTop: 6 }}>~/ → Movies/ (zoom level 1)</div>
        </div>
        <div style={{ width: 240 }} className="stack">
          <div className="card" style={{ padding: 8 }}>
            <div className="hand" style={{ fontSize: 16 }}>Largest files</div>
            {LARGEST.map(({ name, size }) => (
              <div key={name} className="lrow" style={{ padding: '4px 2px' }}>
                <div className="grow fname">{name}</div>
                <span className="tag">{size}</span>
              </div>
            ))}
          </div>
          <button className="btn sm">Export to CSV</button>
        </div>
      </div>
      <div className="note" style={{ marginTop: 10 }}>
        Explainer: treemap-style visualization; drag-to-trash supported; right-click for Reveal in Finder.
      </div>
    </AppShell>
  )
}
