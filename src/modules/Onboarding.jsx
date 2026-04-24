import { useState } from 'react'
import { AppShell } from '../components/AppShell'
import { useApp } from '../AppContext'

const PERMISSIONS = [
  { name: 'Full Disk Access', desc: 'Required · read system junk locations',  type: 'needed'   },
  { name: 'Automation',       desc: 'Required · quit apps for cleaning',       type: 'needed'   },
  { name: 'Accessibility',    desc: 'Optional · monitor hung apps',           type: 'optional' },
  { name: 'Network',          desc: 'Optional · signature DB updates',        type: 'optional' },
]

const STEPS = [
  { title: '1. Grant access', detail: 'Full disk + Automation' },
  { title: '2. Index your Mac', detail: '~2 min, once' },
  { title: '3. Run first scan', detail: 'Smart Care' },
]

export default function Onboarding() {
  const { navigate } = useApp()
  const [granted, setGranted] = useState([false, false, false, false])
  const toggle = i => setGranted(g => { const n = [...g]; n[i] = !n[i]; return n })

  return (
    <AppShell title="Welcome" state="FIRST-RUN" active="smart">
      <h1 className="ct-title">Welcome to CleanMYmacFree</h1>
      <div className="ct-sub">Open-source Mac care. Your data stays on your Mac.</div>
      <div className="row" style={{ marginBottom: 12 }}>
        {STEPS.map(({ title, detail }) => (
          <div key={title} className="col card dashed">
            <div className="card-title">{title}</div>
            <div className="tiny muted">{detail}</div>
          </div>
        ))}
      </div>
      <div className="card" style={{ padding: 10 }}>
        <div className="hand" style={{ fontSize: 18 }}>Permissions requested</div>
        {PERMISSIONS.map(({ name, desc, type }, i) => (
          <div key={name} className="lrow">
            <span className={`chk ${granted[i] ? 'on' : ''}`} onClick={() => toggle(i)}>
              {granted[i] ? '✓' : ''}
            </span>
            <div className="grow">
              <div>{name}</div>
              <div className="fname">{desc}</div>
            </div>
            <span className={`tag ${type === 'needed' ? 'warn' : ''}`}>{type}</span>
          </div>
        ))}
      </div>
      <div className="between" style={{ marginTop: 12 }}>
        <div className="note">
          Explainer: first-run. Transparent about what's needed vs optional. No account required — local-first.
        </div>
        <button className="btn primary" onClick={() => navigate('smart')}>Continue →</button>
      </div>
    </AppShell>
  )
}
