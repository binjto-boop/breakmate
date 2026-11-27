import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Avatar from '../components/b/Avatar'
import ChatShell from '../components/b/ChatShell'
import { sendMessage, useThreads } from '../components/b/chatStore'
import { spring } from '../components/b/motion'
import { people } from '../data/mock'

function Thread({ personId }: { personId: string }) {
  const nav = useNavigate()
  const person = people.find((p) => p.id === personId) ?? people[0]
  const messages = useThreads()[person.id] ?? []
  const [text, setText] = useState('')
  const scroller = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: first.current ? 'auto' : 'smooth' })
    first.current = false
  }, [messages.length])

  function send() {
    const t = text.trim()
    if (!t) return
    sendMessage(person.id, t)
    setText('')
  }

  return (
    <motion.div className="flex h-full min-h-0 flex-1 flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
      <header className="flex shrink-0 items-center gap-2 border-b border-separator bg-card/80 px-2 pb-2 backdrop-blur-xl lg:px-4" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 8px)' }}>
        <button onClick={() => nav('/chat')} aria-label="Back" className="flex h-10 w-10 items-center justify-center text-tint active:opacity-60 lg:hidden">
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 2L2 10l8 8" /></svg>
        </button>
        <Avatar src={person.photo} name={person.name} size={36} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-semibold leading-tight">{person.name}</p>
          <p className="text-[12px] text-label-2">Free until {person.freeUntil}</p>
        </div>
      </header>

      <div ref={scroller} className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-4 lg:px-6">
        <AnimatePresence initial={false}>
          {messages.map((m) => {
            const mine = m.from === 'me'
            return (
              <motion.div
                key={m.id}
                layout="position"
                initial={{ opacity: 0, y: 16, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={spring}
                style={{ originX: mine ? 1 : 0, originY: 1 }}
                className={`flex ${mine ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[75%] rounded-[18px] px-3.5 py-2 text-[17px] leading-snug ${mine ? 'bg-tint text-white' : 'bg-fill text-label'}`}>
                  {m.text}
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className="flex shrink-0 items-center gap-2 border-t border-separator bg-card/80 px-3 pt-2 backdrop-blur-xl lg:px-6"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)' }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message"
          className="h-10 min-w-0 flex-1 rounded-full bg-fill px-4 text-[17px] outline-none placeholder:text-label-3 focus-visible:ring-2 focus-visible:ring-tint/50"
        />
        <motion.button
          type="submit"
          disabled={!text.trim()}
          aria-label="Send"
          whileTap={{ scale: 0.88 }}
          transition={spring}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-tint text-white transition-opacity disabled:opacity-30"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </motion.button>
      </form>
    </motion.div>
  )
}

export default function ChatThread() {
  const { id = '' } = useParams()
  return (
    <ChatShell activeId={id}>
      <Thread key={id} personId={id} />
    </ChatShell>
  )
}
