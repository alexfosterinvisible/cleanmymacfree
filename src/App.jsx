import { AppProvider, useApp } from './AppContext'
import SmartCare from './modules/SmartCare'
import Cleanup from './modules/Cleanup'
import Protection from './modules/Protection'
import Performance from './modules/Performance'
import Applications from './modules/Applications'
import SpaceLens from './modules/SpaceLens'
import CloudCleanup from './modules/CloudCleanup'
import MyClutter from './modules/MyClutter'
import Settings from './modules/Settings'
import Onboarding from './modules/Onboarding'

function Router() {
  const { module } = useApp()
  const modules = {
    smart: <SmartCare />,
    cleanup: <Cleanup />,
    protect: <Protection />,
    perf: <Performance />,
    apps: <Applications />,
    space: <SpaceLens />,
    cloud: <CloudCleanup />,
    clutter: <MyClutter />,
    settings: <Settings />,
    onboard: <Onboarding />,
  }
  return modules[module] ?? <SmartCare />
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  )
}
