import { useApp } from '../AppContext'

const NAV_ITEMS = [
  { id: 'smart',   label: 'Smart Care',    icon: '★' },
  { id: 'cleanup', label: 'Cleanup',       icon: '▢' },
  { id: 'protect', label: 'Protection',    icon: '◈' },
  { id: 'perf',    label: 'Performance',   icon: '⚡' },
  { id: 'apps',    label: 'Applications',  icon: '▦' },
  { id: 'space',   label: 'Space Lens',    icon: '◉' },
  { id: 'cloud',   label: 'Cloud Cleanup', icon: '☁' },
  { id: 'clutter', label: 'My Clutter',    icon: '▣' },
]

function Sidebar({ active }) {
  const { navigate } = useApp()
  return (
    <div className="sidebar">
      <div className="sb-brand">
        CleanMYmacFree
        <small>open-source · v0.1</small>
      </div>
      <div className="sb-section">Modules</div>
      {NAV_ITEMS.map(item => (
        <div
          key={item.id}
          className={`sb-item ${active === item.id ? 'active' : ''}`}
          onClick={() => navigate(item.id)}
        >
          <span className="sb-icon">{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
      <div className="sb-section">System</div>
      <div className="sb-item" onClick={() => navigate('settings')}>
        <span className="sb-icon">⚙</span>
        <span>Settings</span>
      </div>
      <div className="sb-item" onClick={() => navigate('onboard')}>
        <span className="sb-icon">?</span>
        <span>Help</span>
      </div>
    </div>
  )
}

export function Titlebar({ label }) {
  return (
    <div className="titlebar">
      <div className="tl-dot" />
      <div className="tl-dot" />
      <div className="tl-dot" />
      <div className="tl-title">{label}</div>
    </div>
  )
}

export function StateBar({ state }) {
  return (
    <div className="statebar">
      state: <b>{state}</b>
    </div>
  )
}

export function AppShell({ title, state, active, children }) {
  return (
    <div className="app">
      <Titlebar label={`CleanMYmacFree — ${title}`} />
      <div className="main">
        <Sidebar active={active} />
        <div className="content">
          <StateBar state={state} />
          {children}
        </div>
      </div>
    </div>
  )
}
