import { Link } from 'react-router-dom'
import { Check } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import InnerLayout from '../components/InnerLayout'
import Accordion from '../components/Accordion'
import { curriculum, programme, programmeOutcomes, university } from '../data/site'
import { useSeo } from '../lib/useSeo'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'structure', label: 'Programme structure' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'learning', label: 'Learning online' },
  { id: 'outcomes', label: 'Programme outcomes' },
  { id: 'careers', label: 'Careers' },
  { id: 'fees', label: 'Fees & how to apply' },
]

const topicCount = curriculum.reduce((n, sem) => n + sem.topics.length, 0)
const allTopics = [...new Set(curriculum.flatMap((sem) => sem.topics.map((t) => t.title)))]
const inEverySemester = (title: string) => curriculum.every((sem) => sem.topics.some((t) => t.title === title))
/** Built from the curriculum list, so this table and the Curriculum section always agree. */
const structure = [
  { title: 'Hotel departments', topics: allTopics.filter(inEverySemester) },
  { title: 'Supporting subjects', topics: allTopics.filter((t) => !inEverySemester(t)) },
]

export default function Programme() {
  useSeo('Bachelor of Hotel Management (BHM)', `${programme.name} online at ${university.name}: two semesters covering food production, food and beverage service, front office, housekeeping and supporting subjects. Curriculum, eligibility and careers.`)

  return (
    <>
      <PageBanner title="Bachelor of Hotel Management (BHM)" image="hero-chef" alt="A chef working over a flaming pan in a professional kitchen" crumb="Bachelor of Hotel Management" parent={{ label: 'Academics', to: '/hotel-management' }}>
        <p className="mt-2 text-white/85">Online: {curriculum.length} semesters, {topicCount} topics</p>
      </PageBanner>

      <InnerLayout sections={sections}>
        <section id="overview" className="scroll-mt-24">
          <h2 className="text-[1.8rem]">Overview</h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            The BHM prepares students to work in, and eventually manage, hotels and other hospitality businesses. It covers the four
            operating departments of a hotel (kitchen, food and beverage service, front office and housekeeping) and the
            subjects that support them.
          </p>
          <p>
            The programme runs over two semesters. Semester 1 introduces the four departments. Semester 2 returns to each of them
            and adds Communicative English, Personality Development, Building Management, and Stores &amp; Stock Management.
          </p>

          <table className="data-table mt-8">
            <caption className="mb-2 text-left text-[15px] font-semibold text-navy">Programme at a glance</caption>
            <tbody>
              {[
                ['Award', `${programme.name} (${programme.abbr})`],
                ['Duration', programme.duration],
                ['Topics', `${topicCount} (${curriculum.map((sem) => `${sem.topics.length} in ${sem.semester}`).join(', ')})`],
                ['Intake', programme.intake],
                ['Mode', 'Online'],
                ['Medium of instruction', 'English'],
                ['Eligibility', programme.eligibility],
              ].map(([k, v]) => (
                <tr key={k}>
                  <th scope="row" className="w-[34%] bg-ivory font-semibold text-navy">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="structure" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Programme structure</h2>
          <p className="mt-4">
            The programme has {curriculum.length} semesters and {topicCount} topics. The four hotel departments are taught in both
            semesters, and Semester 2 adds four supporting subjects.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  {curriculum.map((sem) => <th key={sem.semester} scope="col" className="w-[24%] text-center">{sem.semester}</th>)}
                </tr>
              </thead>
              {structure.map((group) => (
                <tbody key={group.title}>
                  <tr><th scope="rowgroup" colSpan={curriculum.length + 1} className="bg-ivory/60 text-[14px] font-semibold text-gold-deep">{group.title}</th></tr>
                  {group.topics.map((title) => (
                    <tr key={title}>
                      <th scope="row" className="font-normal">{title}</th>
                      {curriculum.map((sem) => (
                        <td key={sem.semester} className="text-center">
                          {sem.topics.some((t) => t.title === title)
                            ? <><Check className="inline h-5 w-5 text-gold-deep" aria-hidden /><span className="sr-only">Yes</span></>
                            : <><span className="text-muted" aria-hidden>–</span><span className="sr-only">No</span></>}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
              <tfoot>
                <tr>
                  <th scope="row" className="font-semibold text-navy">Total topics</th>
                  {curriculum.map((sem) => <td key={sem.semester} className="text-center font-semibold text-navy">{sem.topics.length}</td>)}
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section id="curriculum" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Curriculum</h2>
          <p className="mt-4">
            Topics for each semester are listed below. Click a semester to see its topics. The full syllabus, with unit-wise
            content and reading lists, is given to students at the start of each semester and can be requested from the{' '}
            <Link to="/contact">school office</Link>.
          </p>
          <Accordion
            defaultOpen={0}
            items={curriculum.map((sem) => ({
              title: sem.semester,
              meta: `${sem.topics.length} topics`,
              content: (
                <ul className="grid gap-5 pt-2 sm:grid-cols-2">
                  {sem.topics.map((t) => (
                    <li key={t.title} className="group border border-line bg-white">
                      <div className="img-zoom bg-sand">
                        <img src={`/images/curriculum/${t.image}.jpg`} alt="" width={1120} height={630} loading="lazy" decoding="async" className="aspect-video h-auto w-full object-cover" />
                      </div>
                      <p className="px-4 py-3 font-semibold text-navy">{t.title}</p>
                    </li>
                  ))}
                </ul>
              ),
            }))}
          />
        </section>

        <section id="learning" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Learning online</h2>
          <figure className="mt-5">
            <div className="img-zoom"><img src="/images/students-laptop.jpg" alt="Students working together on a laptop" loading="lazy" className="aspect-[16/9] w-full object-cover" /></div>
          </figure>
          <p className="mt-6">
            You study the programme online, from wherever you live. That leaves room to work in a hotel, restaurant or café at the
            same time, so you can earn while you study and practise what you learn.
          </p>
          <p>
            Hospitality is a practical subject. Work experience and <Link to="/placements#training">industrial training</Link> are
            where the skills from your topics become second nature.
          </p>
        </section>

        <section id="outcomes" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Programme outcomes</h2>
          <p className="mt-4">On completing the BHM, a graduate should be able to:</p>
          <ol className="mt-4 space-y-3">
            {programmeOutcomes.map((o, i) => (
              <li key={o} className="grid grid-cols-[52px_1fr] gap-2">
                <span className="font-semibold text-navy">PO{i + 1}</span>
                <span>{o}</span>
              </li>
            ))}
          </ol>
        </section>

        <section id="careers" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Careers</h2>
          <p className="mt-4">
            Graduates usually join hotels as management trainees or as associates in a department, and move up to supervisory and
            department-head roles over the following years. Typical career paths include:
          </p>
          <ul className="bullets">
            <li>Hotel operations manager, and later general manager</li>
            <li>Food &amp; beverage manager</li>
            <li>Executive chef (via commis, chef de partie and sous chef)</li>
            <li>Front office manager</li>
            <li>Event and banqueting manager</li>
            <li>Resort manager</li>
            <li>Guest services and galley roles on cruise lines</li>
            <li>Running your own café, restaurant, homestay or catering business</li>
          </ul>
          <p className="mt-4">See <Link to="/placements">Placements</Link> for how the placement cell works.</p>
        </section>

        <section id="fees" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Fees and how to apply</h2>
          <p className="mt-4">
            The fee structure for {university.admissionsYear} is published with the admission notification.
          </p>
          <p className="note mt-5">Applications for {university.admissionsYear} close on {university.applicationsClose}.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/admissions" className="btn-primary">Admissions information</Link>
            <Link to="/admissions#enquiry" className="btn-secondary">Ask a question</Link>
          </div>
        </section>
      </InnerLayout>
    </>
  )
}
