import { useSyncExternalStore } from 'react'
import { chats, type Message } from '../../data/mock'

let threads: Record<string, Message[]> = Object.fromEntries(chats.map((c) => [c.personId, c.messages]))
const subs = new Set<() => void>()

export function useThreads() {
  return useSyncExternalStore(
    (cb) => {
      subs.add(cb)
      return () => subs.delete(cb)
    },
    () => threads,
  )
}

export function sendMessage(personId: string, text: string) {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  const list = threads[personId] ?? []
  threads = { ...threads, [personId]: [...list, { id: `l${Date.now()}-${list.length}`, from: 'me', text, time }] }
  subs.forEach((f) => f())
}
