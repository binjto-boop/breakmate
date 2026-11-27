# Breakmate build plan

A web app (runs in any browser, works well on phones) that pairs students who are free at the same time and tells them where to meet.

## Stack

| Part | Choice | Why |
|---|---|---|
| Frontend | Vite + React + TypeScript | Fast to set up, everyone can learn it |
| Styling | Tailwind CSS | Quick, consistent, mobile first |
| Backend | Supabase | Login, database, live chat and photo uploads in one place, free tier, no server to run |
| Map | Leaflet + OpenStreetMap | Free, no API key |
| Places | OpenStreetMap Overpass API | Free list of nearby cafés and shops |
| Hosting | Cloudflare Pages | Free, auto deploys from `main` |

The app is a PWA so people can "Add to Home Screen" and it feels like a real app.

## Screens

1. **Onboarding** (first open): 3 short slides: what it does, how pairing works, allow location.
2. **Sign up / log in**: email magic link or Google.
3. **Profile setup**: photo, name, age, uni, major, interests (pick tags), social links (Instagram, X, LinkedIn).
4. **Timetable**: weekly grid; tap the hours you are free. Can edit any time.
5. **Home**: shows your next free period and one big **Pair** button, plus "12 people are free with you right now".
6. **Pick what you want**: chat, study, project partner, play a game, eat, just hang out.
7. **Matches**: cards of people free at the same time, best match first, with shared interests shown. Tap to send a request.
8. **Meet**: once both accept: map with a suggested spot (on campus or a café nearby), time, and a chat.
9. **Chat**: messages with your matches.
10. **Profile**: view and edit your own profile.

Bottom toolbar on every main screen: Home, Matches, Chat, Profile, with Pair as the big center button.

## Data (Supabase tables)

- `profiles`: id, name, age, uni, major, photo_url, interests[], instagram, x, linkedin
- `free_slots`: user_id, weekday, start_time, end_time
- `pair_requests`: id, from_user, to_user, activity, slot_date, status (pending / accepted / declined)
- `meetups`: id, request_id, place_name, lat, lng, starts_at
- `messages`: id, meetup_id, sender_id, text, created_at
- `places`: id, uni, name, type, lat, lng, tags[] (campus spots we add by hand)

Row level security on every table so people only see what they should.

## How matching works

1. Find people at the same uni whose free slots overlap with yours today, at least 20 minutes.
2. Keep people who picked the same activity (or "anything").
3. Score: shared interests (most weight), same major or year, how long the overlap is.
4. Sort by score and show the top ones.

Where to meet: take places from `places` for that uni plus nearby cafés from Overpass, keep ones that fit the activity (study: library or quiet café; eat: café or canteen; play: common room) and are close to both people, and pick the nearest.

## Build order

**Week 1: base**
- Set up repo, Vite + React + Tailwind, Supabase project, Cloudflare Pages deploy
- Login, profile setup, photo upload

**Week 2: core**
- Timetable grid
- Home screen with Pair button and "people free now" count
- Matching query and Matches screen

**Week 3: meet**
- Pair requests (send, accept, decline)
- Meet screen with map and suggested place
- Live chat

**Week 4: polish**
- Onboarding slides
- PWA (install, icon)
- Social links on profile cards
- Test with real classmates, fix bugs

## Who does what (5 people)

| Person | Area |
|---|---|
| 1 | Setup, deploy, login, Supabase tables and security |
| 2 | Profile setup, photo upload, profile screen |
| 3 | Timetable grid and matching logic |
| 4 | Map, places, meet screen |
| 5 | Design, onboarding, toolbar, chat |

## Working together

- Everyone works on their own branch and opens a pull request into `main`.
- One other person reviews before merging.
- Supabase keys go in `.env.local`, never in git.
