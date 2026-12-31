import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, CalendarDays, FileText, MapPin, Pause, Play } from 'lucide-react'
import { events, goals, heroSlides, notices, otherProgrammes, programme, testimonials, university } from '../data/site'
import { useSeo } from '../lib/useSeo'
import Reveal from '../components/Reveal'
import Counter from '../components/Counter'

const reasons = [
  { title: 'Study from anywhere', text: 'The programme is online, so you don’t have to move, commute or pay for a hostel.' },
  { title: 'Room for a job', text: 'Online study makes it easier to work alongside your course, in hospitality or anything else.' },
  { title: 'All four departments, twice', text: 'Food production, food and beverage service, front office and housekeeping are taught in both semesters.' },
  { title: 'Teachers who have worked in hotels', text: 'Learn from people who spent years in hotel kitchens, front offices and banquets before they started teaching.' },
  { title: 'More than practical skills', text: 'Semester 2 adds Communicative English, Personality Development, Building Management, and Stores & Stock Management.' },
  { title: 'Career support', text: 'Grooming advice, CV clinics and mock interviews are part of the programme, not an afterthought.' },
]

const careers = [
  'Hotel operations', 'Food & beverage management', 'Professional kitchens', 'Front office & guest relations',
  'Housekeeping & facilities', 'Events and banqueting', 'Cruise lines', 'Airline & flight catering',
  'Resorts and leisure', 'Restaurants & cafés of your own',
]

export default function Home() {
  useSeo('School of Hotel Management', `${university.school}, ${university.name}. Bachelor of Hotel Management admissions ${university.admissionsYear}.`)
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setI((v) => (v + 1) % heroSlides.length), 7000)
    return () => clearInterval(t)
  }, [paused])

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative bg-navy" aria-label="Welcome">
        <div className="relative h-[460px] overflow-hidden sm:h-[540px]">
          <motion.div style={{ y: bgY }} className="absolute inset-0">
          <AnimatePresence initial={false}>
            <motion.img
              key={i}
              src={`/images/${heroSlides[i].image}.jpg`}
              alt={heroSlides[i].caption}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="kenburns absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/55 to-navy/0" aria-hidden />
          <motion.div style={{ y: textY }} className="wrap relative flex h-full flex-col justify-center">
            <div className="max-w-xl text-white">
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-[15px] font-semibold text-gold">
                {university.school}
              </motion.p>
              <h1 className="mt-3 text-[2.3rem] leading-[1.1] text-white sm:text-[3.3rem]">
                {['Where', 'hospitality', 'meets', 'excellence'].map((w, idx) => (
                  <span key={w} className="mr-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom last:mr-0">
                    <motion.span
                      className="inline-block"
                      initial={{ y: '105%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, delay: 0.2 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {w}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.65 }} className="mt-5 text-[18px] leading-relaxed text-white/85">
                Learn hotel management online in two semesters. Study from anywhere, and earn while you study.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="mt-7 flex flex-wrap gap-3">
                <Link to="/hotel-management" className="btn-gold">About the programme</Link>
                <Link to="/admissions" className="inline-flex items-center gap-2 border border-white/60 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-white/10">
                  Admissions {university.admissionsYear}
                </Link>
              </motion.div>
            </div>
          </motion.div>
          <div className="absolute bottom-0 right-0 bg-navy/80 p-2 text-white/80">
            <button type="button" onClick={() => setPaused((p) => !p)} className="flex h-7 w-7 items-center justify-center border border-white/30 hover:bg-white/10" aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}>
              {paused ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
            </button>
          </div>
        </div>
      </section>

      {/* Quick links */}
      <nav aria-label="Quick links" className="border-b border-line bg-ivory">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {[
            { to: '/admissions', title: 'Apply for 2027–28', sub: `Closes ${university.applicationsClose}` },
            { to: '/admissions#enquiry', title: 'Request a prospectus', sub: 'Sent by email within two working days' },
            { to: '/contact', title: 'Join the online open day', sub: '17 January, 10.00 am' },
            { to: '/admissions#faq', title: 'Fees & scholarships', sub: 'Read the admissions FAQs' },
          ].map((q, idx) => (
            <li key={q.title} className={`border-line ${idx % 2 ? 'border-l' : ''} ${idx > 1 ? 'border-t lg:border-t-0' : ''} ${idx === 2 ? 'lg:border-l' : ''}`}>
              <Link to={q.to} className="group block py-5 pr-3 sm:px-5">
                <span className="flex items-center justify-between gap-2 font-semibold text-navy group-hover:underline">
                  {q.title} <ArrowRight className="h-4 w-4 shrink-0 text-gold-deep" aria-hidden />
                </span>
                <span className="mt-0.5 block text-[14px] text-muted">{q.sub}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Welcome + notices */}
      <section className="wrap grid gap-12 py-14 lg:grid-cols-[1.5fr_1fr] lg:gap-16 lg:py-20">
        <Reveal className="prose-uni">
          <h2 className="text-[1.9rem]">Welcome to the School</h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            {university.name} is an online school for people who want to work in hotels, restaurants, resorts, cruise ships and
            events. You study from wherever you live, and you don’t have to stop working to do it.
          </p>
          <p>
            The programme runs for two semesters. Semester 1 covers food production, food and beverage service, front office and
            housekeeping. Semester 2 takes all four further and adds English, personality development, building management and
            stores management.
          </p>
          <p>
            If you are thinking of applying, join the online open day on 17 January, or{' '}
            <Link to="/contact">send your questions</Link> to the admissions office. You can also read more{' '}
            <Link to="/about">about {university.name}</Link>.
          </p>
          <p className="mt-6 text-[15px] text-muted">
            <span className="font-semibold text-navy">Prof. [Name]</span>, Dean, {university.shortSchool}
          </p>
        </Reveal>

        <Reveal delay={0.12} className="self-start">
        <aside id="notices" aria-labelledby="notices-title" className="border border-line">
          <div className="flex items-center justify-between border-b border-line bg-ivory px-5 py-3">
            <h2 id="notices-title" className="font-sans text-[17px] font-bold">Notices</h2>
            <span className="text-[13px] text-muted">Latest first</span>
          </div>
          <ul className="divide-y divide-line">
            {notices.map((n) => (
              <li key={n.title}>
                <Link to={n.to} className="group flex gap-3 px-5 py-3.5 transition-colors hover:bg-ivory">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep transition-transform group-hover:translate-x-0.5" aria-hidden />
                  <span>
                    <span className="block text-[15px] leading-snug text-navy group-hover:underline">{n.title}</span>
                    <span className="mt-0.5 block text-[13px] text-muted">{n.date}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </aside>
        </Reveal>
      </section>

      {/* Programmes */}
      <section className="border-y border-line bg-ivory py-14 lg:py-16" aria-labelledby="prog-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="prog-title" className="text-[1.9rem]">Programmes offered</h2>
            <Link to="/hotel-management" className="text-link text-[15px]">Full details of the BHM programme</Link>
          </div>
          <Reveal className="mt-6 overflow-x-auto border border-line bg-white">
            <table className="data-table min-w-[640px]">
              <thead>
                <tr>
                  <th scope="col">Programme</th>
                  <th scope="col">Level</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Eligibility</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="font-semibold">
                    <Link to="/hotel-management" className="text-link">{programme.name} ({programme.abbr})</Link>
                  </th>
                  <td>UG</td>
                  <td>{programme.duration}</td>
                  <td>10+2, any stream</td>
                </tr>
                {otherProgrammes.map((p) => (
                  <tr key={p.title} className="transition-colors hover:bg-ivory/60">
                    <th scope="row" className="font-normal">{p.title}</th>
                    <td>{p.level}</td>
                    <td>{p.duration}</td>
                    <td>{p.eligibility}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
          <p className="mt-3 text-[14px] text-muted">Programmes other than the BHM are listed as examples. Check the admission notification for the programmes open this year.</p>
        </div>
      </section>

      {/* Feature: goals */}
      <section className="wrap grid items-start gap-10 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20" aria-labelledby="goals-title">
        <Reveal as="figure">
          <div className="img-zoom"><img src="/images/students-laptop.jpg" alt="Students working together on a laptop" loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
        </Reveal>
        <Reveal delay={0.12} className="prose-uni">
          <p className="label">Our goals</p>
          <h2 id="goals-title" className="mt-2 text-[1.9rem]">Start your career before you graduate</h2>
          <dl className="mt-5 space-y-5">
            {goals.map((g) => (
              <div key={g.title}>
                <dt className="font-semibold text-navy">{g.title}</dt>
                <dd className="mt-1 text-[16px] text-muted">{g.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6"><Link to="/about#goals" className="btn-secondary">More about our goals</Link></p>
        </Reveal>
      </section>

      {/* Why study here */}
      <section className="border-t border-line py-14 lg:py-20" aria-labelledby="why-title">
        <div className="wrap">
          <Reveal><h2 id="why-title" className="text-[1.9rem]">Why students choose {university.name}</h2></Reveal>
          <dl className="mt-8 grid gap-x-12 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, idx) => (
              <Reveal key={r.title} delay={(idx % 3) * 0.08} className="border-t-2 border-gold pt-4">
                <dt className="font-serif text-[1.2rem] text-navy">{r.title}</dt>
                <dd className="mt-2 text-[16px] text-muted">{r.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Departments strip */}
      <section className="bg-navy py-14 text-white lg:py-16" aria-labelledby="study-title">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="study-title" className="text-[1.9rem] text-white">What you will study</h2>
            <Link to="/hotel-management#curriculum" className="text-[15px] text-gold underline underline-offset-4 hover:text-white">Full curriculum</Link>
          </div>
          <dl className="mt-8 grid grid-cols-2 border-y border-white/15 md:grid-cols-4">
            {[
              ['100%', 'online, from wherever you live'],
              ['2', 'semesters'],
              ['12', 'topics in total'],
              ['4', 'hotel departments covered'],
            ].map(([v, l], idx) => (
              <div key={l} className={`py-5 ${idx % 2 ? 'pl-5' : 'pr-5'} md:px-5 ${idx ? 'md:border-l md:border-white/15' : 'md:pl-0'} ${idx > 1 ? 'border-t border-white/15 md:border-t-0' : ''}`}>
                <dd className="font-serif text-[2.2rem] leading-none text-gold"><Counter value={v} /></dd>
                <dt className="mt-2 text-[15px] text-white/70">{l}</dt>
              </div>
            ))}
          </dl>
          <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
            {[
              ['kitchen-pass', 'Food Production', 'How a professional kitchen works'],
              ['restaurant-set', 'Food & Beverage Service', 'Looking after guests at the table'],
              ['lobby-lounge', 'Front Office', 'Reception, reservations and guest care'],
              ['room-classic', 'Housekeeping', 'Rooms, linen and hotel standards'],
            ].map(([img, t, d], idx) => (
              <Reveal as="li" key={t} delay={idx * 0.08} className="group">
                <Link to="/hotel-management#curriculum" className="img-zoom block" tabIndex={-1} aria-hidden>
                  <img src={`/images/${img}.jpg`} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover" />
                </Link>
                <p className="mt-3 font-semibold">{t}</p>
                <p className="text-[15px] text-white/70">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Careers + quotes */}
      <section className="wrap grid gap-12 py-14 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:py-20">
        <Reveal className="prose-uni">
          <h2 className="text-[1.9rem]">Where graduates work</h2>
          <p className="mt-4">
            Most BHM graduates start in hotel operations, often in the department they enjoyed most. Others go to
            sea with cruise lines, into airline catering, events or restaurant groups. A few each year start something of their own.
          </p>
          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {careers.map((c) => (
              <li key={c} className="flex gap-2 text-[16px]"><span className="text-gold-deep" aria-hidden>›</span>{c}</li>
            ))}
          </ul>
          <p className="mt-6"><Link to="/placements">Placements and industrial training</Link></p>
        </Reveal>
        <Reveal delay={0.12}>
          <h2 className="text-[1.9rem]">From our students</h2>
          <div className="mt-5 space-y-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="border-l-[3px] border-gold pl-5">
                <blockquote className="font-serif text-[1.1rem] leading-relaxed text-navy">“{t.quote}”</blockquote>
                <figcaption className="mt-2 text-[15px] text-muted">{t.name}, {t.role}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-5 text-[13px] text-muted">Sample quotes. Replace with quotes from students who have agreed to be named.</p>
        </Reveal>
      </section>

      {/* Events */}
      <section className="border-t border-line bg-ivory py-14 lg:py-16" aria-labelledby="events-title">
        <div className="wrap">
          <h2 id="events-title" className="text-[1.9rem]">Coming up</h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-3">
            {events.map((e, idx) => (
              <Reveal as="li" key={e.title} delay={idx * 0.08} className="flex gap-4 border border-line bg-white p-5 transition-shadow duration-300 hover:shadow-md">
                <div className="w-16 shrink-0 self-start border border-navy/15 text-center">
                  <p className="bg-navy py-0.5 text-[13px] font-semibold text-white">{e.month}</p>
                  <p className="py-1 font-serif text-[1.7rem] leading-tight text-navy">{e.day}</p>
                </div>
                <div>
                  <h3 className="font-sans text-[17px] font-semibold leading-snug">{e.title}</h3>
                  <p className="mt-1 flex items-center gap-1.5 text-[14px] text-muted"><MapPin className="h-3.5 w-3.5" aria-hidden />{e.place}</p>
                  <p className="mt-2 text-[15px] text-muted">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Admissions band */}
      <section className="bg-navy py-12 text-white" aria-labelledby="apply-title">
        <div className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 id="apply-title" className="text-[1.7rem] text-white">Admissions for {university.admissionsYear} are open</h2>
            <p className="mt-2 flex items-center gap-2 text-white/75">
              <CalendarDays className="h-4 w-4 text-gold" aria-hidden /> Last date to apply: {university.applicationsClose}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/admissions" className="btn-gold">How to apply</Link>
            <Link to="/admissions#enquiry" className="inline-flex items-center border border-white/60 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-white/10">Ask a question</Link>
          </div>
        </div>
      </section>
    </>
  )
}
