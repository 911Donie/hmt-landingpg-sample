import { Children, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { university } from '../data/site'
import Reveal from './Reveal'

type Props = { sections: { id: string; label: string }[]; children: ReactNode; asideExtra?: ReactNode }

/** Inner page with a sticky "On this page" sidebar, like most university department pages. */
export default function InnerLayout({ sections, children, asideExtra }: Props) {
  const [active, setActive] = useState(sections[0]?.id)

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-20% 0px -70% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) obs.observe(el)
    })
    const onScroll = () => {
      if (window.scrollY < 200) setActive(sections[0]?.id)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      obs.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [sections])

  return (
    <div className="wrap grid gap-10 py-12 lg:grid-cols-[230px_1fr] lg:gap-14 lg:py-16">
      <aside className="lg:sticky lg:top-20 lg:self-start">
        <nav aria-label="On this page" className="border border-line">
          <p className="border-b border-line bg-ivory px-4 py-2.5 text-[14px] font-bold text-navy">On this page</p>
          <ul className="flex flex-wrap gap-x-4 px-4 py-2 lg:block lg:p-0">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? 'true' : undefined}
                  className={`block py-1.5 text-[15px] lg:border-l-[3px] lg:px-4 lg:py-2 ${
                    active === s.id ? 'font-semibold text-navy lg:border-gold lg:bg-ivory/60' : 'text-charcoal hover:text-navy hover:underline lg:border-transparent'
                  }`}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-6 hidden border border-line p-4 text-[14px] text-muted lg:block">
          <p className="font-bold text-navy">Admissions office</p>
          <p className="mt-1">{university.hours}</p>
          <p className="mt-2"><a className="text-link" href={`tel:${university.admissionsPhone.replace(/\s/g, '')}`}>{university.admissionsPhone}</a></p>
          <p><a className="text-link [overflow-wrap:anywhere]" href={`mailto:${university.admissionsEmail}`}>{university.admissionsEmail}</a></p>
        </div>
        {asideExtra}
      </aside>
      <div className="prose-uni min-w-0 max-w-[820px]">
        {Children.toArray(children).map((child, i) => (
          <Reveal key={i} y={20}>{child}</Reveal>
        ))}
      </div>
    </div>
  )
}
