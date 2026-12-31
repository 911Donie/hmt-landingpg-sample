import { Link } from 'react-router-dom'
import Logo from './Logo'
import SocialIcons from './SocialIcons'
import { university } from '../data/site'

const cols = [
  {
    title: 'The school',
    links: [
      ['About the school', '/about'],
      ['Our goals', '/about#goals'],
      ['Vision and mission', '/about#vision'],
      ['Dean’s message', '/about#dean'],
      ['Faculty', '/about#faculty'],
      ['Approvals', '/about#approvals'],
    ],
  },
  {
    title: 'Academics',
    links: [
      ['Bachelor of Hotel Management', '/hotel-management'],
      ['Curriculum', '/hotel-management#curriculum'],
      ['Programme outcomes', '/hotel-management#outcomes'],
      ['Learning online', '/hotel-management#learning'],
      ['Industrial training', '/placements#training'],
    ],
  },
  {
    title: 'Admissions',
    links: [
      ['Eligibility', '/admissions#eligibility'],
      ['How to apply', '/admissions#apply'],
      ['Important dates', '/admissions#dates'],
      ['FAQs', '/admissions#faq'],
      ['Enquiry form', '/admissions#enquiry'],
    ],
  },
]

export default function Footer() {
  return (
    <footer className="mt-auto border-t-4 border-gold bg-ivory text-[15px]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo compact />
          <address className="mt-6 not-italic leading-relaxed text-muted">
            {university.address.map((l) => <span key={l} className="block">{l}</span>)}
          </address>
          <p className="mt-4 text-muted">
            Office: <a className="text-link" href={`tel:${university.phone.replace(/\s/g, '')}`}>{university.phone}</a><br />
            Email: <a className="text-link" href={`mailto:${university.email}`}>{university.email}</a>
          </p>
          <SocialIcons className="mt-6 text-navy" />
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="font-sans text-[15px] font-bold text-navy">{c.title}</h2>
            <ul className="mt-3 space-y-2">
              {c.links.map(([label, to]) => (
                <li key={label}><Link to={to} className="text-charcoal hover:text-navy hover:underline">{label}</Link></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="wrap flex flex-col gap-2 py-5 text-[14px] text-muted md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {university.name}. All rights reserved.</p>
          <p>This is a sample site: names, dates and figures are placeholders until confirmed by the university.</p>
        </div>
      </div>
    </footer>
  )
}
