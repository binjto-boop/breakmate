// Fake data so the UI runs before the backend exists. Replace with Supabase later.

export type Activity = 'chat' | 'study' | 'project' | 'play' | 'eat' | 'hangout'

export const ACTIVITIES: { id: Activity; label: string; emoji: string }[] = [
  { id: 'chat', label: 'Chat', emoji: '💬' },
  { id: 'study', label: 'Study', emoji: '📚' },
  { id: 'project', label: 'Project', emoji: '🛠️' },
  { id: 'play', label: 'Play a game', emoji: '🎮' },
  { id: 'eat', label: 'Eat', emoji: '🥪' },
  { id: 'hangout', label: 'Hang out', emoji: '☕️' },
]

export type Person = {
  id: string
  name: string
  age: number
  major: string
  uni: string
  photo: string
  interests: string[]
  freeUntil: string
  socials: { instagram?: string; x?: string; linkedin?: string }
}

export const me: Person = {
  id: 'me',
  name: 'Jason',
  age: 18,
  major: 'Computer Science',
  uni: 'University of Athens',
  photo: 'https://i.pravatar.cc/200?img=12',
  interests: ['Coding', 'Design', 'Guitar', 'Football'],
  freeUntil: '13:00',
  socials: { instagram: 'jason', linkedin: 'jason' },
}

export const people: Person[] = [
  { id: 'p1', name: 'Eleni', age: 19, major: 'Architecture', uni: 'University of Athens', photo: 'https://i.pravatar.cc/200?img=47', interests: ['Design', 'Coffee', 'Photography'], freeUntil: '13:00', socials: { instagram: 'eleni' } },
  { id: 'p2', name: 'Nikos', age: 20, major: 'Computer Science', uni: 'University of Athens', photo: 'https://i.pravatar.cc/200?img=33', interests: ['Coding', 'Football', 'Chess'], freeUntil: '12:45', socials: { x: 'nikos', linkedin: 'nikos' } },
  { id: 'p3', name: 'Maria', age: 19, major: 'Economics', uni: 'University of Athens', photo: 'https://i.pravatar.cc/200?img=45', interests: ['Guitar', 'Hiking'], freeUntil: '13:30', socials: { instagram: 'maria' } },
  { id: 'p4', name: 'Giorgos', age: 21, major: 'Mechanical Eng.', uni: 'University of Athens', photo: 'https://i.pravatar.cc/200?img=14', interests: ['Football', 'Gaming'], freeUntil: '13:00', socials: {} },
]

export type Place = { id: string; name: string; type: string; walk: string; lat: number; lng: number }

export const places: Place[] = [
  { id: 'pl1', name: 'Library Café', type: 'Café', walk: '3 min walk', lat: 37.968, lng: 23.778 },
  { id: 'pl2', name: 'Main Courtyard', type: 'Campus', walk: '1 min walk', lat: 37.9685, lng: 23.7772 },
  { id: 'pl3', name: 'Student Canteen', type: 'Canteen', walk: '5 min walk', lat: 37.9677, lng: 23.7791 },
]

export type Message = { id: string; from: 'me' | string; text: string; time: string }

export const chats: { personId: string; messages: Message[] }[] = [
  { personId: 'p1', messages: [
    { id: 'm1', from: 'p1', text: 'Hey! Library Café at 12:10?', time: '11:58' },
    { id: 'm2', from: 'me', text: 'Sounds good, see you there', time: '11:59' },
  ] },
  { personId: 'p2', messages: [
    { id: 'm3', from: 'p2', text: 'Want to work on the project together?', time: 'Yesterday' },
  ] },
]

/** Weekly timetable: free hours per weekday, 8 to 18. */
export const freeSlots: Record<string, number[]> = {
  Mon: [10, 12], Tue: [9, 13, 14], Wed: [12], Thu: [11, 12, 16], Fri: [10, 15],
}
