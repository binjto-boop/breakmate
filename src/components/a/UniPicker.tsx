// iOS style searchable university picker: bottom sheet on phone, centered panel on desktop.
import { useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { UNIVERSITIES, type University } from '../../data/universities'
import { focusRing, useSpring } from './style'

export function UniPicker({ value, onChange }: { value: string; onChange: (name: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`flex min-h-11 w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-[17px] transition hover:bg-fill/30 active:bg-fill/40 ${focusRing} focus-visible:ring-inset focus-visible:ring-offset-0`}
      >
        <span className="w-24 shrink-0">University</span>
        <span className={`min-w-0 flex-1 truncate text-right ${value ? 'text-label' : 'text-label-3'}`}>{value || 'Choose'}</span>
        <span className="text-label-3">›</span>
      </button>
      <AnimatePresence>
        {open && (
          <Sheet
            value={value}
            onClose={() => setOpen(false)}
            onPick={(n) => {
              onChange(n)
              setOpen(false)
            }}
          />
        )}
      </AnimatePresence>
    </>
  )
}

function Sheet({ value, onClose, onPick }: { value: string; onClose: () => void; onPick: (name: string) => void }) {
  const spring = useSpring(380, 36)
  const [q, setQ] = useState('')

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const groups = useMemo(() => {
    const s = q.trim().toLowerCase()
    const match = (u: University) => !s || u.name.toLowerCase().includes(s) || u.short.toLowerCase().includes(s)
    return [
      { title: 'Public', items: UNIVERSITIES.filter((u) => u.type === 'public' && match(u)) },
      { title: 'Private', items: UNIVERSITIES.filter((u) => u.type === 'private' && match(u)) },
    ].filter((g) => g.items.length)
  }, [q])

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <motion.div className="absolute inset-0 bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
      <motion.div
        role="dialog"
        aria-label="Choose university"
        className="relative flex h-[85dvh] w-full max-w-md flex-col overflow-hidden rounded-t-2xl bg-bg md:h-[70vh] md:rounded-2xl"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={spring}
      >
        <div className="flex h-14 shrink-0 items-center justify-between px-4">
          <h2 className="text-[17px] font-semibold">University</h2>
          <button onClick={onClose} className={`cursor-pointer rounded px-1 text-[17px] text-tint hover:opacity-70 ${focusRing}`}>Cancel</button>
        </div>
        <div className="shrink-0 px-4 pb-3">
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search"
            className="h-10 w-full rounded-[10px] bg-fill px-3 text-[17px] outline-none placeholder:text-label-3 focus-visible:ring-2 focus-visible:ring-tint/50"
          />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-8">
          {groups.map((g) => (
            <section key={g.title} className="mb-5">
              <h3 className="mb-1.5 px-4 text-[13px] uppercase tracking-wide text-label-2">{g.title}</h3>
              <div className="overflow-hidden rounded-2xl bg-card [&>*+*]:border-t [&>*+*]:border-separator">
                {g.items.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => onPick(u.name)}
                    className={`flex min-h-11 w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left transition hover:bg-fill/40 active:bg-fill ${focusRing} focus-visible:ring-inset focus-visible:ring-offset-0`}
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[17px] font-semibold">{u.short}</span>
                      <span className="block text-[15px] text-label-2">{u.name}</span>
                    </span>
                    {value === u.name && <span className="text-tint">✓</span>}
                  </button>
                ))}
              </div>
            </section>
          ))}
          {groups.length === 0 && <p className="px-4 pt-6 text-center text-[15px] text-label-2">No results</p>}
        </div>
      </motion.div>
    </div>,
    document.body,
  )
}
