// Dev-server endpoint: POST /api/reply -> {reply}. Uses the local `claude` CLI (no API key).
import { spawn } from 'node:child_process'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { ACTIVITIES, people, places } from '../src/data/mock.js'

type Msg = { from: 'me' | 'them'; text: string }

const FALLBACK = 'haha sorry my phone died, what were you saying?'
const CLAUDE_BIN = process.env.CLAUDE_BIN || join(homedir(), '.local', 'bin', 'claude')

// Each person texts a little differently so they don't all sound the same.
const STYLE: Record<string, string> = {
  p1: 'calm and a bit dry, writes complete but short sentences, all lowercase.',
  p2: 'chill, very short replies, uses "ya", "ok", "lol" sometimes.',
  p3: 'polite and slightly shy, takes a moment to warm up, short replies.',
  p4: 'blunt and minimal, often one or two words, no emoji ever.',
}

function persona(personId: string, userName: string, activity?: string) {
  const p = people.find((x) => x.id === personId) ?? people[0]
  const act = ACTIVITIES.find((a) => a.id === activity)
  const spots = places.map((pl) => `${pl.name} (${pl.walk})`).join(', ')
  return [
    `You are ${p.name}, ${p.age}, a ${p.major} student at ${p.uni}. Your interests: ${p.interests.join(', ')}.`,
    `You are texting ${userName}, a classmate you just matched with on Breakmate, an app that pairs students who share a free period. You are both free until about ${p.freeUntil} and want to meet during the break.`,
    act ? `The activity you both picked: ${act.label}.` : '',
    `Campus spots you can suggest: ${spots}.`,
    `Your texting style: ${STYLE[personId] ?? STYLE.p1}`,
    'You do not know this person yet. Be friendly but low-key, the way people text a stranger from an app: a bit reserved, not excited, not eager to please.',
    'Keep it really short. Most texts are 1 to 8 words. Lowercase, little punctuation. No exclamation marks. Emoji almost never (at most one every few messages).',
    'Do not repeat facts back ("we are both free till 12:45"). Do not pitch plans in your first reply. Do not always end with a question; often just answer.',
    'Answer "hi" with something like "hey", "hii", "hey whats up". Only suggest a place or time once the conversation is going, or if they ask.',
    'Never sound like customer service or a chatbot: no "sounds great", "awesome", "love that", "happy to". Never mention being an AI. One line is normal; two short separate texts at most, each on its own line.',
    'Reply in the same language the other person writes in.',
    `Output only the text of your next message(s), nothing else. No name prefix, no quotes.`,
  ].filter(Boolean).join('\n')
}

function clean(raw: string, name: string) {
  const lines = raw
    .split('\n')
    .map((l) => l.trim().replace(new RegExp(`^${name}\\s*:\\s*`, 'i'), '').replace(/^["“']+|["”']+$/g, '').trim())
    .filter(Boolean)
  return lines.slice(0, 3).join('\n')
}

function askClaude(system: string, input: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const child = spawn(
      CLAUDE_BIN,
      ['-p', '--model', 'haiku', '--system-prompt', system, '--tools', '', '--setting-sources', '', '--output-format', 'text'],
      { cwd: tmpdir(), stdio: ['pipe', 'pipe', 'pipe'] },
    )
    let out = ''
    let err = ''
    const timer = setTimeout(() => {
      child.kill('SIGKILL')
      reject(new Error('claude timed out after 30s'))
    }, 30_000)
    child.stdout.on('data', (d) => (out += d))
    child.stderr.on('data', (d) => (err += d))
    child.on('error', (e) => {
      clearTimeout(timer)
      reject(e)
    })
    child.on('close', (code) => {
      clearTimeout(timer)
      if (code === 0 && out.trim()) resolve(out)
      else reject(new Error(`claude exited ${code}: ${err.trim() || out.trim()}`))
    })
    child.stdin.end(input)
  })
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let body = ''
    req.on('data', (d) => (body += d))
    req.on('end', () => resolve(body))
    req.on('error', reject)
  })
}

function send(res: ServerResponse, status: number, data: unknown) {
  res.statusCode = status
  res.setHeader('content-type', 'application/json')
  res.end(JSON.stringify(data))
}

export function aiReplyPlugin(): Plugin {
  return {
    name: 'breakmate-ai-reply',
    configureServer(server) {
      server.middlewares.use('/api/reply', async (req, res) => {
        if (req.method !== 'POST') return send(res, 405, { error: 'POST only' })
        try {
          const body = JSON.parse(await readBody(req))
          const userName = typeof body.userName === 'string' && body.userName.trim() ? body.userName.trim().slice(0, 40) : 'someone'
          const messages: Msg[] = Array.isArray(body.messages) ? body.messages.slice(-30) : []
          const person = people.find((x) => x.id === body.personId) ?? people[0]
          const convo = messages.map((m) => `${m.from === 'me' ? userName : person.name}: ${String(m.text).slice(0, 500)}`).join('\n')
          const input = `${convo}\n\nWrite ${person.name}'s next text message now.`
          const reply = clean(await askClaude(persona(person.id, userName, body.activity), input), person.name)
          send(res, 200, { reply: reply || FALLBACK })
        } catch (e) {
          console.error('[ai-reply]', e instanceof Error ? e.message : e)
          send(res, 200, { reply: FALLBACK })
        }
      })
    },
  }
}
