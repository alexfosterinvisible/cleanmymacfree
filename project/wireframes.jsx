/* global React */
const { Fragment } = React;

// ============= SHARED CHROME =============
const Sidebar = ({ active }) => {
  const items = [
    { id: 'smart', label: 'Smart Care', icon: '★' },
    { id: 'cleanup', label: 'Cleanup', icon: '▢' },
    { id: 'protect', label: 'Protection', icon: '◈' },
    { id: 'perf', label: 'Performance', icon: '⚡' },
    { id: 'apps', label: 'Applications', icon: '▦' },
    { id: 'space', label: 'Space Lens', icon: '◉' },
    { id: 'cloud', label: 'Cloud Cleanup', icon: '☁' },
    { id: 'clutter', label: 'My Clutter', icon: '▣' },
  ];
  return (
    <div className="sidebar">
      <div className="sb-brand">
        CleanMYmacFree
        <small>open-source · v0.1</small>
      </div>
      <div className="sb-section">Modules</div>
      {items.map(i => (
        <div key={i.id} className={`sb-item ${active === i.id ? 'active' : ''}`}>
          <span className="sb-icon">{i.icon}</span>
          <span>{i.label}</span>
        </div>
      ))}
      <div className="sb-section">System</div>
      <div className="sb-item"><span className="sb-icon">⚙</span><span>Settings</span></div>
      <div className="sb-item"><span className="sb-icon">?</span><span>Help</span></div>
    </div>
  );
};

const Titlebar = ({ label }) => (
  <div className="titlebar">
    <div className="tl-dot" />
    <div className="tl-dot" />
    <div className="tl-dot" />
    <div className="tl-title">{label}</div>
  </div>
);

const StateBar = ({ state }) => (
  <div className="statebar">state: <b>{state}</b></div>
);

const AppShell = ({ title, state, active, children }) => (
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
);

// ============= SMART CARE (4 states) =============
const SmartCarePre = () => (
  <AppShell title="Smart Care" state="PRE-SCAN" active="smart">
    <h1 className="ct-title">Smart Care</h1>
    <div className="ct-sub">One scan. Cleanup + protection + performance + updates + duplicates.</div>
    <div className="illus" style={{marginBottom: 14}}>[ hero illustration — Mac silhouette + sparkles ]</div>
    <div className="row" style={{marginBottom: 14}}>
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
      <button className="btn primary">▶ Scan</button>
    </div>
  </AppShell>
);

const SmartCareDuring = () => (
  <AppShell title="Smart Care" state="SCANNING" active="smart">
    <h1 className="ct-title">Scanning your Mac…</h1>
    <div className="ct-sub">Step 3 of 5 · Performance checks</div>
    <div className="row" style={{gap: 20, alignItems:'center', margin: '10px 0 16px'}}>
      <div className="donut" style={{'--pct': '62%'}}>
        <div className="donut-big">62%</div>
        <div className="donut-sub">scanning</div>
      </div>
      <div className="col stack">
        {[
          ['System junk', 'done', 100],
          ['Malware scan', 'done', 100],
          ['Performance', 'active', 55],
          ['App updates', 'pending', 0],
          ['Duplicates', 'pending', 0],
        ].map(([n,s,p])=>(
          <div key={n}>
            <div className="between" style={{marginBottom:3}}>
              <span className="tiny">{n}</span>
              <span className="tag">{s}</span>
            </div>
            <div className="bar"><span style={{width:`${p}%`}}/></div>
          </div>
        ))}
      </div>
    </div>
    <div className="scan-wave">~~~ scanning /System/Library/Caches ~~~</div>
    <div className="between" style={{marginTop:12}}>
      <div className="note">Explainer: show live progress per sub-task; user can cancel without losing already-surfaced findings.</div>
      <button className="btn ghost">✕ Cancel</button>
    </div>
  </AppShell>
);

const SmartCareReview = () => (
  <AppShell title="Smart Care" state="REVIEW" active="smart">
    <h1 className="ct-title">Review findings</h1>
    <div className="ct-sub">Untick anything you want to keep. Defaults are safe.</div>
    <div className="stack">
      {[
        ['System junk', '4.2 GB · 12,481 items', 'chk on', 'acc'],
        ['Malware threats', '2 items · adware', 'chk on', 'warn'],
        ['Maintenance tasks', '3 pending · DNS, spotlight', 'chk on', ''],
        ['Outdated apps', '7 updates available', 'chk half', ''],
        ['Duplicate files', '41 matches · 890 MB', 'chk', ''],
      ].map(([n, meta, chk, tag]) => (
        <div key={n} className="lrow" style={{border:'1px solid var(--ink)', borderRadius:6, padding:'10px 12px'}}>
          <span className={chk} />
          <div className="grow">
            <div style={{fontWeight:600}}>{n}</div>
            <div className="fname">{meta}</div>
          </div>
          {tag && <span className={`tag ${tag}`}>{tag === 'warn' ? 'attention' : 'recommended'}</span>}
          <button className="btn sm ghost">Review →</button>
        </div>
      ))}
    </div>
    <div className="between" style={{marginTop:14}}>
      <div className="note">Explainer: grouped summary with per-category drill-down. Never auto-delete — user confirms.</div>
      <div style={{display:'flex', gap:8}}>
        <button className="btn">Back</button>
        <button className="btn primary">Run 5 tasks →</button>
      </div>
    </div>
  </AppShell>
);

const SmartCareAfter = () => (
  <AppShell title="Smart Care" state="AFTER" active="smart">
    <h1 className="ct-title">All clean.</h1>
    <div className="ct-sub">Completed 23 seconds ago.</div>
    <div style={{textAlign:'center', margin:'14px 0'}}>
      <span className="stamp">✓ done</span>
    </div>
    <div className="row" style={{marginBottom:14}}>
      <div className="col card"><div className="card-title">4.2 GB</div><div className="tiny muted">space freed</div></div>
      <div className="col card"><div className="card-title">2</div><div className="tiny muted">threats removed</div></div>
      <div className="col card"><div className="card-title">7</div><div className="tiny muted">apps updated</div></div>
      <div className="col card"><div className="card-title">41</div><div className="tiny muted">duplicates removed</div></div>
    </div>
    <div className="note" style={{marginBottom:10}}>Explainer: celebratory recap. Offer schedule ("remind me weekly") and undo log access.</div>
    <div className="between">
      <button className="btn ghost">View log</button>
      <button className="btn">Schedule weekly ▸</button>
    </div>
  </AppShell>
);

// ============= CLEANUP =============
const CleanupPre = () => (
  <AppShell title="Cleanup" state="PRE-SCAN" active="cleanup">
    <h1 className="ct-title">Cleanup</h1>
    <div className="ct-sub">Find system junk, caches, trash bins, mail downloads.</div>
    <div className="row" style={{marginBottom:14}}>
      {['System junk','User cache','Trash bins','Mail attachments','Language files'].map(n=>(
        <div key={n} className="col card dashed" style={{padding:10, textAlign:'center'}}>
          <div className="mono tiny">[icon]</div>
          <div style={{fontSize:12, marginTop:4}}>{n}</div>
        </div>
      ))}
    </div>
    <div className="illus" style={{height:80, marginBottom:14}}>[disk usage bar · 312 GB used / 500 GB · est. 8 GB recoverable]</div>
    <div className="between">
      <div className="note">Explainer: entry for safe, file-level cleaning. Shows categories before scanning.</div>
      <button className="btn primary">▶ Scan</button>
    </div>
  </AppShell>
);

const CleanupReview = () => (
  <AppShell title="Cleanup" state="REVIEW" active="cleanup">
    <h1 className="ct-title">8.3 GB of junk found</h1>
    <div className="ct-sub">Review categories below.</div>
    <div className="row">
      <div style={{width:220}} className="stack">
        {[
          ['System junk','4.1 GB', true],
          ['User cache','2.2 GB', true],
          ['Trash bins','1.4 GB', true],
          ['Mail attachments','420 MB', false],
          ['Language files','180 MB', false],
        ].map(([n,s,on])=>(
          <div key={n} className="lrow" style={{border:'1px solid var(--ink-2)', borderRadius:5, padding:'6px 8px'}}>
            <span className={`chk ${on?'on':''}`}>{on?'✓':''}</span>
            <div className="grow"><div>{n}</div><div className="fname">{s}</div></div>
          </div>
        ))}
      </div>
      <div className="col card" style={{padding:10}}>
        <div className="between" style={{marginBottom:6}}>
          <span className="hand" style={{fontSize:18}}>User cache</span>
          <span className="tag">2.2 GB · 8,412 files</span>
        </div>
        {[
          'com.apple.Safari/fsCachedData',
          'com.google.Chrome/Default/Cache',
          'com.spotify.client/HTTPCache',
          'com.tinyspeck.slackmacgap/Cache',
          'JetBrains/IntelliJ2024.3/caches',
          'com.figma.Desktop/Cache',
        ].map(p=>(
          <div key={p} className="lrow">
            <span className="chk on">✓</span>
            <div className="grow fname">~/Library/Caches/{p}</div>
            <span className="tag">{Math.floor(Math.random()*300+50)} MB</span>
          </div>
        ))}
      </div>
    </div>
    <div className="between" style={{marginTop:12}}>
      <div className="note">Explainer: two-pane — category list + file-level drill-down. Power users can uncheck specific paths.</div>
      <button className="btn primary">Clean 8.3 GB →</button>
    </div>
  </AppShell>
);

// ============= PROTECTION =============
const ProtectionPre = () => (
  <AppShell title="Protection" state="PRE-SCAN" active="protect">
    <h1 className="ct-title">Protection</h1>
    <div className="ct-sub">Malware scanner + privacy cleaner + permission review.</div>
    <div className="row" style={{marginBottom:14}}>
      <div className="col card">
        <div className="card-title">Malware</div>
        <div className="tiny muted">Signature db updated 2d ago</div>
        <div style={{marginTop:8}}>
          <label className="tiny">Scan depth</label>
          <div style={{display:'flex', gap:4, marginTop:4}}>
            {['Quick','Balanced','Deep'].map((m,i)=>(
              <span key={m} className={`tag ${i===1?'acc':''}`}>{m}</span>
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
    <div className="row" style={{marginBottom:14}}>
      <div className="col card dashed" style={{padding:10}}>
        <div className="between"><span>Real-time monitor</span><span className="toggle on"><span/></span></div>
        <div className="tiny muted">Checks new installs in background</div>
      </div>
      <div className="col card dashed" style={{padding:10}}>
        <div className="between"><span>Background scan</span><span className="toggle on"><span/></span></div>
        <div className="tiny muted">Weekly sweep, low priority</div>
      </div>
    </div>
    <div className="between">
      <div className="note">Explainer: three sub-features on one pane. Toggles expose live protection without a scan.</div>
      <button className="btn primary">▶ Scan now</button>
    </div>
  </AppShell>
);

const ProtectionReview = () => (
  <AppShell title="Protection" state="REVIEW" active="protect">
    <h1 className="ct-title">2 threats found</h1>
    <div className="ct-sub">All auto-selected. Review before removing.</div>
    <div className="stack" style={{marginBottom:10}}>
      {[
        ['AdwareGenericMac.B', 'Adware', '/Applications/FreeVideoConverter.app', 'warn'],
        ['PUA:OSX.BundleInstaller', 'PUA', '~/Downloads/installer_helper', 'warn'],
      ].map(([n,t,p,tag])=>(
        <div key={n} className="lrow" style={{border:`1.2px solid var(--warn)`, borderRadius:6, padding:'10px'}}>
          <span className="chk on">✓</span>
          <div className="grow">
            <div style={{fontWeight:600}}>{n}</div>
            <div className="fname">{p}</div>
          </div>
          <span className={`tag ${tag}`}>{t}</span>
          <button className="btn sm ghost">Details</button>
        </div>
      ))}
    </div>
    <div className="card" style={{padding:10, marginBottom:10}}>
      <div className="hand" style={{fontSize:18, marginBottom:4}}>Privacy traces</div>
      <div className="row" style={{gap:6}}>
        {['Safari history · 2.1k','Chrome cookies · 842','Recent items · 23','Wi-Fi logs · 14'].map(s=>(
          <div key={s} className="col mono tiny" style={{border:'1px solid var(--ink-2)', padding:6, borderRadius:4, textAlign:'center'}}>{s}</div>
        ))}
      </div>
    </div>
    <div className="between">
      <div className="note">Explainer: threats surface urgently (red). Privacy traces separate — optional clean.</div>
      <button className="btn primary">Remove threats + clear traces</button>
    </div>
  </AppShell>
);

// ============= PERFORMANCE =============
const PerfPre = () => (
  <AppShell title="Performance" state="PRE-SCAN" active="perf">
    <h1 className="ct-title">Performance</h1>
    <div className="ct-sub">Maintenance tasks + login items + memory hogs.</div>
    <div className="row" style={{marginBottom:12}}>
      <div className="col card">
        <div className="card-title">Free up RAM</div>
        <div className="bar" style={{margin:'6px 0'}}><span style={{width:'78%'}}/></div>
        <div className="tiny muted mono">12.4 / 16 GB used</div>
      </div>
      <div className="col card">
        <div className="card-title">Free up disk</div>
        <div className="bar" style={{margin:'6px 0'}}><span style={{width:'62%'}}/></div>
        <div className="tiny muted mono">312 / 500 GB used</div>
      </div>
      <div className="col card">
        <div className="card-title">Battery</div>
        <div className="bar" style={{margin:'6px 0'}}><span style={{width:'88%'}}/></div>
        <div className="tiny muted mono">88% · 412 cycles</div>
      </div>
    </div>
    <div className="card dashed" style={{marginBottom:10}}>
      <div className="hand" style={{fontSize:18, marginBottom:6}}>Recommended tasks</div>
      {[
        ['Free up purgeable space', '8.1 GB'],
        ['Flush DNS cache', '~'],
        ['Reindex Spotlight', '~'],
        ['Thin Time Machine snapshots', '3.4 GB'],
        ['Run maintenance scripts', '~'],
      ].map(([n,s])=>(
        <div key={n} className="lrow"><span className="chk on">✓</span><div className="grow">{n}</div><span className="tag">{s}</span></div>
      ))}
    </div>
    <div className="between">
      <div className="note">Explainer: shows live vitals then offers atomic optimization tasks. Each task has "run" + "learn more".</div>
      <button className="btn primary">Run all ▸</button>
    </div>
  </AppShell>
);

const PerfAfter = () => (
  <AppShell title="Performance" state="AFTER" active="perf">
    <h1 className="ct-title">Tuned up.</h1>
    <div className="ct-sub">5 tasks complete · 11.5 GB reclaimed · est. +12% responsiveness</div>
    <div className="row" style={{marginBottom:14}}>
      <div className="col card"><div className="card-title">RAM freed</div><div className="mono tiny">4.2 GB returned</div></div>
      <div className="col card"><div className="card-title">Purgeable</div><div className="mono tiny">8.1 GB cleared</div></div>
      <div className="col card"><div className="card-title">Login items</div><div className="mono tiny">3 disabled</div></div>
    </div>
    <div className="card" style={{padding:10}}>
      <div className="hand" style={{fontSize:18, marginBottom:6}}>Heavy memory consumers — still running</div>
      {[
        ['Chrome','3.8 GB · 42 tabs','quit'],
        ['Xcode','2.1 GB','quit'],
        ['Slack','1.4 GB','quit'],
      ].map(([n,m,b])=>(
        <div key={n} className="lrow">
          <span className="sb-icon">{n[0]}</span>
          <div className="grow"><div>{n}</div><div className="fname">{m}</div></div>
          <button className="btn sm ghost">{b}</button>
        </div>
      ))}
    </div>
    <div className="note" style={{marginTop:10}}>Explainer: post-run recap + persistent offenders for manual action.</div>
  </AppShell>
);

// ============= APPLICATIONS =============
const AppsView = () => (
  <AppShell title="Applications" state="REVIEW" active="apps">
    <h1 className="ct-title">Applications</h1>
    <div className="ct-sub">Uninstaller + updater · 142 apps · 38 GB</div>
    <div className="row" style={{gap:8, marginBottom:10}}>
      {['All 142','Updates 7','Unused 12','Leftovers 3','32-bit 0'].map((t,i)=>(
        <span key={t} className={`tag ${i===1?'acc':''}`} style={{padding:'4px 10px'}}>{t}</span>
      ))}
    </div>
    <div className="card" style={{padding:0}}>
      {[
        ['Figma','124.3','v125 → v128','update','acc'],
        ['Slack','220.1','v4.38 → v4.42','update','acc'],
        ['Adobe Reader','812.0','last used 8 months ago','uninstall','warn'],
        ['VLC','88.4','up to date','—',''],
        ['Zoom','412.0','v5.17 (current)','—',''],
        ['Logitech Options','—','leftover files (app gone)','remove','warn'],
      ].map(([n,sz,meta,act,tag])=>(
        <div key={n} className="lrow" style={{padding:'10px 12px'}}>
          <span className="chk" />
          <span className="sb-icon">{n[0]}</span>
          <div className="grow">
            <div style={{fontWeight:600}}>{n}</div>
            <div className="fname">{sz !== '—' && `${sz} MB · `}{meta}</div>
          </div>
          {tag && <span className={`tag ${tag}`}>{act}</span>}
          <button className="btn sm ghost">Open</button>
        </div>
      ))}
    </div>
    <div className="note" style={{marginTop:10}}>Explainer: unified table · filter tabs · multi-select bulk actions. Leftover detection for apps dragged to Trash manually.</div>
  </AppShell>
);

// ============= SPACE LENS =============
const SpaceLens = () => (
  <AppShell title="Space Lens" state="REVIEW" active="space">
    <h1 className="ct-title">Space Lens</h1>
    <div className="ct-sub">Visual map of ~/ — click to zoom into any folder</div>
    <div className="row">
      <div className="col">
        <div className="treemap" style={{gridTemplateColumns:'2fr 1fr 1fr', gridTemplateRows:'1fr 1fr 80px', height:300}}>
          <div className="tm-cell" style={{gridRow:'1 / 3', background:'var(--accent-soft)'}}>
            <div className="hand" style={{fontSize:18}}>Movies</div>
            <div>142 GB</div>
          </div>
          <div className="tm-cell"><div className="hand" style={{fontSize:16}}>Photos</div><div>68 GB</div></div>
          <div className="tm-cell"><div className="hand" style={{fontSize:16}}>Library</div><div>42 GB</div></div>
          <div className="tm-cell"><div className="hand" style={{fontSize:16}}>Downloads</div><div>28 GB</div></div>
          <div className="tm-cell"><div className="hand" style={{fontSize:16}}>Projects</div><div>18 GB</div></div>
          <div className="tm-cell" style={{gridColumn:'1 / 4'}}><div>Documents · Music · Desktop · misc · &lt; 5GB each</div></div>
        </div>
        <div className="mono tiny muted" style={{marginTop:6}}>~/ → Movies/ (zoom level 1)</div>
      </div>
      <div style={{width:240}} className="stack">
        <div className="card" style={{padding:8}}>
          <div className="hand" style={{fontSize:16}}>Largest files</div>
          {[
            ['wedding-raw.mov','14.2 GB'],
            ['backup-2024.dmg','8.8 GB'],
            ['screen-rec-long.mov','6.1 GB'],
            ['xcode-archives/','5.4 GB'],
          ].map(([n,s])=>(
            <div key={n} className="lrow" style={{padding:'4px 2px'}}>
              <div className="grow fname">{n}</div>
              <span className="tag">{s}</span>
            </div>
          ))}
        </div>
        <button className="btn sm">Export to CSV</button>
      </div>
    </div>
    <div className="note" style={{marginTop:10}}>Explainer: treemap-style visualization; drag-to-trash supported; right-click for Reveal in Finder.</div>
  </AppShell>
);

// ============= CLOUD CLEANUP =============
const CloudCleanup = () => (
  <AppShell title="Cloud Cleanup" state="REVIEW" active="cloud">
    <h1 className="ct-title">Cloud Cleanup</h1>
    <div className="ct-sub">Review files across iCloud, Drive, Dropbox, OneDrive</div>
    <div className="row" style={{marginBottom:10}}>
      {[
        ['iCloud Drive','connected','112 GB'],
        ['Google Drive','connected','28 GB'],
        ['Dropbox','disconnected','—'],
        ['OneDrive','not linked','—'],
      ].map(([n,s,sz])=>(
        <div key={n} className="col card dashed" style={{padding:8, textAlign:'center'}}>
          <div style={{fontSize:13, fontWeight:600}}>{n}</div>
          <div className="tiny muted">{s}</div>
          <div className="mono tiny" style={{marginTop:4}}>{sz}</div>
        </div>
      ))}
    </div>
    <div className="card" style={{padding:0}}>
      {[
        ['old_screenshots/','iCloud · 4,211 files','2.1 GB'],
        ['duplicate PDFs (17)','Drive · flagged','480 MB'],
        ['large-videos > 1GB (6)','iCloud','11.8 GB'],
        ['shared-with-me expired','Drive · not accessed 1y+','3.2 GB'],
      ].map(([n,m,s])=>(
        <div key={n} className="lrow" style={{padding:'8px 12px'}}>
          <span className="chk on">✓</span>
          <div className="grow"><div>{n}</div><div className="fname">{m}</div></div>
          <span className="tag">{s}</span>
        </div>
      ))}
    </div>
    <div className="note" style={{marginTop:10}}>Explainer: OAuth to each provider; scans for dups, old, oversized. Actions preserve cloud trash for recovery.</div>
  </AppShell>
);

// ============= MY CLUTTER =============
const MyClutter = () => (
  <AppShell title="My Clutter" state="REVIEW" active="clutter">
    <h1 className="ct-title">My Clutter</h1>
    <div className="ct-sub">Duplicates, similar photos, screenshots, old downloads</div>
    <div className="row" style={{gap:8, marginBottom:12}}>
      {[
        ['Duplicates','41 sets · 890 MB'],
        ['Similar photos','128 pairs · 1.4 GB'],
        ['Screenshots','612 files · 3.8 GB'],
        ['Old downloads','82 files · 2.1 GB'],
        ['Video junk','12 files · 680 MB'],
      ].map(([n,s])=>(
        <div key={n} className="col card dashed" style={{padding:8}}>
          <div style={{fontSize:13, fontWeight:600}}>{n}</div>
          <div className="tiny muted">{s}</div>
        </div>
      ))}
    </div>
    <div className="card" style={{padding:10}}>
      <div className="hand" style={{fontSize:18, marginBottom:6}}>Similar photos — group 14 of 128</div>
      <div className="row" style={{gap:6}}>
        {[1,2,3,4].map(i=>(
          <div key={i} className="col" style={{textAlign:'center'}}>
            <div className="ph" style={{height:80}}>IMG_04{20+i}.HEIC</div>
            <div className="tiny muted mono" style={{marginTop:4}}>{i===1?'★ keep':'remove'}</div>
          </div>
        ))}
      </div>
    </div>
    <div className="note" style={{marginTop:10}}>Explainer: Clutter = softer calls than Cleanup. Smart-pick suggests keeper; user can override per group.</div>
  </AppShell>
);

// ============= ONBOARDING + MENUBAR EXTRA =============
const Onboarding = () => (
  <AppShell title="Welcome" state="FIRST-RUN" active="smart">
    <h1 className="ct-title">Welcome to CleanMYmacFree</h1>
    <div className="ct-sub">Open-source Mac care. Your data stays on your Mac.</div>
    <div className="row" style={{marginBottom:12}}>
      {[
        ['1. Grant access','Full disk + Automation'],
        ['2. Index your Mac','~2 min, once'],
        ['3. Run first scan','Smart Care'],
      ].map(([t,d])=>(
        <div key={t} className="col card dashed">
          <div className="card-title">{t}</div>
          <div className="tiny muted">{d}</div>
        </div>
      ))}
    </div>
    <div className="card" style={{padding:10}}>
      <div className="hand" style={{fontSize:18}}>Permissions requested</div>
      {[
        ['Full Disk Access','Required · read system junk locations','needed'],
        ['Automation','Required · quit apps for cleaning','needed'],
        ['Accessibility','Optional · monitor hung apps','optional'],
        ['Network','Optional · signature DB updates','optional'],
      ].map(([n,d,t])=>(
        <div key={n} className="lrow">
          <span className="chk" />
          <div className="grow"><div>{n}</div><div className="fname">{d}</div></div>
          <span className={`tag ${t==='needed'?'warn':''}`}>{t}</span>
        </div>
      ))}
    </div>
    <div className="between" style={{marginTop:12}}>
      <div className="note">Explainer: first-run. Transparent about what's needed vs optional. No account required — local-first.</div>
      <button className="btn primary">Continue →</button>
    </div>
  </AppShell>
);

const MenuBar = () => (
  <div style={{width:280, background:'var(--paper)', border:'1.5px solid var(--ink)', borderRadius:10, boxShadow:'3px 4px 0 rgba(0,0,0,0.08)', overflow:'hidden'}}>
    <div style={{padding:'10px 14px', borderBottom:'1.5px dashed var(--ink-2)', background:'var(--paper-2)'}}>
      <div className="hand" style={{fontSize:18, lineHeight:1}}>Mac Health</div>
      <div className="mono tiny muted">updated 4s ago</div>
    </div>
    <div style={{padding:12}}>
      {[
        ['CPU', '23%', 23],
        ['Memory', '12.4 / 16 GB', 78],
        ['Disk', '312 / 500 GB', 62],
        ['Battery', '88% · 3:42 left', 88],
        ['Network', '↓ 2.1 MB/s ↑ 0.3', 30],
      ].map(([l,v,p])=>(
        <div key={l} style={{marginBottom:8}}>
          <div className="between" style={{fontSize:11, marginBottom:2}}>
            <span className="mono">{l}</span>
            <span className="mono muted">{v}</span>
          </div>
          <div className="bar"><span style={{width:`${p}%`}}/></div>
        </div>
      ))}
      <div style={{borderTop:'1px dashed var(--ink-4)', margin:'10px 0', paddingTop:8}}>
        <div className="lrow" style={{padding:'4px 0'}}>
          <span className="sb-icon" style={{borderColor:'var(--ok)', color:'var(--ok)'}}>✓</span>
          <div className="grow tiny">Protection: active</div>
        </div>
        <div className="lrow" style={{padding:'4px 0'}}>
          <span className="sb-icon">⚡</span>
          <div className="grow tiny">Run Smart Care</div>
          <span className="tiny muted">↵</span>
        </div>
      </div>
    </div>
  </div>
);

const Settings = () => (
  <AppShell title="Settings" state="SETTINGS" active="smart">
    <h1 className="ct-title">Settings</h1>
    <div className="ct-sub">Scan rules · schedules · ignore list</div>
    <div className="row">
      <div style={{width:160}} className="stack">
        {['General','Cleanup','Protection','Schedule','Ignore list','Updates','About'].map((s,i)=>(
          <div key={s} className={`sb-item ${i===3?'active':''}`} style={{margin:0}}>{s}</div>
        ))}
      </div>
      <div className="col card">
        <div className="hand" style={{fontSize:20, marginBottom:6}}>Schedule</div>
        {[
          ['Smart Care','weekly · Sundays 9am',true],
          ['Malware scan','daily · 3am',true],
          ['Space Lens index','manual',false],
          ['Cloud Cleanup','monthly',false],
        ].map(([n,w,on])=>(
          <div key={n} className="lrow">
            <div className="grow"><div>{n}</div><div className="fname">{w}</div></div>
            <span className={`toggle ${on?'on':''}`}><span/></span>
          </div>
        ))}
        <div className="note" style={{marginTop:8}}>Explainer: granular scheduling. Default: everything opt-in, nothing runs without permission.</div>
      </div>
    </div>
  </AppShell>
);

// ============= EXPORT =============
Object.assign(window, {
  SmartCarePre, SmartCareDuring, SmartCareReview, SmartCareAfter,
  CleanupPre, CleanupReview,
  ProtectionPre, ProtectionReview,
  PerfPre, PerfAfter,
  AppsView, SpaceLens, CloudCleanup, MyClutter,
  Onboarding, MenuBar, Settings,
});
