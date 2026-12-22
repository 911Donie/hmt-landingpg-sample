import { Link } from 'react-router-dom'
import { useSeo } from '../lib/useSeo'

export default function NotFound() {
  useSeo('Page not found', 'The page you are looking for could not be found.')
  return (
    <div className="wrap py-24">
      <h1 className="text-[2.2rem]">Page not found</h1>
      <p className="mt-4 max-w-xl text-muted">The page may have moved, or the link may be out of date. Try one of these instead:</p>
      <ul className="mt-5 space-y-1.5">
        <li><Link className="text-link" to="/">Home page</Link></li>
        <li><Link className="text-link" to="/hotel-management">Bachelor of Hotel Management</Link></li>
        <li><Link className="text-link" to="/admissions">Admissions</Link></li>
        <li><Link className="text-link" to="/contact">Contact us</Link></li>
      </ul>
    </div>
  )
}
