import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import TabBar from './components/TabBar'
import Onboarding from './pages/Onboarding'
import Login from './pages/Login'
import ProfileSetup from './pages/ProfileSetup'
import Timetable from './pages/Timetable'
import Profile from './pages/Profile'
import Home from './pages/Home'
import Pair from './pages/Pair'
import Matches from './pages/Matches'
import Meet from './pages/Meet'
import ChatList from './pages/ChatList'
import ChatThread from './pages/ChatThread'

// Screens without the bottom tab bar.
const NO_TABS = ['/welcome', '/login', '/setup']

function Shell() {
  const { pathname } = useLocation()
  const showTabs = !NO_TABS.includes(pathname) && !pathname.startsWith('/chat/')
  return (
    <>
      <Routes>
        <Route path="/welcome" element={<Onboarding />} />
        <Route path="/login" element={<Login />} />
        <Route path="/setup" element={<ProfileSetup />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/" element={<Home />} />
        <Route path="/pair" element={<Pair />} />
        <Route path="/matches" element={<Matches />} />
        <Route path="/meet/:id" element={<Meet />} />
        <Route path="/chat" element={<ChatList />} />
        <Route path="/chat/:id" element={<ChatThread />} />
      </Routes>
      {showTabs && <TabBar />}
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
