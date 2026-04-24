import { useState, useEffect, useRef } from 'react'
import { AppShell } from '../components/AppShell'

const SUBTASKS = [
  { key: 'junk',    name: 'System junk',   threshold: 0  },
  { key: 'malware', name: 'Malware scan',  threshold: 20 },
  { key: 'perf',    name: 'Performance',   threshold: 40 },
  { key: 'updates', name: 'App updates',   threshold: 60 },
  { key: 'dupes',   name: 'Duplicates',    threshold: 80 },
]

function getTaskStatus(taskIdx, progress) {
  const completedThreshold = SUBTASKS[taskIdx].threshold + 20
  if (progress >= completedThreshold) return { status: 'done', pct: 100 }
  const startThreshold = SUBTASKS[taskIdx].threshold
  if (progress >= startThreshold) return { status: 'active', pct: Math.min(100, (progress - startThreshold) * 5) }
  return { status: 'pending', pct: 0 }
}

function getCurrentTaskLabel(progress) {
  for (let i = SUBTASKS.length - 1; i >= 0; i--) {
    if (progress >= SUBTASKS[i].threshold) {
      return SUBTASKS[i].name
    }
  }
  return 'Starting...'
}

// ─── Pre-scan ───────────────────────────────────────────────────
function Pre({ onScan }) {
  return (
    <AppShell title="Smart Care" state="PRE-SCAN" active="smart">
      <h1 className="ct-title">Smart Care</h1>
      <div className="ct-sub">One scan. Cleanup + protection + performance + updates + duplicates.</div>
      <div className="illus" style={{ marginBottom: 14 }}>[ hero illustration — Mac silhouette + sparkles ]</div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card dashed">
          <div className="card-title">5 actions, one click</div>
          <div className="tiny muted">Cleanup · Malware · Speed · Updates · Duplicates</div>
        </div>
        <div className="col card dashed">
          <div className="card-title">Last scan</div>
          <div className="tiny muted">never — run first scan to calibrate</div>
        </div>
      </div>
      <div className="between">
        <div className="note">Explainer: the "home" screen. Single call-to-action. Other modules reachable via sidebar for power users.</div>
        <button className="btn primary" onClick={onScan}>▶ Scan</button>
      </div>
    </AppShell>
  )
}

// ─── During scan ────────────────────────────────────────────────
function During({ onComplete, onCancel }) {
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(intervalRef.current)
          setTimeout(onComplete, 400)
          return 100
        }
        return p + 1
      })
    }, 35)
    return () => clearInterval(intervalRef.current)
  }, [onComplete])

  const currentLabel = getCurrentTaskLabel(progress)

  return (
    <AppShell title="Smart Care" state="SCANNING" active="smart">
      <h1 className="ct-title">Scanning your Mac…</h1>
      <div className="ct-sub">Step {Math.min(5, Math.floor(progress / 20) + 1)} of 5 · {currentLabel}</div>
      <div className="row" style={{ gap: 20, alignItems: 'center', margin: '10px 0 16px' }}>
        <div className="donut" style={{ '--pct': `${progress}%` }}>
          <div className="donut-big">{progress}%</div>
          <div className="donut-sub">scanning</div>
        </div>
        <div className="col stack">
          {SUBTASKS.map((task, i) => {
            const { status, pct } = getTaskStatus(i, progress)
            return (
              <div key={task.key}>
                <div className="between" style={{ marginBottom: 3 }}>
                  <span className="tiny">{task.name}</span>
                  <span className="tag">{status}</span>
                </div>
                <div className="bar"><span style={{ width: `${pct}%` }} /></div>
              </div>
            )
          })}
        </div>
      </div>
      <div className="scan-wave">~~~ scanning /System/Library/Caches ~~~</div>
      <div className="between" style={{ marginTop: 12 }}>
        <div className="note">Explainer: show live progress per sub-task; user can cancel without losing already-surfaced findings.</div>
        <button className="btn ghost" onClick={onCancel}>✕ Cancel</button>
      </div>
    </AppShell>
  )
}

// ─── Review findings ─────────────────────────────────────────────
function Review({ onRun, onBack }) {
  const [checked, setChecked] = useState({
    junk: true, malware: true, tasks: true, updates: true, dupes: false,
  })

  const toggle = key => setChecked(c => ({ ...c, [key]: !c[key] }))
  const checkedCount = Object.values(checked).filter(Boolean).length

  const findings = [
    { key: 'junk',    label: 'System junk',       meta: '4.2 GB · 12,481 items',        tag: 'acc', tagLabel: 'recommended' },
    { key: 'malware', label: 'Malware threats',    meta: '2 items · adware',              tag: 'warn', tagLabel: 'attention'  },
    { key: 'tasks',   label: 'Maintenance tasks',  meta: '3 pending · DNS, spotlight',    tag: '',     tagLabel: ''           },
    { key: 'updates', label: 'Outdated apps',      meta: '7 updates available',           tag: '',     tagLabel: ''           },
    { key: 'dupes',   label: 'Duplicate files',    meta: '41 matches · 890 MB',           tag: '',     tagLabel: ''           },
  ]

  return (
    <AppShell title="Smart Care" state="REVIEW" active="smart">
      <h1 className="ct-title">Review findings</h1>
      <div className="ct-sub">Untick anything you want to keep. Defaults are safe.</div>
      <div className="stack">
        {findings.map(({ key, label, meta, tag, tagLabel }) => (
          <div key={key} className="lrow" style={{ border: '1px solid var(--ink)', borderRadius: 6, padding: '10px 12px' }}>
            <span
              className={`chk ${checked[key] ? 'on' : ''}`}
              onClick={() => toggle(key)}
            >
              {checked[key] ? '✓' : ''}
            </span>
            <div className="grow">
              <div style={{ fontWeight: 600 }}>{label}</div>
              <div className="fname">{meta}</div>
            </div>
            {tag && <span className={`tag ${tag}`}>{tagLabel}</span>}
            <button className="btn sm ghost">Review →</button>
          </div>
        ))}
      </div>
      <div className="between" style={{ marginTop: 14 }}>
        <div className="note">Explainer: grouped summary with per-category drill-down. Never auto-delete — user confirms.</div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" onClick={onBack}>Back</button>
          <button className="btn primary" onClick={onRun}>
            Run {checkedCount} task{checkedCount !== 1 ? 's' : ''} →
          </button>
        </div>
      </div>
    </AppShell>
  )
}

// ─── After ───────────────────────────────────────────────────────
function After({ onReset }) {
  return (
    <AppShell title="Smart Care" state="AFTER" active="smart">
      <h1 className="ct-title">All clean.</h1>
      <div className="ct-sub">Completed 23 seconds ago.</div>
      <div style={{ textAlign: 'center', margin: '14px 0' }}>
        <span className="stamp">✓ done</span>
      </div>
      <div className="row" style={{ marginBottom: 14 }}>
        <div className="col card"><div className="card-title">4.2 GB</div><div className="tiny muted">space freed</div></div>
        <div className="col card"><div className="card-title">2</div><div className="tiny muted">threats removed</div></div>
        <div className="col card"><div className="card-title">7</div><div className="tiny muted">apps updated</div></div>
        <div className="col card"><div className="card-title">41</div><div className="tiny muted">duplicates removed</div></div>
      </div>
      <div className="note" style={{ marginBottom: 10 }}>
        Explainer: celebratory recap. Offer schedule ("remind me weekly") and undo log access.
      </div>
      <div className="between">
        <button className="btn ghost">View log</button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn">Schedule weekly ▸</button>
          <button className="btn primary" onClick={onReset}>Scan again</button>
        </div>
      </div>
    </AppShell>
  )
}

// ─── State machine ───────────────────────────────────────────────
export default function SmartCare() {
  const [phase, setPhase] = useState('pre')

  if (phase === 'pre')      return <Pre onScan={() => setPhase('scanning')} />
  if (phase === 'scanning') return <During onComplete={() => setPhase('review')} onCancel={() => setPhase('pre')} />
  if (phase === 'review')   return <Review onRun={() => setPhase('after')} onBack={() => setPhase('pre')} />
  if (phase === 'after')    return <After onReset={() => setPhase('pre')} />
}
