import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Avatar from './Avatar'
import { Stagger, StaggerItem } from './motion'
import { useThreads } from './chatStore'
import { people } from '../../data/mock'

function ChatListPane({ activeId }: { activeId?: string }) {
  const threads = useThreads()
  return (
    <>
      <header className="px-4 pt-12 pb-2 md:px-8 md:pt-10 lg:px-5">
        <h1 className="text-[34px] font-bold leading-tight tracking-tight">Chat</h1>
      </header>
      <Stagger className="mx-4 mt-2 overflow-hidden rounded-card bg-card md:mx-8 lg:mx-4">
        {Object.entries(threads).map(([personId, msgs]) => {
          const p = people.find((x) => x.id === personId)
          const last = msgs[msgs.length - 1]
          if (!p || !last) return null
          return (
            <StaggerItem key={personId} className="[&:not(:first-child)]:border-t [&:not(:first-child)]:border-separator">
              <Link
                to={`/chat/${p.id}`}
                className={`flex w-full items-center gap-3 px-4 py-3 transition-colors hover:bg-fill/50 active:bg-fill ${activeId === p.id ? 'lg:bg-fill' : ''}`}
              >
                <Avatar src={p.photo} name={p.name} size={52} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[17px] font-semibold">{p.name}</p>
                    <span className="shrink-0 text-[14px] text-label-2">{last.time}</span>
                  </div>
                  <p className="truncate text-[15px] text-label-2">{last.from === 'me' ? 'You: ' : ''}{last.text}</p>
                </div>
              </Link>
            </StaggerItem>
          )
        })}
      </Stagger>
    </>
  )
}

/** Phone: list or thread. Desktop (lg): list on the left, thread (or an empty pane) on the right. */
export default function ChatShell({ activeId, children }: { activeId?: string; children?: ReactNode }) {
  return (
    <div className="flex h-full">
      <div className={`${activeId ? 'hidden lg:block' : 'block'} w-full overflow-y-auto bg-bg pb-28 md:pb-10 lg:w-[340px] lg:shrink-0 lg:border-r lg:border-separator`}>
        <ChatListPane activeId={activeId} />
      </div>
      <div className={`${activeId ? 'flex' : 'hidden lg:flex'} min-w-0 flex-1 flex-col bg-bg`}>
        {children ?? (
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-label-3">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 4c4.6 0 8 3 8 6.8S16.6 17.6 12 17.6c-1 0-1.9-.1-2.8-.4L5 19.5l1-3.6C4.7 14.8 4 13 4 10.8 4 7 7.4 4 12 4z" />
            </svg>
            <p className="text-[17px] text-label-2">Pick a chat</p>
          </div>
        )}
      </div>
    </div>
  )
}
