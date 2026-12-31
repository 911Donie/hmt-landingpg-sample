import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CircleAlert } from 'lucide-react'
import { useAuth } from '../lib/auth'
import type { ApplicationDetails } from '../lib/auth'
import { useSeo } from '../lib/useSeo'
import { importantDates, programmesOfInterest, qualifications, university } from '../data/site'

type Field = keyof ApplicationDetails
type Errors = Partial<Record<Field, string>>

const labels: Record<Field, string> = {
  programme: 'Programme',
  qualification: 'Educational qualification',
  phone: 'Phone number',
  dob: 'Date of birth',
  city: 'City and state',
}
const order = Object.keys(labels) as Field[]
const programmes = programmesOfInterest.filter((p) => p !== 'Not sure yet')
const nextSteps = importantDates.filter((d) => !/^(Applications open|Online open day|Last date)/.test(d.event))

const formatDate = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

function validate(v: ApplicationDetails) {
  const e: Errors = {}
  if (!v.programme) e.programme = 'Please choose a programme.'
  if (!v.qualification) e.qualification = 'Please select your qualification.'
  const digits = v.phone.replace(/\D/g, '').length
  if (!/^[+\d\s()-]+$/.test(v.phone) || digits < 7 || digits > 15) e.phone = 'Please enter a valid phone number (7–15 digits).'
  if (!v.dob || new Date(v.dob) >= new Date() || new Date(v.dob).getFullYear() < 1900) e.dob = 'Please enter your date of birth.'
  if (v.city.trim().length < 2) e.city = 'Please enter your city and state.'
  return e
}

function ApplicationForm({ initial, onDone, onCancel }: { initial?: ApplicationDetails; onDone: () => void; onCancel?: () => void }) {
  const { saveApplication } = useAuth()
  const [values, setValues] = useState<ApplicationDetails>(initial ?? { programme: '', qualification: '', phone: '', dob: '', city: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState('')

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    setFormError('')
    const first = order.find((f) => errs[f])
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    const result = saveApplication(values)
    if (result.ok) onDone()
    else setFormError(result.error)
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Admission application" className="mt-6 border border-line p-5 sm:p-7">
      {formError && <p role="alert" className="mb-5 border-l-2 border-[#b3412e] py-1 pl-4 text-[15px] text-[#b3412e]">{formError}</p>}
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {order.map((f) => {
          const common = {
            id: `application-${f}`,
            name: f,
            required: true,
            className: 'field',
            value: values[f],
            onChange: (e: { target: { value: string } }) => {
              setValues({ ...values, [f]: e.target.value })
              setErrors({ ...errors, [f]: undefined })
            },
            'aria-invalid': !!errors[f],
            'aria-describedby': errors[f] ? `application-${f}-err` : undefined,
          }
          const options = f === 'programme' ? programmes : f === 'qualification' ? qualifications : null
          return (
            <div key={f} className={f === 'programme' ? 'sm:col-span-2' : ''}>
              <label htmlFor={common.id} className="field-label">{labels[f]}</label>
              {options ? (
                <select {...common}>
                  <option value="" disabled>Please select</option>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input {...common} type={f === 'dob' ? 'date' : f === 'phone' ? 'tel' : 'text'} autoComplete={f === 'dob' ? 'bday' : f === 'phone' ? 'tel' : 'address-level2'} />
              )}
              {errors[f] && <p id={`application-${f}-err`} className="mt-2 flex items-center gap-1.5 text-[14px] text-[#b3412e]"><CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />{errors[f]}</p>}
            </div>
          )
        })}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" className="btn-primary">{initial ? 'Save changes' : 'Save application'}</button>
        {onCancel && <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>}
      </div>
    </form>
  )
}

function Details({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <table className="data-table mt-8">
      <caption className="mb-2 text-left font-serif text-[1.4rem] text-navy">{title}</caption>
      <tbody>
        {rows.map(([k, v]) => (
          <tr key={k}>
            <th scope="row" className="w-[38%] bg-ivory font-semibold text-navy">{k}</th>
            <td className="[overflow-wrap:anywhere]">{v}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function MyApplication() {
  useSeo('My application', `Your admission application to ${university.name}.`)
  const { user, logout } = useAuth()
  const [editing, setEditing] = useState(false)
  if (!user) return <Navigate to="/login" replace />
  const app = user.application

  return (
    <div className="wrap max-w-[900px] py-12 sm:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-[2.2rem]">My application</h1>
          <p className="mt-2 text-muted [overflow-wrap:anywhere]">Welcome, {user.name}</p>
        </div>
        <button type="button" onClick={logout} className="btn-secondary">Log out</button>
      </div>
      <p className="note mt-6">Preview: these details are saved only in this browser. They have not been sent to the admissions office.</p>

      {!app || editing ? (
        <>
          <h2 className="mt-10 text-[1.6rem]">{app ? 'Edit your application' : 'You haven’t applied yet'}</h2>
          {!app && <p className="mt-2 text-muted">Fill in the details below to start your application for {university.admissionsYear}. Last date to apply: {university.applicationsClose}.</p>}
          <ApplicationForm initial={app} onDone={() => setEditing(false)} onCancel={app ? () => setEditing(false) : undefined} />
        </>
      ) : (
        <>
          <Details title="Admission details" rows={[
            ['Application number', app.reference],
            ['Status', 'Saved, not yet sent'],
            ['Programme', app.programme],
            ['Admission year', university.admissionsYear],
            ['Saved on', formatDate(app.savedOn)],
          ]} />
          <Details title="Your details" rows={[
            ['Full name', user.name],
            ['Email', user.email],
            ['Phone number', app.phone],
            ['Date of birth', formatDate(app.dob)],
            ['City and state', app.city],
            ['Educational qualification', app.qualification],
          ]} />
          <button type="button" onClick={() => setEditing(true)} className="btn-secondary mt-5">Edit details</button>
          <Details title="What happens next" rows={nextSteps.map((d) => [d.event, d.date])} />
          <p className="mt-5 text-[15px] text-muted">
            See the <Link to="/admissions#documents" className="text-link">documents you will need</Link>, or <Link to="/contact" className="text-link">contact the admissions office</Link>.
          </p>
        </>
      )}
    </div>
  )
}
