import { useNavigate } from 'react-router-dom'
import { Screen, LargeTitle } from '../components/ui'
import Avatar from '../components/b/Avatar'
import { chats, people } from '../data/mock'

export default function ChatList() {
  const nav = useNavigate()
  return (
    <Screen>
      <LargeTitle title="Chat" />
      <div className="mx-4 mt-2 overflow-hidden rounded-card bg-card">
        {chats.map((c) => {
          const p = people.find((x) => x.id === c.personId)
          const last = c.messages[c.messages.length - 1]
          if (!p || !last) return null
          return (
            <button
              key={c.personId}
              onClick={() => nav(`/chat/${p.id}`)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left active:bg-fill [&:not(:first-child)]:border-t [&:not(:first-child)]:border-separator"
            >
              <Avatar src={p.photo} name={p.name} size={52} />
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-[17px] font-semibold">{p.name}</p>
                  <span className="shrink-0 text-[14px] text-label-2">{last.time}</span>
                </div>
                <p className="truncate text-[15px] text-label-2">{last.from === 'me' ? 'You: ' : ''}{last.text}</p>
              </div>
            </button>
          )
        })}
      </div>
    </Screen>
  )
}
