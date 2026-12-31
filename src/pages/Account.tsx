import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { CircleAlert, LoaderCircle } from 'lucide-react'
import { useAuth } from '../lib/auth'
import { useSeo } from '../lib/useSeo'
import { university } from '../data/site'

type Field = 'name' | 'email' | 'password' | 'confirm'
type Values = Record<Field, string>

const fields: Record<Field, { label: string; type: string }> = {
  name: { label: 'Full name', type: 'text' },
  email: { label: 'Email', type: 'email' },
  password: { label: 'Password', type: 'password' },
  confirm: { label: 'Confirm password', type: 'password' },
}

function validate(v: Values, isRegister: boolean) {
  const e: Partial<Values> = {}
  if (isRegister && v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address, e.g. name@example.com.'
  if (!v.password) e.password = 'Please enter your password.'
  else if (isRegister && v.password.length < 8) e.password = 'Please use at least 8 characters.'
  if (isRegister && v.confirm !== v.password) e.confirm = 'The passwords do not match.'
  return e
}

export default function Account({ mode }: { mode: 'login' | 'register' }) {
  const isRegister = mode === 'register'
  const title = isRegister ? 'Student registration' : 'Log in'
  useSeo(title, `${title} at ${university.name}.`)
  const { user, register, login } = useAuth()
  const [values, setValues] = useState<Values>({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState<Partial<Values>>({})
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const shown: Field[] = isRegister ? ['name', 'email', 'password', 'confirm'] : ['email', 'password']

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const errs = validate(values, isRegister)
    setErrors(errs)
    setFormError('')
    const first = shown.find((f) => errs[f])
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setBusy(true)
    const result = isRegister ? await register(values.name, values.email, values.password) : await login(values.email, values.password)
    setBusy(false)
    if (!result.ok) setFormError(result.error)
  }

  if (user) return <Navigate to="/my-application" replace />

  return (
    <div className="wrap max-w-[620px] py-14 sm:py-20">
      <h1 className="text-[2.2rem]">{title}</h1>
      <p className="mt-3 text-muted">
        {isRegister ? 'Already registered? ' : 'New student? '}
        <Link to={isRegister ? '/login' : '/register'} className="text-link">{isRegister ? 'Log in' : 'Create an account'}</Link>
      </p>
      <form onSubmit={onSubmit} noValidate aria-label={title} className="mt-7 space-y-5 border border-line p-5 sm:p-7">
        {formError && <p role="alert" className="border-l-2 border-[#b3412e] py-1 pl-4 text-[15px] text-[#b3412e]">{formError}</p>}
        {shown.map((f) => (
          <div key={f}>
            <label htmlFor={`account-${f}`} className="field-label">{fields[f].label}</label>
            <input
              id={`account-${f}`}
              name={f}
              type={fields[f].type}
              autoComplete={f === 'name' ? 'name' : f === 'email' ? 'email' : isRegister ? 'new-password' : 'current-password'}
              required
              className="field"
              value={values[f]}
              onChange={(e) => {
                setValues({ ...values, [f]: e.target.value })
                setErrors({ ...errors, [f]: undefined })
              }}
              aria-invalid={!!errors[f]}
              aria-describedby={errors[f] ? `account-${f}-err` : isRegister && f === 'password' ? 'account-password-hint' : undefined}
            />
            {errors[f] ? (
              <p id={`account-${f}-err`} className="mt-2 flex items-center gap-1.5 text-[14px] text-[#b3412e]"><CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />{errors[f]}</p>
            ) : isRegister && f === 'password' ? (
              <p id="account-password-hint" className="mt-1.5 text-[14px] text-muted">At least 8 characters.</p>
            ) : null}
          </div>
        ))}
        <button type="submit" disabled={busy} className="btn-primary w-full justify-center disabled:cursor-wait disabled:opacity-80">
          {busy && <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden />}
          {isRegister ? 'Register' : 'Log in'}
        </button>
      </form>
      <p className="note mt-5">Preview: accounts are saved only in this browser and are not sent to the school. Please don’t use a password you use elsewhere.</p>
    </div>
  )
}
