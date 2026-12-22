import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Lightbox from './Lightbox'
import type { GalleryItem } from '../data/site'

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const categories = useMemo(() => ['All', ...Array.from(new Set(items.map((i) => i.category)))], [items])
  const [filter, setFilter] = useState('All')
  const [index, setIndex] = useState<number | null>(null)
  const shown = filter === 'All' ? items : items.filter((i) => i.category === filter)
  const close = useCallback(() => setIndex(null), [])

  return (
    <div>
      <div role="group" aria-label="Show photos of" className="flex flex-wrap gap-x-1 border-b border-line">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`relative -mb-px px-3 py-2 text-[15px] font-semibold ${filter === c ? 'text-navy' : 'text-muted hover:text-navy'}`}
          >
            {c}
            {filter === c && <motion.span layoutId="gallery-tab" className="absolute inset-x-0 -bottom-px h-[3px] bg-gold" />}
          </button>
        ))}
      </div>
      <motion.ul layout className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
        {shown.map((item, i) => (
          <motion.li
            layout
            key={item.title}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left" aria-label={`${item.title}: view larger`}>
              <span className="img-zoom block aspect-[4/3] bg-sand">
                <img src={`/images/${item.image}.jpg`} alt="" loading="lazy" className="h-full w-full object-cover" />
              </span>
              <span className="mt-2 block text-[15px] font-semibold text-navy group-hover:underline">{item.title}</span>
              <span className="block text-[14px] leading-snug text-muted">{item.text}</span>
            </button>
          </motion.li>
        ))}
        </AnimatePresence>
      </motion.ul>
      <Lightbox items={shown} index={index} onClose={close} onChange={setIndex} />
    </div>
  )
}
