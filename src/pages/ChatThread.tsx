import { useEffect, useRef, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Avatar from '../components/b/Avatar'
import { chats, people, type Message } from '../data/mock'

export default function ChatThread() {
  const { id } = useParams()
  const nav = useNavigate()
  const person = people.find((p) => p.id === id) ?? people[0]
  const [messages, setMessages] = useState<Message[]>(() => chats.find((c) => c.personId === person.id)?.messages ?? [])
  const [text, setText] = useState('')
  const end = useRef<HTMLDivElement>(null)

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'end' })
  }, [messages])

  function send() {
    const t = text.trim()
    if (!t) return
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
    setMessages((m) => [...m, { id: `l${m.length}-${Date.now()}`, from: 'me', text: t, time }])
    setText('')
  }

  return (
    <div className="mx-auto flex h-full max-w-md flex-col bg-bg">
      <header className="sticky top-0 z-10 flex items-center gap-2 border-b border-separator bg-card/80 px-2 pb-2 backdrop-blur-xl" style={{ paddingTop: 'calc(env(safe-area-inset-top) + 8px)' }}>
        <button onClick={() => nav('/chat')} aria-label="Back" className="flex h-10 w-10 items-center justify-center text-tint active:opacity-60">
          <svg width="12" height="20" viewBox="0 0 12 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M10 2L2 10l8 8" /></svg>
        </button>
        <Avatar src={person.photo} name={person.name} size={36} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-semibold leading-tight">{person.name}</p>
          <p className="text-[12px] text-label-2">Free until {person.freeUntil}</p>
        </div>
      </header>

      <div className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
        {messages.map((m) => {
          const mine = m.from === 'me'
          return (
            <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[75%] rounded-[18px] px-3.5 py-2 text-[17px] leading-snug ${mine ? 'bg-tint text-white' : 'bg-fill text-label'}`}>
                {m.text}
              </div>
            </div>
          )
        })}
        <div ref={end} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          send()
        }}
        className="flex items-center gap-2 border-t border-separator bg-card/80 px-3 pt-2 backdrop-blur-xl"
        style={{ paddingBottom: 'calc(env(safe-area-inset-bottom) + 8px)' }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message"
          className="h-10 min-w-0 flex-1 rounded-full bg-fill px-4 text-[17px] outline-none placeholder:text-label-3"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          aria-label="Send"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-tint text-white transition active:scale-95 disabled:opacity-30"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      </form>
    </div>
  )
}
