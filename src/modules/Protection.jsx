import { useState } from 'react'
import { AppShell } from '../components/AppShell'

function Pre({ onScan }) {
  const [realtime, setRealtime] = useState(true)
  const [background, setBackground] = useState(true)

  return (
    <AppShell title="Protection" state="PRE-SCAN" active="protect">
      <h1 className="ct-title">Protection</h1>
      <div className="ct-sub">Malware scanner + privacy cleaner + permission review.</div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card">
          <div className="card-title">Malware</div>
          <div className="tiny muted">Signature db updated 2d ago</div>
          <div style={{ marginTop: 8 }}>
            <label className="tiny">Scan depth</label>
            <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
              {['Quick', 'Balanced', 'Deep'].map((m, i) => (
                <span key={m} className={`tag ${i === 1 ? 'acc' : ''}`}>{m}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="col card">
          <div className="card-title">Privacy</div>
          <div className="tiny muted">Browser histories, recent items, Wi-Fi logs</div>
        </div>
        <div className="col card">
          <div className="card-title">Permissions</div>
          <div className="tiny muted">12 apps · camera, mic, location, full disk</div>
        </div>
      </div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card dashed" style={{ padding: 10 }}>
          <div className="between">
            <span>Real-time monitor</span>
            <span className={`toggle ${realtime ? 'on' : ''}`} onClick={() => setRealtime(v => !v)}>
              <span />
            </span>
          </div>
          <div className="tiny muted">Checks new installs in background</div>
        </div>
        <div className="col card dashed" style={{ padding: 10 }}>
          <div className="between">
            <span>Background scan</span>
            <span className={`toggle ${background ? 'on' : ''}`} onClick={() => setBackground(v => !v)}>
              <span />
            </span>
          </div>
          <div className="tiny muted">Weekly sweep, low priority</div>
        </div>
      </div>
      <div className="between">
        <div className="note">Explainer: three sub-features on one pane. Toggles expose live protection without a scan.</div>
        <button className="btn primary" onClick={onScan}>▶ Scan now</button>
      </div>
    </AppShell>
  )
}

function Review({ onRemove, onBack }) {
  const threats = [
    { name: 'AdwareGenericMac.B',      type: 'Adware', path: '/Applications/FreeVideoConverter.app' },
    { name: 'PUA:OSX.BundleInstaller', type: 'PUA',    path: '~/Downloads/installer_helper' },
  ]

  const privacyItems = [
    'Safari history · 2.1k',
    'Chrome cookies · 842',
    'Recent items · 23',
    'Wi-Fi logs · 14',
  ]

  return (
    <AppShell title="Protection" state="REVIEW" active="protect">
      <h1 className="ct-title">2 threats found</h1>
      <div className="ct-sub">All auto-selected. Review before removing.</div>
      <div className="stack" style={{ marginBottom: 10 }}>
        {threats.map(({ name, type, path }) => (
          <div key={name} className="lrow" style={{ border: '1.2px solid var(--warn)', borderRadius: 6, padding: 10 }}>
            <span className="chk on">✓</span>
            <div className="grow">
              <div style={{ fontWeight: 600 }}>{name}</div>
              <div className="fname">{path}</div>
            </div>
            <span className="tag warn">{type}</span>
            <button className="btn sm ghost">Details</button>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 10, marginBottom: 10 }}>
        <div className="hand" style={{ fontSize: 18, marginBottom: 4 }}>Privacy traces</div>
        <div className="row" style={{ gap: 6 }}>
          {privacyItems.map(s => (
            <div key={s} className="col mono tiny" style={{ border: '1px solid var(--ink-2)', padding: 6, borderRadius: 4, textAlign: 'center' }}>
              {s}
            </div>
          ))}
        </div>
      </div>
      <div className="between">
        <div className="note">Explainer: threats surface urgently (red). Privacy traces separate — optional clean.</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={onBack}>Back</button>
          <button className="btn primary" onClick={onRemove}>Remove threats + clear traces</button>
        </div>
      </div>
    </AppShell>
  )
}

function Done({ onReset }) {
  return (
    <AppShell title="Protection" state="AFTER" active="protect">
      <h1 className="ct-title">Mac secured.</h1>
      <div className="ct-sub">2 threats quarantined · privacy traces cleared.</div>
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
        <span className="stamp">✓ secure</span>
      </div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card"><div className="card-title">2</div><div className="tiny muted">threats quarantined</div></div>
        <div className="col card"><div className="card-title">3,179</div><div className="tiny muted">privacy traces removed</div></div>
        <div className="col card" style={{ borderColor: 'var(--ok)' }}>
          <div className="card-title" style={{ color: 'var(--ok)' }}>Active</div>
          <div className="tiny muted">real-time monitor on</div>
        </div>
      </div>
      <div className="note" style={{ marginBottom: 14 }}>
        Quarantined files are held for 30 days before permanent removal. Review in the threat log.
      </div>
      <div className="between">
        <button className="btn ghost">View threat log</button>
        <button className="btn primary" onClick={onReset}>Scan again</button>
      </div>
    </AppShell>
  )
}

export default function Protection() {
  const [phase, setPhase] = useState('pre')

  if (phase === 'pre')    return <Pre onScan={() => setPhase('review')} />
  if (phase === 'review') return <Review onRemove={() => setPhase('done')} onBack={() => setPhase('pre')} />
  if (phase === 'done')   return <Done onReset={() => setPhase('pre')} />
}
