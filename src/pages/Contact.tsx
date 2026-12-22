import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import PageBanner from '../components/PageBanner'
import EnquiryForm from '../components/EnquiryForm'
import SocialIcons from '../components/SocialIcons'
import { university } from '../data/site'
import { useSeo } from '../lib/useSeo'
import Reveal from '../components/Reveal'

const offices = [
  { name: 'Admissions office', phone: university.admissionsPhone, email: university.admissionsEmail, note: 'Applications, eligibility, fees, campus visits' },
  { name: 'School office', phone: university.phone, email: university.email, note: 'Current students, certificates, restaurant bookings' },
  { name: 'Placement cell', phone: university.phone, email: university.placementsEmail, note: 'Recruiters, industrial training, alumni' },
]

export default function Contact() {
  useSeo('Contact', `Contact the ${university.shortSchool}, ${university.name}: address, phone numbers, email and enquiry form.`)

  return (
    <>
      <PageBanner title="Contact us" image="hotel-exterior" alt="A hotel building and pool at dusk" crumb="Contact" />

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-16">
        <Reveal>
          <h2 className="text-[1.8rem]">Address</h2>
          <address className="mt-3 not-italic leading-relaxed">
            <strong className="text-navy">{university.name}</strong><br />
            {university.address.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <p className="mt-3 text-[15px] text-muted">Office hours: {university.hours}</p>

          <div id="map" className="relative mt-6 flex aspect-[16/10] items-center justify-center border border-line bg-sand text-center text-muted">
            <div>
              <MapPin className="mx-auto h-7 w-7 text-gold-deep" aria-hidden />
              <p className="mt-2 text-[15px]">Campus map will be embedded here.</p>
            </div>
          </div>

          <h2 className="mt-10 text-[1.8rem]">Offices</h2>
          <table className="data-table mt-4">
            <tbody>
              {offices.map((o) => (
                <tr key={o.name}>
                  <td className="w-[45%]">
                    <span className="block font-semibold text-navy">{o.name}</span>
                    <span className="block text-[14px] text-muted">{o.note}</span>
                  </td>
                  <td className="text-[15px]">
                    <a className="text-link" href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a><br />
                    <a className="text-link [overflow-wrap:anywhere]" href={`mailto:${o.email}`}>{o.email}</a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h2 className="mt-10 font-sans text-[17px] font-bold">Follow the school</h2>
          <SocialIcons className="mt-3 text-navy" />
        </Reveal>

        <Reveal delay={0.12}>
          <h2 className="text-[1.8rem]">Send us a message</h2>
          <p className="mt-3 text-muted">For admission questions, the <Link className="text-link" to="/admissions#enquiry">admission enquiry form</Link> is quicker.</p>
          <div className="mt-6 border border-line p-5 sm:p-7">
            <EnquiryForm variant="contact" />
          </div>
        </Reveal>
      </div>
    </>
  )
}
