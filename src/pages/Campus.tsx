import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import Gallery from '../components/Gallery'
import { gallery, university } from '../data/site'
import { useSeo } from '../lib/useSeo'
import Reveal from '../components/Reveal'

const facilities = [
  ['Training kitchens', 'Three kitchens: basic (20 stations), quantity (for batch and banquet cooking) and advanced (with a hot pass for plated service). There is also a separate bakery and pastry lab with a deck oven and proving cabinet.'],
  ['Training restaurant and bar', 'A 48-cover restaurant with its own service area and a small bar counter. It opens to guests for lunch on Thursdays during term.'],
  ['Front office lab', 'A reception counter, lobby seating and four terminals running hotel property management software, used for check-in, billing and night-audit practicals.'],
  ['Housekeeping rooms', 'Six furnished guest rooms, one of them a suite, with a linen room and a small laundry.'],
  ['Computer lab', '40 systems with reservation, accounting and office software. Open to students until 8 pm on weekdays.'],
  ['Seminar halls', 'Two seminar halls in Block C. Seminar Hall 2 seats 120 and is where most guest lectures are held.'],
  ['Library', 'The university library holds the school’s collection of hospitality, culinary and management books and journals, and provides access to online databases.'],
  ['Student facilities', 'Hostels for men and women, a cafeteria, the student-run café in Block C, sports grounds and a gym.'],
]

export default function Campus() {
  useSeo('Campus & Facilities', `Training kitchens, restaurant, front office lab, housekeeping rooms and student facilities at the ${university.shortSchool}, ${university.name}.`)

  return (
    <>
      <PageBanner title="Campus and facilities" image="restaurant-set" alt="Tables set for service in the training restaurant" crumb="Campus Life" />

      <div className="wrap py-12 lg:py-16">
        <Reveal className="prose-uni max-w-[760px]">
          <p className="text-[18px] leading-relaxed">
            Most of the school’s teaching happens in Block C, which houses the kitchens, training restaurant, front office lab and
            housekeeping rooms. The rest of the campus (library, hostels, sports grounds) is shared with the other schools of the
            university.
          </p>
          <p>
            The photographs below show the main training spaces. If you would like to see them in person, come to the open day or{' '}
            <Link to="/contact">book a visit</Link>.
          </p>
        </Reveal>

        <section className="mt-10" aria-labelledby="gallery-title">
          <h2 id="gallery-title" className="sr-only">Photo gallery</h2>
          <Gallery items={gallery} />
          <p className="mt-6 text-[13px] text-muted">Photographs are representative and will be replaced with photographs of the campus.</p>
        </section>

        <section className="mt-16 grid gap-12 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="facilities-title">
          <Reveal>
            <h2 id="facilities-title" className="text-[1.8rem]">Facilities in detail</h2>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {facilities.map(([t, d]) => (
                <div key={t} className="grid gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6">
                  <dt className="font-semibold text-navy">{t}</dt>
                  <dd className="text-[16px] text-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.12} className="self-start">
          <aside className="border border-line bg-ivory p-6">
            <h2 className="text-[1.4rem]">Student life</h2>
            <p className="mt-3 text-[16px] text-muted">
              Student clubs are run by the students themselves, with a faculty adviser for each. Current clubs include:
            </p>
            <ul className="mt-3 space-y-1 text-[16px]">
              {['Culinary club', 'Bakery club', 'Beverage society', 'Events committee', 'Sustainability group', 'Cultural and sports committees'].map((c) => (
                <li key={c} className="flex gap-2"><span className="text-gold-deep" aria-hidden>›</span>{c}</li>
              ))}
            </ul>
            <p className="mt-4 text-[16px] text-muted">
              The events committee organises the annual food festival in March, which is open to the public.
            </p>
            <div className="img-zoom mt-5"><img src="/images/cafe.jpg" alt="Students at the campus café" loading="lazy" className="aspect-[4/3] w-full object-cover" /></div>
          </aside>
          </Reveal>
        </section>
      </div>
    </>
  )
}
