import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Avatar from '../components/b/Avatar'
import ChatShell from '../components/b/ChatShell'
import { sendMessage, setActiveThread, useThreads, useTyping } from '../components/b/chatStore'
import { spring } from '../components/b/motion'
import { people } from '../data/mock'

function Thread({ personId }: { personId: string }) {
  const nav = useNavigate()
  const person = people.find((p) => p.id === personId) ?? people[0]
  const messages = useThreads()[person.id] ?? []
  const typing = useTyping(person.id)
  const [text, setText] = useState('')
  const scroller = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    const el = scroller.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: first.current ? 'auto' : 'smooth' })
    first.current = false
  }, [messages.length, typing])

  useEffect(() => {
    setActiveThread(person.id)
    return () => setActiveThread(null)
  }, [person.id])

  function send() {
    const t = text.trim()
    if (!t) return
    sendMessage(person.id, t)
    setText('')
  }

  return (
    <motion.div className="flex h-full min-h-0 flex-1 flex-col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
      <header className="shrink-0 border-b border-separator bg-card/80 px-4 backdrop-blur-xl md:px-8" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
       <div className="flex h-11 items-center gap-3">
        <button onClick={() => nav('/chat')} aria-label="Back" className="flex h-11 w-8 items-center justify-start text-tint active:opacity-60 lg:hidden">
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M10 2L2 10l8 8" /></svg>
        </button>
        <Avatar src={person.photo} name={person.name} size={32} />
        <p className="min-w-0 flex-1 truncate text-[17px] font-semibold">{person.name}</p>
       </div>
      </header>

      <div ref={scroller} className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-4 py-4 md:px-8">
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
        <AnimatePresence>
          {typing && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={spring}
              style={{ originX: 0, originY: 1 }}
              className="flex justify-start"
              aria-label={`${person.name} is typing`}
            >
              <div className="flex items-center gap-1 rounded-[18px] bg-fill px-4 py-3.5">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="h-2 w-2 rounded-full bg-label-3"
                    animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.15, ease: 'easeInOut' }}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className="flex shrink-0 items-center gap-2 border-t border-separator bg-card/80 px-4 pt-2 backdrop-blur-xl md:px-8"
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
