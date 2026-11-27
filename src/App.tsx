import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence, MotionConfig, motion } from 'motion/react'
import TabBar from './components/TabBar'
import Sidebar from './components/Sidebar'
import { useMediaQuery } from './components/b/useMediaQuery'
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
import { loadTestAccount, useDb } from './data/db'

// Full-screen flows: no tab bar and no sidebar.
const FULLSCREEN = ['/welcome', '/login', '/setup']

const variants = {
  initial: (push: boolean) => ({ opacity: 0, x: push ? 48 : 0, y: push ? 0 : 10 }),
  animate: { opacity: 1, x: 0, y: 0, transition: { opacity: { duration: 0.2 }, default: { type: 'spring' as const, stiffness: 420, damping: 36 } } },
  exit: { opacity: 0, transition: { duration: 0.1 } },
}

function Shell() {
  const location = useLocation()
  const { pathname } = location
  const onboarded = useDb((s) => s.onboarded)
  const desktop = useMediaQuery('(min-width: 1024px)')
  const fullscreen = FULLSCREEN.includes(pathname)
  const inThread = pathname.startsWith('/chat/')
  // Phone and tablet: chat threads and meetups slide in from the right.
  const push = !desktop && /^\/(chat|meet)\/[^/]+$/.test(pathname)
  // Desktop chat is two panes, so moving between chats must not replay the page transition.
  const key = desktop && pathname.startsWith('/chat') ? '/chat' : pathname

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [key])

  // Not onboarded and not in the onboarding flow: open on the test account instead.
  const inFlow = FULLSCREEN.includes(pathname) || (pathname === '/timetable' && location.search.includes('setup=1'))
  const needsTest = !onboarded && !inFlow
  useEffect(() => {
    if (needsTest) loadTestAccount()
  }, [needsTest])
  if (needsTest) return null
  // Already set up: Back from the app must not land on the welcome or login screens.
  if (onboarded && (pathname === '/welcome' || pathname === '/login')) return <Navigate to="/" replace />

  return (
    <>
      {!fullscreen && <Sidebar />}
      <main className={`h-full ${fullscreen ? '' : 'md:pl-20 lg:pl-64'}`}>
        <AnimatePresence mode="wait" initial={false} custom={push}>
          <motion.div key={key} custom={push} variants={variants} initial="initial" animate="animate" exit="exit" className="h-full">
            <Routes location={location}>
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
          </motion.div>
        </AnimatePresence>
      </main>
      {!fullscreen && <TabBar hidden={inThread} />}
    </>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Shell />
      </BrowserRouter>
    </MotionConfig>
  )
}
