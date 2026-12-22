import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import InnerLayout from '../components/InnerLayout'
import { faculty, leadership, university } from '../data/site'
import { useSeo } from '../lib/useSeo'

const sections = [
  { id: 'school', label: 'About the school' },
  { id: 'vision', label: 'Vision and mission' },
  { id: 'approach', label: 'How we teach' },
  { id: 'dean', label: 'Dean’s message' },
  { id: 'leadership', label: 'University leadership' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'infrastructure', label: 'Infrastructure' },
  { id: 'approvals', label: 'Approvals & accreditation' },
]

export default function About() {
  useSeo('About the School', `About the ${university.school} at ${university.name}: vision, mission, teaching approach, leadership, faculty and facilities.`)

  return (
    <>
      <PageBanner title="About the School" image="campus" alt={`The main academic building of ${university.name}`} crumb="About" />

      <InnerLayout sections={sections}>
        <section id="school" className="scroll-mt-24">
          <h2 className="text-[1.8rem]">About the school</h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            The {university.school} was set up in {university.established} as one of the professional schools of {university.name}.
            It occupies Block C on the main campus, a building designed around its kitchens rather than its classrooms.
          </p>
          <p>
            The school runs the Bachelor of Hotel Management along with a small number of diploma and postgraduate programmes. It has
            its own training restaurant, bar, front office lab and housekeeping rooms, and a placement cell that works only with
            hospitality employers.
          </p>
          <p>
            Alongside teaching, the school runs short courses for working professionals, hosts an annual food festival that is open
            to the public, and takes on consultancy work for local hotels and caterers.
          </p>
        </section>

        <figure className="mt-10">
          <div className="img-zoom"><img src="/images/library.jpg" alt="The reading room of the university library" loading="lazy" className="aspect-[16/7] w-full object-cover" /></div>
          <figcaption className="mt-2 text-[14px] text-muted">The university library. The hospitality and culinary collection is on the first floor.</figcaption>
        </figure>

        <section id="vision" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Vision and mission</h2>
          <h3 className="mt-5 font-sans text-[17px] font-bold">Vision</h3>
          <p className="mt-1">
            To be known as the place the hospitality industry comes to for well-trained, dependable graduates, and as a school
            that contributes to how the industry trains its people.
          </p>
          <h3 className="mt-5 font-sans text-[17px] font-bold">Mission</h3>
          <ul className="bullets">
            <li>Teach hospitality as it is practised, in working kitchens, restaurants and rooms.</li>
            <li>Keep the curriculum current by involving working hoteliers in designing and reviewing it.</li>
            <li>Expect professional standards of grooming, punctuality and conduct from the first day.</li>
            <li>Support every student into a first job, or into further study.</li>
          </ul>
        </section>

        <section id="approach" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">How we teach</h2>
          <p className="mt-4">
            The short answer is: by doing, then talking about what happened. Most practical classes end with a debrief where the
            instructor goes through what went right and what didn’t. Theory classes are kept small enough for discussion, and case
            studies are drawn from hotels our faculty and alumni have worked in.
          </p>
          <p>
            Every student also has a faculty mentor, who stays with them for the full four years. Mentors meet their students at
            least once a month, help them choose a specialisation and keep in touch with them during industrial training.
          </p>
        </section>

        <section id="dean" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Dean’s message</h2>
          <div className="mt-5 border-l-[3px] border-gold bg-ivory p-6">
            <p>
              When parents visit, they often ask me what kind of student does well here. My answer is usually the same: someone who
              doesn’t mind being on their feet, who likes people more than they expected to, and who can take being corrected.
            </p>
            <p>
              Hospitality is a demanding industry, and we don’t pretend otherwise. The hours are long and the standards are
              exacting. But it is also an industry where a good graduate can work anywhere in the world, and where hard work is
              noticed quickly. We try to prepare our students for both of those things.
            </p>
            <p className="mt-5 font-semibold text-navy">Prof. [Name]</p>
            <p className="text-[15px] text-muted">Dean, {university.school}</p>
          </div>
        </section>

        <section id="leadership" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">University leadership</h2>
          <table className="data-table mt-5">
            <tbody>
              {leadership.map((l) => (
                <tr key={l.role}>
                  <th scope="row" className="w-1/2 font-semibold text-navy">{l.role}</th>
                  <td>{l.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="faculty" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Faculty</h2>
          <p className="mt-4">
            The school has [number] full-time faculty, supported by visiting chefs and industry professionals who teach specialist
            modules. Practical faculty have a minimum of five years’ industry experience.
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="data-table min-w-[640px]">
              <thead>
                <tr><th scope="col">Name</th><th scope="col">Designation</th><th scope="col">Qualification</th><th scope="col">Teaches</th></tr>
              </thead>
              <tbody>
                {faculty.map((f, i) => (
                  <tr key={i}>
                    <td className="font-semibold text-navy">{f.name}</td>
                    <td>{f.designation}</td>
                    <td>{f.qualification}</td>
                    <td>{f.area}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-[14px] text-muted">Faculty names to be added. The list will include links to individual profiles and publications.</p>
        </section>

        <section id="infrastructure" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Infrastructure</h2>
          <p className="mt-4">Block C has three floors. In brief:</p>
          <ul className="bullets">
            <li><strong>Ground floor:</strong> training restaurant (48 covers), bar, front office lab and the school office.</li>
            <li><strong>First floor:</strong> basic, quantity and advanced kitchens, the bakery and pastry lab, stores.</li>
            <li><strong>Second floor:</strong> six housekeeping training rooms, linen room, classrooms and the computer lab.</li>
          </ul>
          <p className="mt-4">
            Students also use the university’s library, sports grounds, hostels and auditorium. The{' '}
            <Link to="/campus">campus page</Link> has photographs of each facility.
          </p>
        </section>

        <section id="approvals" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Approvals and accreditation</h2>
          <p className="mt-4">
            Details of the university’s statutory approvals, accreditation status and memberships will be listed here, with links to
            the relevant certificates.
          </p>
          <p className="note mt-4">To be completed by the university with verified information only.</p>
        </section>
      </InnerLayout>
    </>
  )
}
