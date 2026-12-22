import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { GalleryItem } from '../data/site'

type Props = { items: GalleryItem[]; index: number | null; onClose: () => void; onChange: (i: number) => void }

export default function Lightbox({ items, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocus = useRef<Element | null>(null)
  const open = index !== null

  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onChange(((index ?? 0) + 1) % items.length)
      if (e.key === 'ArrowLeft') onChange(((index ?? 0) - 1 + items.length) % items.length)
      if (e.key === 'Tab') {
        const nodes = document.querySelectorAll<HTMLElement>('#lightbox button')
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      ;(lastFocus.current as HTMLElement | null)?.focus?.()
    }
  }, [open, index, items.length, onChange, onClose])

  const item = index !== null ? items[index] : null

  return (
    <AnimatePresence>
      {item && index !== null && (
        <motion.div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title}, image ${index + 1} of ${items.length}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex flex-col bg-navy-950/95 backdrop-blur-md"
          onClick={onClose}
        >
          <div className="flex items-center justify-between px-5 py-4 text-ivory sm:px-8" onClick={(e) => e.stopPropagation()}>
            <p className="text-[14px] text-ivory/70">
              {index + 1} of {items.length}
            </p>
            <button ref={closeRef} type="button" onClick={onClose} className="flex h-11 w-11 items-center justify-center border border-white/25 hover:border-gold hover:text-gold" aria-label="Close gallery">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
            <AnimatePresence mode="wait">
              <motion.figure
                key={item.image + index}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="flex max-h-full flex-col items-center"
              >
                <img src={`/images/${item.image}.jpg`} alt={`${item.title}: ${item.text}`} className="max-h-[72svh] w-auto max-w-full object-contain" />
                <figcaption className="mt-5 max-w-xl text-center text-ivory">
                  <span className="block font-serif text-xl md:text-2xl">{item.title}</span>
                  <span className="mt-1 block text-sm text-ivory/60">{item.text}</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button type="button" onClick={() => onChange((index - 1 + items.length) % items.length)}
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-ivory hover:border-gold hover:text-gold sm:left-6" aria-label="Previous image">
              <ChevronLeft className="h-5 w-5" aria-hidden />
            </button>
            <button type="button" onClick={() => onChange((index + 1) % items.length)}
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-ivory hover:border-gold hover:text-gold sm:right-6" aria-label="Next image">
              <ChevronRight className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
