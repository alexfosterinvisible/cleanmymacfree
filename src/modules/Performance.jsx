import { useState } from 'react'
import { AppShell } from '../components/AppShell'

const TASKS = [
  { key: 'purgeable', label: 'Free up purgeable space',       size: '8.1 GB' },
  { key: 'dns',       label: 'Flush DNS cache',               size: '~'      },
  { key: 'spotlight', label: 'Reindex Spotlight',             size: '~'      },
  { key: 'timemach',  label: 'Thin Time Machine snapshots',   size: '3.4 GB' },
  { key: 'scripts',   label: 'Run maintenance scripts',       size: '~'      },
]

function Pre({ onRun }) {
  const [checked, setChecked] = useState(Object.fromEntries(TASKS.map(t => [t.key, true])))
  const toggle = k => setChecked(c => ({ ...c, [k]: !c[k] }))
  const count = Object.values(checked).filter(Boolean).length

  return (
    <AppShell title="Performance" state="PRE-SCAN" active="perf">
      <h1 className="ct-title">Performance</h1>
      <div className="ct-sub">Maintenance tasks + login items + memory hogs.</div>
      <div className="row" style={{ marginBottom: 12 }}>
        <div className="col card">
          <div className="card-title">Free up RAM</div>
          <div className="bar" style={{ margin: '6px 0' }}><span style={{ width: '78%' }} /></div>
          <div className="tiny muted mono">12.4 / 16 GB used</div>
        </div>
        <div className="col card">
          <div className="card-title">Free up disk</div>
          <div className="bar" style={{ margin: '6px 0' }}><span style={{ width: '62%' }} /></div>
          <div className="tiny muted mono">312 / 500 GB used</div>
        </div>
        <div className="col card">
          <div className="card-title">Battery</div>
          <div className="bar" style={{ margin: '6px 0' }}><span style={{ width: '88%' }} /></div>
          <div className="tiny muted mono">88% · 412 cycles</div>
        </div>
      </div>
      <div className="card dashed" style={{ marginBottom: 10 }}>
        <div className="hand" style={{ fontSize: 18, marginBottom: 6 }}>Recommended tasks</div>
        {TASKS.map(({ key, label, size }) => (
          <div key={key} className="lrow">
            <span className={`chk ${checked[key] ? 'on' : ''}`} onClick={() => toggle(key)}>
              {checked[key] ? '✓' : ''}
            </span>
            <div className="grow">{label}</div>
            <span className="tag">{size}</span>
          </div>
        ))}
      </div>
      <div className="between">
        <div className="note">Explainer: shows live vitals then offers atomic optimization tasks. Each task has "run" + "learn more".</div>
        <button className="btn primary" onClick={onRun} disabled={count === 0}>
          Run {count} task{count !== 1 ? 's' : ''} ▸
        </button>
      </div>
    </AppShell>
  )
}

function After({ onReset }) {
  const heavyApps = [
    { name: 'Chrome', meta: '3.8 GB · 42 tabs' },
    { name: 'Xcode',  meta: '2.1 GB'            },
    { name: 'Slack',  meta: '1.4 GB'            },
  ]

  return (
    <AppShell title="Performance" state="AFTER" active="perf">
      <h1 className="ct-title">Tuned up.</h1>
      <div className="ct-sub">5 tasks complete · 11.5 GB reclaimed · est. +12% responsiveness</div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card"><div className="card-title">RAM freed</div><div className="mono tiny">4.2 GB returned</div></div>
        <div className="col card"><div className="card-title">Purgeable</div><div className="mono tiny">8.1 GB cleared</div></div>
        <div className="col card"><div className="card-title">Login items</div><div className="mono tiny">3 disabled</div></div>
      </div>
      <div className="card" style={{ padding: 10, marginBottom: 12 }}>
        <div className="hand" style={{ fontSize: 18, marginBottom: 6 }}>Heavy memory consumers — still running</div>
        {heavyApps.map(({ name, meta }) => (
          <div key={name} className="lrow">
            <span className="sb-icon">{name[0]}</span>
            <div className="grow">
              <div>{name}</div>
              <div className="fname">{meta}</div>
            </div>
            <button className="btn sm ghost">quit</button>
          </div>
        ))}
      </div>
      <div className="between">
        <div className="note">Explainer: post-run recap + persistent offenders for manual action.</div>
        <button className="btn primary" onClick={onReset}>Run again</button>
      </div>
    </AppShell>
  )
}

export default function Performance() {
  const [phase, setPhase] = useState('pre')

  if (phase === 'pre')   return <Pre onRun={() => setPhase('after')} />
  if (phase === 'after') return <After onReset={() => setPhase('pre')} />
}
