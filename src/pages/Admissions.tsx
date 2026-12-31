import { Link } from 'react-router-dom'
import PageBanner from '../components/PageBanner'
import InnerLayout from '../components/InnerLayout'
import Accordion from '../components/Accordion'
import EnquiryForm from '../components/EnquiryForm'
import { documentsRequired, faqs, importantDates, programme, university } from '../data/site'
import { useSeo } from '../lib/useSeo'

const sections = [
  { id: 'eligibility', label: 'Eligibility' },
  { id: 'selection', label: 'Selection process' },
  { id: 'apply', label: 'How to apply' },
  { id: 'documents', label: 'Documents required' },
  { id: 'dates', label: 'Important dates' },
  { id: 'faq', label: 'FAQs' },
  { id: 'enquiry', label: 'Enquiry form' },
]

export default function Admissions() {
  useSeo('Admissions 2027–28', `How to apply for the ${programme.name} at ${university.name}: eligibility, selection, documents, dates and FAQs.`)

  return (
    <>
      <PageBanner title={`Admissions ${university.admissionsYear}`} image="lobby-lounge" alt="A hotel lobby lounge with armchairs" crumb="Admissions">
        <p className="mt-2 text-white/85">Bachelor of Hotel Management. Last date to apply: {university.applicationsClose}</p>
      </PageBanner>

      <InnerLayout sections={sections}>
        <p className="note">
          The admission notification for {university.admissionsYear} was published on 18 December 2026. Please read this page fully
          before applying.
        </p>

        <section id="eligibility" className="mt-10 scroll-mt-24">
          <h2 className="text-[1.8rem]">Eligibility</h2>
          <p className="mt-4">{programme.eligibility}</p>
          <ul className="bullets">
            <li>Students from any stream (science, commerce, arts or vocational) may apply.</li>
            <li>{programme.ageLimit}.</li>
            <li>You can apply from anywhere: the programme is taught online. Hotel jobs and training often mean long periods on your feet.</li>
          </ul>
        </section>

        <section id="selection" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Selection process</h2>
          <p className="mt-4">
            Selection is based on Class 12 marks, a 60-minute aptitude test and a short interview, held on the same day. The test
            covers English, general awareness and reasoning; there is nothing to study for in advance. The interview is mainly to
            find out why you want to work in hospitality.
          </p>
        </section>

        <section id="apply" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">How to apply</h2>
          <ol className="numbers">
            <li>Fill in the <a href="#enquiry">enquiry form</a> below or contact the admissions office to receive the application link.</li>
            <li>Complete the online application and upload scanned copies of your documents.</li>
            <li>Pay the application fee online. You will receive a receipt by email.</li>
            <li>Download your admit card for the aptitude test and interview.</li>
            <li>If selected, accept the offer and pay the first-term fee by the date given in your offer letter.</li>
            <li>Keep your original documents ready for verification during online induction week.</li>
          </ol>
        </section>

        <section id="documents" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Documents required</h2>
          <ul className="bullets">
            {documentsRequired.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <p className="mt-4 text-[15px] text-muted">Scanned copies are enough when applying. Originals are checked before classes begin.</p>
        </section>

        <section id="dates" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Important dates</h2>
          <table className="data-table mt-5">
            <thead><tr><th scope="col">Event</th><th scope="col">Date</th></tr></thead>
            <tbody>
              {importantDates.map((d) => (
                <tr key={d.event}><td>{d.event}</td><td className="whitespace-nowrap">{d.date}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-[14px] text-muted">Dates may change. Any changes will be posted on the home page under Notices.</p>
        </section>

        <section id="faq" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Frequently asked questions</h2>
          <Accordion items={faqs.map((f) => ({ title: f.q, content: <p className="text-[16px]">{f.a}</p> }))} />
          <p className="mt-4 text-[15px]">Didn’t find your question? <Link to="/contact">Contact the admissions office</Link>.</p>
        </section>

        <section id="enquiry" className="mt-14 scroll-mt-24">
          <h2 className="text-[1.8rem]">Admission enquiry</h2>
          <p className="mt-4">
            Use this form to ask a question or request the prospectus and application link. We reply within two working days.
          </p>
          <div className="mt-6 border border-line p-5 sm:p-7">
            <EnquiryForm variant="admission" />
          </div>
        </section>
      </InnerLayout>
    </>
  )
}
