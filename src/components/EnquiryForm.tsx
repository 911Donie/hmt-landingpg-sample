import { useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, CircleAlert, CircleCheck, LoaderCircle, Mail, RotateCcw } from 'lucide-react'
import { ENQUIRY_ENDPOINT, programmesOfInterest, qualifications, university } from '../data/site'

type Variant = 'admission' | 'contact'

type Values = {
  fullName: string
  email: string
  phone: string
  programme: string
  qualification: string
  subject: string
  message: string
  consent: boolean
}

type Errors = Partial<Record<keyof Values, string>>

const empty: Values = { fullName: '', email: '', phone: '', programme: '', qualification: '', subject: '', message: '', consent: false }

function validate(v: Values, variant: Variant): Errors {
  const e: Errors = {}
  if (v.fullName.trim().length < 2) e.fullName = 'Please enter your full name.'
  else if (!/^[\p{L} .'-]+$/u.test(v.fullName.trim())) e.fullName = 'Names may only contain letters, spaces, apostrophes and hyphens.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address, e.g. name@example.com.'
  const digits = v.phone.replace(/\D/g, '')
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.'
  else if (!/^[+\d\s()-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15) e.phone = 'Please enter a valid phone number (7–15 digits).'
  if (variant === 'admission') {
    if (!v.programme) e.programme = 'Please choose a programme of interest.'
    if (!v.qualification) e.qualification = 'Please select your current qualification.'
  } else if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (variant === 'contact' && v.message.trim().length < 10) e.message = 'Please write a message of at least 10 characters.'
  if (v.message.length > 1000) e.message = 'Please keep your message under 1,000 characters.'
  if (!v.consent) e.consent = 'Please agree to be contacted about your enquiry.'
  return e
}

const order: (keyof Values)[] = ['fullName', 'email', 'phone', 'programme', 'qualification', 'subject', 'message', 'consent']

export default function EnquiryForm({ variant = 'admission' }: { variant?: Variant }) {
  const [values, setValues] = useState<Values>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'loading' | 'sent' | 'prepared' | 'failed'>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const dark = false
  const idp = `${variant}-form`

  const set = <K extends keyof Values>(k: K, val: Values[K]) => {
    const next = { ...values, [k]: val }
    setValues(next)
    if (touched[k]) setErrors(validate(next, variant))
  }
  const blur = (k: keyof Values) => {
    setTouched((t) => ({ ...t, [k]: true }))
    setErrors(validate(values, variant))
  }

  const recipient = variant === 'admission' ? university.admissionsEmail : university.email
  const mailto = () => {
    const subject = variant === 'admission' ? `Admission enquiry: ${values.programme}` : values.subject
    const body = [
      `Name: ${values.fullName}`,
      `Email: ${values.email}`,
      `Phone: ${values.phone}`,
      variant === 'admission' ? `Programme of interest: ${values.programme}` : '',
      variant === 'admission' ? `Qualification: ${values.qualification}` : '',
      '',
      values.message,
    ]
      .filter((l, i) => l !== '' || i === 5)
      .join('\n')
    return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(values, variant)
    setErrors(errs)
    setTouched(Object.fromEntries(order.map((k) => [k, true])))
    const first = order.find((k) => errs[k])
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
      return
    }
    setStatus('loading')
    if (ENQUIRY_ENDPOINT) {
      try {
        const res = await fetch(ENQUIRY_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...values, variant }),
        })
        setStatus(res.ok ? 'sent' : 'failed')
      } catch {
        setStatus('failed')
      }
    } else {
      await new Promise((r) => setTimeout(r, 900))
      setStatus('prepared')
    }
  }

  const reset = () => {
    setValues(empty)
    setErrors({})
    setTouched({})
    setStatus('idle')
  }

  const errorCount = Object.keys(errors).length
  const showSummary = errorCount > 0 && Object.keys(touched).length >= order.length

  const fieldCls = `field ${dark ? '!border-white/25 !text-ivory placeholder:!text-ivory/35' : ''}`
  const labelCls = `field-label ${dark ? '!text-ivory/70' : ''}`
  const errCls = 'mt-2 flex items-center gap-1.5 text-[0.8rem] text-[#b3412e]'
  const errClsDark = 'mt-2 flex items-center gap-1.5 text-[0.8rem] text-[#f0a493]'

  const Err = ({ k }: { k: keyof Values }) =>
    touched[k] && errors[k] ? (
      <p id={`${idp}-${k}-err`} className={dark ? errClsDark : errCls}>
        <CircleAlert className="h-3.5 w-3.5 shrink-0" aria-hidden />
        {errors[k]}
      </p>
    ) : null

  const aria = (k: keyof Values) => ({
    'aria-invalid': !!(touched[k] && errors[k]),
    'aria-describedby': touched[k] && errors[k] ? `${idp}-${k}-err` : undefined,
  })

  if (status === 'sent' || status === 'prepared') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        role="status"
        aria-live="polite"
        className="border border-line bg-ivory p-6 md:p-8"
      >
        <CircleCheck className="h-8 w-8 text-[#2f6b45]" aria-hidden />
        {status === 'sent' ? (
          <>
            <h3 className="mt-3 text-2xl">Thank you, {values.fullName.split(' ')[0]}.</h3>
            <p className={`mt-3 leading-relaxed ${dark ? 'text-ivory/70' : 'text-muted'}`}>
              Your enquiry has been received. A member of our team will contact you at {values.email}.
            </p>
          </>
        ) : (
          <>
            <h3 className="mt-3 text-2xl">Almost done, {values.fullName.split(' ')[0]}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? 'text-ivory/70' : 'text-muted'}`}>
              Your details are complete, but this website isn't connected to the admissions system yet, so <strong>nothing has been sent</strong>.
              Please use the button below to send it by email. Your details are already filled in.
            </p>
            <a href={mailto()} className="btn-primary mt-5">
              <Mail className="h-4 w-4" aria-hidden /> Send by email
            </a>
          </>
        )}
        <button type="button" onClick={reset} className="mt-5 flex items-center gap-2 text-[15px] text-muted underline hover:text-navy">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Start a new enquiry
        </button>
      </motion.div>
    )
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-label={variant === 'admission' ? 'Admission enquiry form' : 'Contact form'}>
      <AnimatePresence>
        {showSummary && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            role="alert"
            className="mb-8 overflow-hidden"
          >
            <p className={`border-l-2 border-[#b3412e] py-2 pl-4 text-sm ${dark ? 'text-[#f0a493]' : 'text-[#b3412e]'}`}>
              Please correct {errorCount} {errorCount === 1 ? 'field' : 'fields'} highlighted below.
            </p>
          </motion.div>
        )}
        {status === 'failed' && (
          <p role="alert" className="mb-8 border-l-2 border-[#b3412e] py-2 pl-4 text-sm text-[#b3412e]">
            We couldn't send your enquiry just now. Please try again, or email us at {recipient}.
          </p>
        )}
      </AnimatePresence>

      <p className="mb-5 text-[14px] text-muted">Fields marked <span className="text-[#b3412e]">*</span> are required.</p>
      <div className="grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={`${idp}-fullName`} className={labelCls}>Full name <span aria-hidden className="text-[#b3412e]">*</span></label>
          <input id={`${idp}-fullName`} name="fullName" autoComplete="name" required className={fieldCls} placeholder="Your full name"
            value={values.fullName} onChange={(e) => set('fullName', e.target.value)} onBlur={() => blur('fullName')} {...aria('fullName')} />
          <Err k="fullName" />
        </div>
        <div>
          <label htmlFor={`${idp}-email`} className={labelCls}>Email <span aria-hidden className="text-[#b3412e]">*</span></label>
          <input id={`${idp}-email`} name="email" type="email" autoComplete="email" required className={fieldCls} placeholder="name@example.com"
            value={values.email} onChange={(e) => set('email', e.target.value)} onBlur={() => blur('email')} {...aria('email')} />
          <Err k="email" />
        </div>
        <div>
          <label htmlFor={`${idp}-phone`} className={labelCls}>Phone number <span aria-hidden className="text-[#b3412e]">*</span></label>
          <input id={`${idp}-phone`} name="phone" type="tel" inputMode="tel" autoComplete="tel" required className={fieldCls} placeholder="+00 00000 00000"
            value={values.phone} onChange={(e) => set('phone', e.target.value)} onBlur={() => blur('phone')} {...aria('phone')} />
          <Err k="phone" />
        </div>

        {variant === 'admission' ? (
          <>
            <div>
              <label htmlFor={`${idp}-programme`} className={labelCls}>Programme of interest <span aria-hidden className="text-[#b3412e]">*</span></label>
              <select id={`${idp}-programme`} name="programme" required className={`${fieldCls} cursor-pointer`}
                value={values.programme} onChange={(e) => set('programme', e.target.value)} onBlur={() => blur('programme')} {...aria('programme')}>
                <option value="" disabled>Select a programme</option>
                {programmesOfInterest.map((p) => <option key={p} className="text-navy">{p}</option>)}
              </select>
              <Err k="programme" />
            </div>
            <div>
              <label htmlFor={`${idp}-qualification`} className={labelCls}>Educational qualification <span aria-hidden className="text-[#b3412e]">*</span></label>
              <select id={`${idp}-qualification`} name="qualification" required className={`${fieldCls} cursor-pointer`}
                value={values.qualification} onChange={(e) => set('qualification', e.target.value)} onBlur={() => blur('qualification')} {...aria('qualification')}>
                <option value="" disabled>Select qualification</option>
                {qualifications.map((q) => <option key={q} className="text-navy">{q}</option>)}
              </select>
              <Err k="qualification" />
            </div>
          </>
        ) : (
          <div className="sm:col-span-2">
            <label htmlFor={`${idp}-subject`} className={labelCls}>Subject <span aria-hidden className="text-[#b3412e]">*</span></label>
            <input id={`${idp}-subject`} name="subject" required className={fieldCls} placeholder="How can we help?"
              value={values.subject} onChange={(e) => set('subject', e.target.value)} onBlur={() => blur('subject')} {...aria('subject')} />
            <Err k="subject" />
          </div>
        )}

        <div className="sm:col-span-2">
          <label htmlFor={`${idp}-message`} className={labelCls}>
            Message {variant === 'contact' ? <span aria-hidden className="text-[#b3412e]">*</span> : <span className="font-normal text-muted">(optional)</span>}
          </label>
          <textarea id={`${idp}-message`} name="message" rows={4} className={`${fieldCls} resize-none`} placeholder="Tell us a little about yourself or your question"
            value={values.message} onChange={(e) => set('message', e.target.value)} onBlur={() => blur('message')} {...aria('message')} />
          <div className="flex justify-between">
            <Err k="message" />
            <span className={`ml-auto mt-2 text-xs ${dark ? 'text-ivory/40' : 'text-navy/40'}`} aria-hidden>{values.message.length}/1000</span>
          </div>
        </div>

        <div className="sm:col-span-2">
          <label className={`flex cursor-pointer items-start gap-3 text-sm ${dark ? 'text-ivory/75' : 'text-muted'}`}>
            <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[#101D2C]"
              checked={values.consent} onChange={(e) => set('consent', e.target.checked)} onBlur={() => blur('consent')} {...aria('consent')} />
            The {variant === 'admission' ? 'admissions office' : 'school'} may contact me about this enquiry by phone or email.
          </label>
          <Err k="consent" />
        </div>
      </div>

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-7 w-full justify-center disabled:cursor-wait disabled:opacity-80 sm:w-auto">
        {status === 'loading' ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> Checking…
          </>
        ) : (
          <>
            {variant === 'admission' ? 'Send enquiry' : 'Send message'} <ArrowRight className="h-4 w-4" aria-hidden />
          </>
        )}
      </button>
      <p className="sr-only" aria-live="polite">{status === 'loading' ? 'Checking your details' : ''}</p>
    </form>
  )
}
