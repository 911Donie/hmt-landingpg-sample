import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import InnerLayout from '../components/InnerLayout'
import Accordion from '../components/Accordion'
import { curriculum, programme, programmeOutcomes, specialisations, university } from '../data/site'
import { useSeo } from '../lib/useSeo'

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'structure', label: 'Programme structure' },
  { id: 'specialisations', label: 'Specialisations' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'training', label: 'Practical training' },
  { id: 'outcomes', label: 'Programme outcomes' },
  { id: 'careers', label: 'Careers' },
  { id: 'fees', label: 'Fees & how to apply' },
]

const typeLabel: Record<string, string> = { Theory: 'T', Practical: 'P', Project: 'Pr', Training: 'IT' }

export default function Programme() {
  useSeo('Bachelor of Hotel Management (BHM)', `${programme.name} at ${university.name}: four years, eight semesters, 22 weeks of industrial training. Curriculum, specialisations, eligibility and careers.`)

  return (
    <>
      <PageBanner title="Bachelor of Hotel Management (BHM)" image="hero-chef" alt="A chef working over a flaming pan in a professional kitchen" crumb="Bachelor of Hotel Management" parent={{ label: 'Academics', to: '/hotel-management' }}>
        <p className="mt-2 text-white/85">Four-year undergraduate degree (Honours)</p>
      </PageBanner>

      <InnerLayout sections={sections}>
        <section id="overview" className="scroll-mt-24">
          <h2 className="text-[1.8rem]">Overview</h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            The BHM prepares students to work in, and eventually manage, hotels and other hospitality businesses. It covers the four
            operating departments of a hotel (kitchen, food and beverage service, front office and housekeeping) and the
            management subjects that sit on top of them: accounts, marketing, HR, law and revenue.
          </p>
          <p>
            Roughly half of the first two years is practical work in the school’s kitchens, restaurant and labs. Semester V is spent
            entirely on industrial training in a hotel. The last three semesters add management subjects, an elective in the
            student’s chosen specialisation and a dissertation.
          </p>

          <table className="data-table mt-8">
            <caption className="mb-2 text-left text-[15px] font-semibold text-navy">Programme at a glance</caption>
            <tbody>
              {[
                ['Award', `${programme.name} (${programme.abbr}), Honours`],
                ['Duration', programme.duration],
                ['Total credits', programme.credits],
                ['Intake', programme.intake],
                ['Mode', 'Full-time, on campus'],
                ['Industrial training', programme.industrialTraining],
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
          <div className="mt-5 overflow-x-auto">
            <table className="data-table min-w-[560px]">
              <thead>
                <tr><th scope="col">Year</th><th scope="col">Semesters</th><th scope="col">What it covers</th></tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>I, II</td><td>Kitchen, service, front office and housekeeping basics. Food safety, computers, English and French.</td></tr>
                <tr><td>2</td><td>III, IV</td><td>Quantity cooking, bar, banquets, PMS software, accounting and marketing. Pre-training workshop at the end of Semester IV.</td></tr>
                <tr><td>3</td><td>V, VI</td><td>22 weeks of industrial training (Semester V), then HR, law, F&amp;B and accommodation management, and the first elective.</td></tr>
                <tr><td>4</td><td>VII, VIII</td><td>Revenue, events, finance, strategy, entrepreneurship, the training hotel capstone and the dissertation.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="specialisations" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Specialisations</h2>
          <p className="mt-4">
            At the end of the third year, students choose one area to specialise in. The choice decides the two practical electives
            in Semesters VI and VII and usually the dissertation topic. Most students choose after their industrial training, once
            they have seen the departments from the inside.
          </p>
          <ul className="mt-6 space-y-5">
            {specialisations.map((s) => (
              <li key={s.title} className="group grid gap-4 border-b border-line pb-5 sm:grid-cols-[160px_1fr]">
                <div className="img-zoom"><img src={`/images/${s.image}.jpg`} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover sm:w-40" /></div>
                <div>
                  <h3 className="text-[1.25rem]">{s.title}</h3>
                  <p className="mt-1.5 text-[16px] text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="curriculum" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Curriculum</h2>
          <p className="mt-4">
            Subjects for each semester are listed below. Click a semester to see its subjects. The full syllabus, with unit-wise
            content and reading lists, is given to students at the start of each semester and can be requested from the{' '}
            <Link to="/contact">school office</Link>.
          </p>
          <p className="mt-3 text-[14px] text-muted">T = theory, P = practical, Pr = project, IT = industrial training. Course codes and credits are indicative.</p>
          <Accordion
            defaultOpen={0}
            items={curriculum.map((sem) => ({
              title: (
                <span className="flex items-center gap-4">
                  <span className="img-zoom block h-12 w-16 shrink-0 overflow-hidden rounded-sm bg-sand sm:h-14 sm:w-20">
                    <img src={sem.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  </span>
                  <span>{sem.semester}: {sem.theme}</span>
                </span>
              ),
              meta: `${sem.subjects.reduce((n, s) => n + s.credits, 0)} credits`,
              content: (
                <div className="overflow-x-auto">
                  <table className="data-table min-w-[480px]">
                    <thead>
                      <tr><th scope="col" className="w-24">Code</th><th scope="col">Subject</th><th scope="col" className="w-16">Type</th><th scope="col" className="w-20 text-right">Credits</th></tr>
                    </thead>
                    <tbody>
                      {sem.subjects.map((s) => (
                        <tr key={s.code}>
                          <td className="text-muted">{s.code}</td>
                          <td>{s.title}</td>
                          <td title={s.type}>{typeLabel[s.type]}</td>
                          <td className="text-right">{s.credits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ),
            }))}
          />
        </section>

        <section id="training" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Practical training</h2>
          <figure className="mt-5">
            <div className="img-zoom"><img src="/images/cooking-class.jpg" alt="Students at individual stations in the basic training kitchen" loading="lazy" className="aspect-[16/9] w-full object-cover" /></div>
            <figcaption className="mt-2 text-[14px] text-muted">A first-year practical in the basic training kitchen.</figcaption>
          </figure>
          <p className="mt-6">Practical classes are timetabled in three-hour blocks. A typical first-year week includes:</p>
          <ul className="bullets">
            <li>two kitchen practicals (one cooking, one larder or bakery),</li>
            <li>one restaurant service practical, with table laying, order taking and clearing,</li>
            <li>one housekeeping practical in the training rooms,</li>
            <li>one front office session on the reception counter and the PMS software.</li>
          </ul>
          <p className="mt-4">
            From the second year, students also work the Thursday lunch service and take turns staffing the student café. Uniform
            and grooming are checked at the start of every practical, as they would be on a hotel shift.
          </p>
          <p>
            In Semester V, students go out on <Link to="/placements#training">industrial training</Link> for 22 weeks and keep a
            logbook signed by each department head.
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
            The fee structure for {university.admissionsYear} is published with the admission notification. In addition to tuition,
            students buy their own uniforms and a basic knife kit in the first week.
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
