import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import InnerLayout from '../components/InnerLayout'
import { sampleRecruiters, stats, university } from '../data/site'
import { useSeo } from '../lib/useSeo'
import Counter from '../components/Counter'

const sections = [
  { id: 'overview', label: 'Placement cell' },
  { id: 'figures', label: 'Placement figures' },
  { id: 'training', label: 'Industrial training' },
  { id: 'preparation', label: 'Preparing for placements' },
  { id: 'exposure', label: 'Industry exposure' },
  { id: 'recruiters', label: 'Recruiters' },
  { id: 'employers', label: 'For employers' },
]

export default function Placements() {
  useSeo('Placements & Careers', `Industrial training, placement preparation and recruitment at the ${university.shortSchool}, ${university.name}.`)

  return (
    <>
      <PageBanner title="Placements and careers" image="team-meeting" alt="Students in a discussion with a hotel professional" crumb="Placements" />

      <InnerLayout sections={sections}>
        <section id="overview" className="scroll-mt-24">
          <h2 className="text-[1.8rem]">The placement cell</h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            The school has its own placement cell, separate from the university’s central placement office, because hospitality
            recruitment works differently: hotels hire in batches, often months ahead, and usually want to meet students during
            their industrial training.
          </p>
          <p>
            The cell is run by a placement officer and two faculty coordinators. It arranges industrial training for every student,
            organises interviews with employers and keeps in touch with alumni who now recruit for their own employers.
          </p>
        </section>

        <section id="figures" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Placement figures</h2>
          <dl className="mt-5 grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="border-b border-r border-line p-4">
                <dd className="font-serif text-[1.8rem] text-navy"><Counter value={s.value} /></dd>
                <dt className="mt-1 text-[14px] leading-snug text-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[14px] text-muted">Figures will be published after verification by the university. A year-wise placement report will be linked here.</p>
        </section>

        <section id="training" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Industrial training</h2>
          <p className="mt-4">
            During industrial training, students work in a hotel and rotate through the kitchen, food and beverage service, front
            office and housekeeping. The placement cell arranges the hotels, and a faculty mentor keeps in touch throughout.
          </p>
          <p className="note mt-5">The length and dates of training for the two-semester programme will be published here once confirmed.</p>
          <p className="mt-4">
            Many hotels pay trainees a stipend, though this is not guaranteed. A number of students are offered jobs by their
            training hotel before they graduate.
          </p>
        </section>

        <figure className="mt-10">
          <div className="img-zoom"><img src="/images/kitchen-pass.jpg" alt="A trainee chef working on the pass in a hotel kitchen" loading="lazy" className="aspect-[16/8] w-full object-cover" /></div>
        </figure>

        <section id="preparation" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Preparing for placements</h2>
          <p className="mt-4">Preparation is part of the programme:</p>
          <ol className="numbers">
            <li><strong>Grooming and etiquette</strong>: personal presentation, business etiquette, telephone manners.</li>
            <li><strong>CV clinics</strong>: one-to-one reviews of CVs and, for food production students, a photo portfolio of their work.</li>
            <li><strong>Mock interviews and group discussions</strong>, often with HR managers from hotels as panel members.</li>
            <li><strong>Pre-placement talks</strong>: recruiters present their company and training programmes before interviewing.</li>
            <li><strong>Interviews</strong> with employers.</li>
          </ol>
        </section>

        <section id="exposure" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Industry exposure</h2>
          <p className="mt-4">
            Outside the training placement, students meet the industry through guest lectures (usually one or two a month),
            online careers sessions and their own part-time or full-time work in hospitality.
          </p>
        </section>

        <section id="recruiters" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Recruiters</h2>
          <p className="mt-4">
            The list of organisations that have recruited from the school, and those that take our students for industrial
            training, will be published here once confirmed. Types of employers include:
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
            {sampleRecruiters.map((r) => (
              <li key={r} className="flex h-20 items-center justify-center bg-white px-3 text-center text-[15px] text-muted transition-colors hover:bg-ivory hover:text-navy">{r}</li>
            ))}
          </ul>
        </section>

        <section id="employers" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">For employers</h2>
          <p className="mt-4">
            If you would like to recruit graduates, take students for industrial training or give a guest lecture, please write to
            the placement officer at <a href={`mailto:${university.placementsEmail}`}>{university.placementsEmail}</a>. Interviews
            for the 2027 batch are scheduled between January and March 2027.
          </p>
          <p className="mt-6"><Link to="/contact" className="btn-secondary">Contact the school</Link></p>
        </section>
      </InnerLayout>
    </>
  )
}
