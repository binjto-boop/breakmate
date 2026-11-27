import { useSyncExternalStore } from 'react'
import { chats, type Message } from '../../data/mock'

let threads: Record<string, Message[]> = Object.fromEntries(chats.map((c) => [c.personId, c.messages]))
let typing: Record<string, boolean> = {}
let unread: Record<string, boolean> = {}
let activeId: string | null = null
const activities: Record<string, string | undefined> = {}
const subs = new Set<() => void>()
const emit = () => subs.forEach((f) => f())

function subscribe(cb: () => void) {
  subs.add(cb)
  return () => subs.delete(cb)
}

export const useThreads = () => useSyncExternalStore(subscribe, () => threads)
export const useTyping = (personId: string) => useSyncExternalStore(subscribe, () => !!typing[personId])
export const useUnread = () => useSyncExternalStore(subscribe, () => unread)

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

function addMessage(personId: string, from: 'me' | string, text: string) {
  const list = threads[personId] ?? []
  threads = { ...threads, [personId]: [...list, { id: `l${Date.now()}-${list.length}`, from, text, time: now() }] }
  if (from !== 'me' && activeId !== personId) unread = { ...unread, [personId]: true }
  emit()
}

function setTyping(personId: string, on: boolean) {
  if (!!typing[personId] === on) return
  typing = { ...typing, [personId]: on }
  emit()
}

/** The chat thread currently on screen (so replies there are not marked unread). */
export function setActiveThread(personId: string | null) {
  activeId = personId
  if (personId && unread[personId]) {
    const { [personId]: _, ...rest } = unread
    unread = rest
    emit()
  }
}

/** Add my message and ask the other person to reply, like a human would. */
export function sendMessage(personId: string, text: string, activity?: string) {
  if (activity) activities[personId] = activity
  addMessage(personId, 'me', text)
  scheduleReply(personId)
}

// ---- AI replies ----

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const typingMs = (text: string) => Math.min(8000, Math.max(1500, text.length * rand(40, 60)))

const chains: Record<string, Promise<void>> = {}

function scheduleReply(personId: string) {
  // Runs are queued per person, so every reply sees all of my messages so far.
  chains[personId] = (chains[personId] ?? Promise.resolve()).then(() => run(personId)).catch(() => {})
}

async function run(personId: string) {
  const lastIsMine = () => {
    const l = threads[personId]
    return l?.length && l[l.length - 1].from === 'me'
  }
  if (!lastIsMine()) return // an earlier run already answered everything
  await sleep(rand(1500, 4000)) // "reading"
  setTyping(personId, true)
  const started = Date.now()
  let reply = 'haha sorry my phone died, what were you saying?'
  try {
    const res = await fetch('/api/reply', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        personId,
        activity: activities[personId],
        messages: (threads[personId] ?? []).map((m) => ({ from: m.from === 'me' ? 'me' : 'them', text: m.text })),
      }),
    })
    const data = await res.json()
    if (typeof data.reply === 'string' && data.reply.trim()) reply = data.reply
  } catch {
    // keep fallback
  }
  const lines = reply.split('\n').filter(Boolean)
  for (let i = 0; i < lines.length; i++) {
    const wait = typingMs(lines[i]) - (i === 0 ? Date.now() - started : 0)
    await sleep(Math.max(0, wait))
    addMessage(personId, personId, lines[i])
    if (i < lines.length - 1) await sleep(rand(300, 700))
  }
  setTyping(personId, false)
}
