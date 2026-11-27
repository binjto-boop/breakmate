// Local database for the account (demo stand-in for Supabase).
// One JSON blob in localStorage, a version number and a migrate step.
// Other students, places, activities and universities stay static seed data (mock.ts, universities.ts).
import { useSyncExternalStore } from 'react'

export type Provider = 'google' | 'linkedin' | 'email'
export type Day = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri'
export const DAYS: Day[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

export type Message = { id: string; from: 'me' | string; text: string; time: string; at: number }

export type Profile = {
  name: string
  age: string
  uni: string
  major: string
  interests: string[]
  socials: { instagram?: string; x?: string; linkedin?: string }
  photo?: string
}

export type Meetup = { personId: string; placeId: string; time: string }

export type DbState = {
  version: number
  account: { id: string; provider: Provider | null; email?: string; createdAt: number } | null
  onboarded: boolean
  profile: Profile
  freeSlots: Record<Day, number[]>
  chats: Record<string, Message[]>
  unread: Record<string, boolean>
  sentHi: string[]
  meetups: Meetup[]
  selectedPlace: Record<string, string>
}

export const DB_VERSION = 1
const KEY = 'bm_db_v1'

export const INITIAL_STATE: DbState = {
  version: DB_VERSION,
  account: null,
  onboarded: false,
  profile: { name: '', age: '', uni: '', major: '', interests: [], socials: {} },
  freeSlots: { Mon: [], Tue: [], Wed: [], Thu: [], Fri: [] },
  chats: {},
  unread: {},
  sentHi: [],
  meetups: [],
  selectedPlace: {},
}

/** Bring stored data of any older version up to the current shape, filling gaps from INITIAL_STATE. */
function migrate(raw: unknown): DbState {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<DbState>
  // Add `if ((r.version ?? 0) < 2) { ... }` steps here when the shape changes.
  return {
    ...INITIAL_STATE,
    ...r,
    profile: { ...INITIAL_STATE.profile, ...(r.profile ?? {}) },
    freeSlots: { ...INITIAL_STATE.freeSlots, ...(r.freeSlots ?? {}) },
    version: DB_VERSION,
  }
}

function load(): DbState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return migrate(JSON.parse(raw))
  } catch {
    // unreadable or blocked: start clean
  }
  return INITIAL_STATE
}

let state: DbState = load()
const subs = new Set<() => void>()

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // storage unavailable or full: keep working in memory
  }
}

function set(next: DbState) {
  state = next
  persist()
  subs.forEach((f) => f())
}

function subscribe(cb: () => void) {
  subs.add(cb)
  return () => subs.delete(cb)
}

// Keep tabs in sync.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== KEY && e.key !== null) return
    state = load()
    subs.forEach((f) => f())
  })
}

export const getDb = () => state

/** Subscribe to a slice of the db. The selector must return a stable reference (a field, not a new object). */
export function useDb<T>(selector: (s: DbState) => T): T {
  return useSyncExternalStore(subscribe, () => selector(state))
}

// ---- Actions ----

export function signIn(provider: Provider, email?: string) {
  set({ ...state, account: { id: `u${Date.now().toString(36)}`, provider, email, createdAt: Date.now() } })
}

/** Seeded demo account so the app opens without onboarding. Replaces the whole db. */
export function loadTestAccount() {
  set({
    ...INITIAL_STATE,
    account: { id: 'test', provider: 'google', email: 'test@breakmate.app', createdAt: Date.now() },
    onboarded: true,
    profile: {
      name: 'Alex',
      age: '20',
      uni: 'National Technical University of Athens',
      major: 'Computer Science',
      interests: ['Coding', 'Music', 'Football'],
      socials: { instagram: 'alex' },
    },
    // Chosen to overlap with several people in mock.ts on every weekday.
    freeSlots: { Mon: [10, 12, 13], Tue: [9, 13, 14], Wed: [12, 13], Thu: [11, 12, 16], Fri: [10, 12, 15] },
  })
}

/** Sign out and wipe everything: the next person starts as a brand-new account. */
export function signOut() {
  set(INITIAL_STATE)
}

export function saveProfile(profile: Profile) {
  set({ ...state, profile })
}

export function completeOnboarding() {
  set({ ...state, onboarded: true })
}

export function setFreeSlots(freeSlots: Record<Day, number[]>) {
  set({ ...state, freeSlots })
}

/** Mark one hour free or busy. */
export function setSlot(day: Day, hour: number, free: boolean) {
  const cur = state.freeSlots[day]
  if (cur.includes(hour) === free) return
  const next = free ? [...cur, hour].sort((a, b) => a - b) : cur.filter((h) => h !== hour)
  set({ ...state, freeSlots: { ...state.freeSlots, [day]: next } })
}

export function toggleSlot(day: Day, hour: number) {
  setSlot(day, hour, !state.freeSlots[day].includes(hour))
}

const now = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

/** Append a message to a thread. Messages from others mark the thread unread unless `read` is true. */
export function addMessage(personId: string, from: 'me' | string, text: string, read = from === 'me') {
  const list = state.chats[personId] ?? []
  const msg: Message = { id: `m${Date.now()}-${list.length}`, from, text, time: now(), at: Date.now() }
  set({
    ...state,
    chats: { ...state.chats, [personId]: [...list, msg] },
    unread: read ? state.unread : { ...state.unread, [personId]: true },
  })
}

/** Add my own message. (The fake reply flow lives in chatStore.) */
export const sendMessage = (personId: string, text: string) => addMessage(personId, 'me', text)

export function markRead(personId: string) {
  if (!state.unread[personId]) return
  const { [personId]: _, ...rest } = state.unread
  set({ ...state, unread: rest })
}

export function markHiSent(personId: string) {
  if (state.sentHi.includes(personId)) return
  set({ ...state, sentHi: [...state.sentHi, personId] })
}

/** One meetup per person: a new one replaces the old. */
export function addMeetup(m: Meetup) {
  set({ ...state, meetups: [...state.meetups.filter((x) => x.personId !== m.personId), m] })
}

export function selectPlace(personId: string, placeId: string) {
  if (state.selectedPlace[personId] === placeId) return
  set({ ...state, selectedPlace: { ...state.selectedPlace, [personId]: placeId } })
}
