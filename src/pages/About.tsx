import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import InnerLayout from '../components/InnerLayout'
import { faculty, goals, leadership, university } from '../data/site'
import { useSeo } from '../lib/useSeo'

const sections = [
  { id: 'school', label: 'About UStudy' },
  { id: 'goals', label: 'Our goals' },
  { id: 'online', label: 'How online learning works' },
  { id: 'career', label: 'Your hotel career' },
  { id: 'vision', label: 'Vision and mission' },
  { id: 'dean', label: 'Dean’s message' },
  { id: 'leadership', label: 'University leadership' },
  { id: 'faculty', label: 'Faculty' },
  { id: 'approvals', label: 'Approvals & accreditation' },
]

export default function About() {
  useSeo('About', `${university.name} is an online school for hotel management. Study from anywhere, earn while you study and prepare for a career in hotels.`)

  return (
    <>
      <PageBanner title={`About ${university.name}`} image="students-laptop" alt="Students working together on a laptop" crumb="About">
        <p className="mt-2 text-white/85">An online school for hotel management</p>
      </PageBanner>

      <InnerLayout sections={sections}>
        <section id="school" className="scroll-mt-24">
          <h2 className="text-[1.8rem]">About {university.name}</h2>
          <p className="mt-4 text-[18px] leading-relaxed">
            {university.name} is an online school for people who want to work in hotels and hospitality. You study from wherever you
            live, without moving to another city or putting your working life on hold.
          </p>
          <p>
            Our hotel management programme covers the departments every hotel depends on: food production, food and beverage
            service, front office and housekeeping. It also builds the English, confidence and organisation that employers look for.
          </p>
          <p>
            It suits school leavers starting out, people already working in hospitality who want to move up, and anyone who needs
            study to fit around a job or family.
          </p>
        </section>

        <section id="goals" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Our goals</h2>
          <p className="mt-4">Hospitality is a field where you can start working early and learn as you go. Our goals are built around that.</p>
          <dl className="mt-6 space-y-6">
            {goals.map((g) => (
              <div key={g.title} className="border-l-[3px] border-gold pl-5">
                <dt className="font-serif text-[1.3rem] text-navy">{g.title}</dt>
                <dd className="mt-1.5 text-muted">{g.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[14px] text-muted">What you earn, and when, depends on the work you find and the hours you choose. We help you prepare, but we can’t promise a job or an income.</p>
        </section>

        <section id="online" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">How online learning works</h2>
          <p className="mt-4">
            The programme is split into two semesters and 12 topics, so you always know what you are working on and what comes next.
            Studying online means:
          </p>
          <ul className="bullets">
            <li><strong>No relocation.</strong> You don’t need to move, commute or pay for a hostel.</li>
            <li><strong>Room for work.</strong> It is easier to keep a job, or take one, alongside your studies.</li>
            <li><strong>Learning you can use.</strong> If you already work in hospitality, you can try out new skills on your next shift.</li>
            <li><strong>Access from anywhere.</strong> All you need is a computer, tablet or phone and a reliable internet connection.</li>
          </ul>
        </section>

        <section id="career" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Your hotel career</h2>
          <p className="mt-4">
            Hotels, resorts, restaurants, cruise lines and event companies all need people who understand how a hotel runs and how
            to look after guests. Because you study every main department, you can find out what suits you before you specialise.
          </p>
          <p>
            Studying online gives you a head start. By the time you finish, you could have both a qualification and real work
            experience to show an employer.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/hotel-management" className="btn-primary">See the programme</Link>
            <Link to="/register" className="btn-secondary">Register as a student</Link>
          </div>
        </section>

        <section id="vision" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Vision and mission</h2>
          <h3 className="mt-5 font-sans text-[17px] font-bold">Vision</h3>
          <p className="mt-1">
            To be known as the place the hospitality industry comes to for well-trained, dependable graduates, and as a school
            that contributes to how the industry trains its people.
          </p>
          <h3 className="mt-5 font-sans text-[17px] font-bold">Mission</h3>
          <ul className="bullets">
            <li>Teach hospitality as it is practised in working kitchens, restaurants and hotels.</li>
            <li>Keep the curriculum current by involving working hoteliers in designing and reviewing it.</li>
            <li>Expect professional standards of grooming, punctuality and conduct from the first day.</li>
            <li>Make hotel management education open to people who cannot move or stop working to study.</li>
            <li>Support every student towards a first job, a better job or further study.</li>
          </ul>
        </section>

        <section id="dean" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Dean’s message</h2>
          <div className="mt-5 border-l-[3px] border-gold bg-ivory p-6">
            <p>
              Parents often ask me what kind of student does well here. My answer is usually the same: someone who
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
