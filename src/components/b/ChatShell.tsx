import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, Card, LargeTitle, rowClass, rowInteractive } from '../ui'
import Avatar from './Avatar'
import { Stagger, StaggerItem } from './motion'
import { useThreads, useUnread } from './chatStore'
import { people } from '../../data/mock'

function ChatListPane({ activeId }: { activeId?: string }) {
  const threads = useThreads()
  const unread = useUnread()
  const nav = useNavigate()
  const entries = Object.entries(threads)
    .filter(([, m]) => m.length)
    .sort((a, b) => b[1][b[1].length - 1].at - a[1][a[1].length - 1].at)
  if (!entries.length) {
    return (
      <>
        <LargeTitle title="Chat" />
        <div className="flex flex-col items-center px-6 py-16 text-center">
          <p className="text-[20px] font-semibold">No chats yet</p>
          <p className="mt-1 text-[15px] text-label-2">Say hi to someone who is free when you are.</p>
          <Button className="mt-6 !w-auto px-8" onClick={() => nav('/pair')}>Find people</Button>
        </div>
      </>
    )
  }
  return (
    <>
      <LargeTitle title="Chat" />
      <Stagger>
        <Card padded={false}>
          {entries.map(([personId, msgs]) => {
            const p = people.find((x) => x.id === personId)
            const last = msgs[msgs.length - 1]
            if (!p || !last) return null
            return (
              <StaggerItem key={personId}>
                <Link to={`/chat/${p.id}`} className={`${rowClass} ${rowInteractive} !py-3 ${activeId === p.id ? 'lg:bg-fill' : ''}`}>
                  <Avatar src={p.photo} name={p.name} size={44} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="flex items-center gap-2 truncate text-[17px] font-semibold">{p.name}{unread[p.id] && <span className="h-2 w-2 shrink-0 rounded-full bg-tint" aria-label="Unread" />}</p>
                      <span className="shrink-0 text-[13px] text-label-2">{last.time}</span>
                    </div>
                    <p className="truncate text-[15px] text-label-2">{last.from === 'me' ? 'You: ' : ''}{last.text}</p>
                  </div>
                </Link>
              </StaggerItem>
            )
          })}
        </Card>
      </Stagger>
    </>
  )
}

/** Phone: list or thread. Desktop (lg): list on the left, thread (or an empty pane) on the right. */
export default function ChatShell({ activeId, children }: { activeId?: string; children?: ReactNode }) {
  return (
    <div className="flex h-full">
      <div
        className={`${activeId ? 'hidden lg:block' : 'block'} mx-auto w-full max-w-md overflow-y-auto bg-bg px-4 pb-[calc(env(safe-area-inset-bottom)+6rem)] md:max-w-2xl md:px-8 md:pb-10 lg:mx-0 lg:w-[360px] lg:max-w-none lg:shrink-0 lg:border-r lg:border-separator lg:px-4`}
        style={{ paddingTop: 'env(safe-area-inset-top)' }}
      >
        <ChatListPane activeId={activeId} />
      </div>
      <div className={`${activeId ? 'flex' : 'hidden lg:flex'} min-w-0 flex-1 flex-col bg-bg`}>
        {children ?? (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-[17px] text-label-2">Pick a chat</p>
          </div>
        )}
      </div>
    </div>
  )
}
