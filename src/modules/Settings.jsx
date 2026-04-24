import { useState } from 'react'
import { AppShell } from '../components/AppShell'

const SECTIONS = ['General', 'Cleanup', 'Protection', 'Schedule', 'Ignore list', 'Updates', 'About']

const SCHEDULES = [
  { name: 'Smart Care',       when: 'weekly · Sundays 9am', on: true  },
  { name: 'Malware scan',     when: 'daily · 3am',          on: true  },
  { name: 'Space Lens index', when: 'manual',               on: false },
  { name: 'Cloud Cleanup',    when: 'monthly',              on: false },
]

export default function Settings() {
  const [activeSection, setActiveSection] = useState(3)
  const [schedules, setSchedules] = useState(SCHEDULES.map(s => s.on))
  const toggle = i => setSchedules(s => { const n = [...s]; n[i] = !n[i]; return n })

  return (
    <AppShell title="Settings" state="SETTINGS" active="settings">
      <h1 className="ct-title">Settings</h1>
      <div className="ct-sub">Scan rules · schedules · ignore list</div>
      <div className="row">
        <div style={{ width: 160 }} className="stack">
          {SECTIONS.map((s, i) => (
            <div
              key={s}
              className={`sb-item ${activeSection === i ? 'active' : ''}`}
              style={{ margin: 0 }}
              onClick={() => setActiveSection(i)}
            >
              {s}
            </div>
          ))}
        </div>
        <div className="col card">
          <div className="hand" style={{ fontSize: 20, marginBottom: 6 }}>Schedule</div>
          {SCHEDULES.map(({ name, when }, i) => (
            <div key={name} className="lrow">
              <div className="grow">
                <div>{name}</div>
                <div className="fname">{when}</div>
              </div>
              <span className={`toggle ${schedules[i] ? 'on' : ''}`} onClick={() => toggle(i)}>
                <span />
              </span>
            </div>
          ))}
          <div className="note" style={{ marginTop: 8 }}>
            Explainer: granular scheduling. Default: everything opt-in, nothing runs without permission.
          </div>
        </div>
      </div>
    </AppShell>
  )
}
