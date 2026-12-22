import { useRef } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'motion/react'

type Props = { title: string; image: string; alt: string; crumb: string; parent?: { label: string; to: string }; children?: ReactNode }

export default function PageBanner({ title, image, alt, crumb, parent, children }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])

  return (
    <>
      <div ref={ref} className="relative h-[220px] overflow-hidden bg-navy sm:h-[300px]">
        <motion.div style={{ y }} className="absolute inset-0">
          <img src={`/images/${image}.jpg`} alt={alt} className="kenburns h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/45 to-transparent" aria-hidden />
        <div className="wrap absolute inset-x-0 bottom-0 pb-8">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl text-[2rem] text-white sm:text-[2.6rem]"
          >
            {title}
          </motion.h1>
          {children && (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.35 }}>
              {children}
            </motion.div>
          )}
        </div>
      </div>
      <nav aria-label="Breadcrumb" className="border-b border-line bg-ivory">
        <ol className="wrap flex flex-wrap items-center gap-x-2 py-2.5 text-[14px] text-muted">
          <li><Link to="/" className="hover:underline">Home</Link></li>
          {parent && (
            <>
              <li aria-hidden>/</li>
              <li><Link to={parent.to} className="hover:underline">{parent.label}</Link></li>
            </>
          )}
          <li aria-hidden>/</li>
          <li aria-current="page" className="text-navy">{crumb}</li>
        </ol>
      </nav>
    </>
  )
}
