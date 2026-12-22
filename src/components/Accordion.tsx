import { useId, useState } from 'react'
import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export type AccordionItem = { title: ReactNode; meta?: ReactNode; content: ReactNode }

export default function Accordion({ items, defaultOpen = null }: { items: AccordionItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen)
  const base = useId()
  return (
    <div className="mt-6 border-t border-line">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={i} className="border-b border-line">
            <h3 className="font-sans text-[17px] font-semibold">
              <button
                id={`${base}-b${i}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className={`group flex w-full items-center gap-4 px-1 py-3 text-left text-navy hover:bg-ivory/70 ${isOpen ? 'bg-ivory/70' : ''}`}
              >
                <span className="flex-1">{item.title}</span>
                {item.meta && <span className="hidden text-[14px] font-normal text-muted sm:block">{item.meta}</span>}
                <ChevronDown className={`h-5 w-5 shrink-0 text-gold-deep transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-p${i}`}
                  role="region"
                  aria-labelledby={`${base}-b${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-1 pb-5 pt-1">{item.content}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
