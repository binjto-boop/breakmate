import { me } from './mock'

export type MyProfile = {
  name: string
  uni: string
  major: string
  photo: string
  interests: string[]
  socials: Record<string, string | undefined>
}

/** If 'bm_profile' exists use only its values (empty stays empty). Fall back to the mock user only when it doesn't exist. */
export function loadProfile(): MyProfile {
  try {
    const raw = localStorage.getItem('bm_profile')
    if (raw) {
      const p = JSON.parse(raw) ?? {}
      return {
        name: String(p.name ?? '').trim(),
        uni: String(p.uni ?? '').trim(),
        major: String(p.major ?? '').trim(),
        photo: typeof p.photo === 'string' ? p.photo : '',
        interests: Array.isArray(p.interests) ? p.interests.map(String) : [],
        socials: p.socials && typeof p.socials === 'object' ? p.socials : {},
      }
    }
  } catch {
    // unreadable: use the mock user
  }
  return { name: me.name, uni: me.uni, major: me.major, photo: me.photo, interests: me.interests, socials: me.socials }
}
