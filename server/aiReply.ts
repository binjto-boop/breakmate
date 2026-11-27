// Dev-server endpoint: POST /api/reply -> {reply}. Uses the local `claude` CLI (no API key).
import { spawn } from 'node:child_process'
import { homedir, tmpdir } from 'node:os'
import { join } from 'node:path'
import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'
import { ACTIVITIES, me, people, places } from '../src/data/mock.js'

type Msg = { from: 'me' | 'them'; text: string }

const FALLBACK = 'haha sorry my phone died, what were you saying?'
const CLAUDE_BIN = process.env.CLAUDE_BIN || join(homedir(), '.local', 'bin', 'claude')

function persona(personId: string, activity?: string) {
  const p = people.find((x) => x.id === personId) ?? people[0]
  const act = ACTIVITIES.find((a) => a.id === activity)
  const spots = places.map((pl) => `${pl.name} (${pl.walk})`).join(', ')
  return [
    `You are ${p.name}, ${p.age}, a ${p.major} student at ${p.uni}. Your interests: ${p.interests.join(', ')}.`,
    `You are texting ${me.name}, a classmate you just matched with on Breakmate, an app that pairs students who share a free period. You are both free until about ${p.freeUntil} and want to meet during the break.`,
    act ? `The activity you both picked: ${act.label}.` : '',
    `Campus spots you can suggest: ${spots}.`,
    'Write like a real 19 to 21 year old texting: short, casual, lowercase is fine, an occasional emoji, sometimes ask a question back.',
    'Never mention being an AI. Never write long paragraphs. One to two short lines is normal; if you send two or three separate texts, put each on its own line.',
    'Suggest concrete meetup details (a place and a time) when it fits naturally, not in every message.',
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
          const messages: Msg[] = Array.isArray(body.messages) ? body.messages.slice(-30) : []
          const person = people.find((x) => x.id === body.personId) ?? people[0]
          const convo = messages.map((m) => `${m.from === 'me' ? me.name : person.name}: ${String(m.text).slice(0, 500)}`).join('\n')
          const input = `${convo}\n\nWrite ${person.name}'s next text message now.`
          const reply = clean(await askClaude(persona(person.id, body.activity), input), person.name)
          send(res, 200, { reply: reply || FALLBACK })
        } catch (e) {
          console.error('[ai-reply]', e instanceof Error ? e.message : e)
          send(res, 200, { reply: FALLBACK })
        }
      })
    },
  }
}
