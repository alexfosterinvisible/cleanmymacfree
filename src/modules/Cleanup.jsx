import { useState } from 'react'
import { AppShell } from '../components/AppShell'

const FILE_SIZES = [310, 180, 95, 420, 140, 205]

function Pre({ onScan }) {
  return (
    <AppShell title="Cleanup" state="PRE-SCAN" active="cleanup">
      <h1 className="ct-title">Cleanup</h1>
      <div className="ct-sub">Find system junk, caches, trash bins, mail downloads.</div>
      <div className="row" style={{ marginBottom: 14 }}>
        {['System junk', 'User cache', 'Trash bins', 'Mail attachments', 'Language files'].map(n => (
          <div key={n} className="col card dashed" style={{ padding: 10, textAlign: 'center' }}>
            <div className="mono tiny">[icon]</div>
            <div style={{ fontSize: 12, marginTop: 4 }}>{n}</div>
          </div>
        ))}
      </div>
      <div className="illus" style={{ height: 80, marginBottom: 14 }}>
        [disk usage bar · 312 GB used / 500 GB · est. 8 GB recoverable]
      </div>
      <div className="between">
        <div className="note">Explainer: entry for safe, file-level cleaning. Shows categories before scanning.</div>
        <button className="btn primary" onClick={onScan}>▶ Scan</button>
      </div>
    </AppShell>
  )
}

function Review({ onClean, onBack }) {
  const [selected, setSelected] = useState({ junk: true, cache: true, trash: true, mail: false, lang: false })
  const toggle = k => setSelected(s => ({ ...s, [k]: !s[k] }))

  const categories = [
    { key: 'junk',  label: 'System junk',       size: '4.1 GB' },
    { key: 'cache', label: 'User cache',         size: '2.2 GB' },
    { key: 'trash', label: 'Trash bins',         size: '1.4 GB' },
    { key: 'mail',  label: 'Mail attachments',   size: '420 MB' },
    { key: 'lang',  label: 'Language files',     size: '180 MB' },
  ]

  const cachePaths = [
    'com.apple.Safari/fsCachedData',
    'com.google.Chrome/Default/Cache',
    'com.spotify.client/HTTPCache',
    'com.tinyspeck.slackmacgap/Cache',
    'JetBrains/IntelliJ2024.3/caches',
    'com.figma.Desktop/Cache',
  ]

  return (
    <AppShell title="Cleanup" state="REVIEW" active="cleanup">
      <h1 className="ct-title">8.3 GB of junk found</h1>
      <div className="ct-sub">Review categories below.</div>
      <div className="row">
        <div style={{ width: 220 }} className="stack">
          {categories.map(({ key, label, size }) => (
            <div key={key} className="lrow" style={{ border: '1px solid var(--ink-2)', borderRadius: 5, padding: '6px 8px' }}>
              <span className={`chk ${selected[key] ? 'on' : ''}`} onClick={() => toggle(key)}>
                {selected[key] ? '✓' : ''}
              </span>
              <div className="grow">
                <div>{label}</div>
                <div className="fname">{size}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="col card" style={{ padding: 10 }}>
          <div className="between" style={{ marginBottom: 6 }}>
            <span className="hand" style={{ fontSize: 18 }}>User cache</span>
            <span className="tag">2.2 GB · 8,412 files</span>
          </div>
          {cachePaths.map((p, i) => (
            <div key={p} className="lrow">
              <span className="chk on">✓</span>
              <div className="grow fname">~/Library/Caches/{p}</div>
              <span className="tag">{FILE_SIZES[i]} MB</span>
            </div>
          ))}
        </div>
      </div>
      <div className="between" style={{ marginTop: 12 }}>
        <div className="note">Explainer: two-pane — category list + file-level drill-down. Power users can uncheck specific paths.</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={onBack}>Back</button>
          <button className="btn primary" onClick={onClean}>Clean 8.3 GB →</button>
        </div>
      </div>
    </AppShell>
  )
}

function Done({ onReset }) {
  return (
    <AppShell title="Cleanup" state="AFTER" active="cleanup">
      <h1 className="ct-title">Cleaned up.</h1>
      <div className="ct-sub">8.3 GB removed successfully.</div>
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <span className="stamp">✓ done</span>
      </div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card"><div className="card-title">8.3 GB</div><div className="tiny muted">space freed</div></div>
        <div className="col card"><div className="card-title">21,306</div><div className="tiny muted">files removed</div></div>
        <div className="col card"><div className="card-title">3</div><div className="tiny muted">categories cleaned</div></div>
      </div>
      <div className="note" style={{ marginBottom: 14 }}>
        All removed files are in Quarantine for 30 days. You can undo from the log.
      </div>
      <div className="between">
        <button className="btn ghost">View log</button>
        <button className="btn primary" onClick={onReset}>Scan again</button>
      </div>
    </AppShell>
  )
}

export default function Cleanup() {
  const [phase, setPhase] = useState('pre')

  if (phase === 'pre')    return <Pre onScan={() => setPhase('review')} />
  if (phase === 'review') return <Review onClean={() => setPhase('done')} onBack={() => setPhase('pre')} />
  if (phase === 'done')   return <Done onReset={() => setPhase('pre')} />
}
