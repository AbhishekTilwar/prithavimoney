import { useState, type FormEvent, type ReactNode } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { ALL_SERVICES } from '../lib/services'
import { addConsultation } from '../lib/consultations'

const durations = ['Less Than Five Years', '5 - 7 Years', '7 - 10 Years', 'More Than 10 Years']
const risks = ['Less Risk', 'Medium Risk', 'High Risk', 'Not Able To Decide']
const products = ['1. Income Tax Filings', '2. GST Filings', '3. Mediclaim', '4. Term Insurance', '5. Fixed Income', '6. All of the above']
const amountRanges = ['Below ₹10,000', '₹10,000 – ₹50,000', '₹50,001 – ₹1 lakh', '₹1 lakh – ₹5 lakh', 'Above ₹5 lakh', 'Don’t know amount']
type Values = { name: string; mobile: string; serviceEnquiry: string; investmentDuration: string; understandsRisk: string; riskAppetite: string; previousExperience: string; investmentType: string; amount: string; otherProducts: string[]; concern: string; website: string }
const initial: Values = { name: '', mobile: '', serviceEnquiry: '', investmentDuration: '', understandsRisk: '', riskAppetite: '', previousExperience: '', investmentType: '', amount: '', otherProducts: [], concern: '', website: '' }

export function ConsultationForm() {
  const [values, setValues] = useState(initial)
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const set = (key: keyof Values, value: string) => setValues((current) => ({ ...current, [key]: value }))
  const toggle = (item: string) => setValues((current) => ({ ...current, otherProducts: current.otherProducts.includes(item) ? current.otherProducts.filter((value) => value !== item) : [...current.otherProducts, item] }))

  async function submit(event: FormEvent) {
    event.preventDefault()
    setError('')
    if (values.website) return
    if (!values.name.trim()) return setError('Please enter your name.')
    if (!/^(?:\+91[ -]?)?[6-9]\d{9}$/.test(values.mobile.replace(/[()]/g, '').trim())) return setError('Enter a valid Indian mobile number, with or without +91.')
    if (!values.serviceEnquiry) return setError('Please select the service you would like to enquire about.')

    setState('loading')
    try {
      await addConsultation({
        name: values.name.trim(),
        mobile: values.mobile.trim(),
        serviceEnquiry: values.serviceEnquiry,
        investmentDuration: values.investmentDuration,
        understandsRisk: values.understandsRisk === 'Yes',
        riskAppetite: values.understandsRisk === 'Yes' ? values.riskAppetite || null : null,
        previousMutualFundExperience: values.previousExperience === 'Yes',
        investmentTypes: values.investmentType ? [values.investmentType] : [],
        investmentAmount: 0,
        investmentAmountLabel: values.amount,
        otherProducts: values.otherProducts,
        licMonthlyPremium: 0,
        financialConcern: values.concern.trim(),
        status: 'New',
        adminNotes: '',
      })
      setState('success')
      setValues(initial)
    } catch {
      setState('error')
      setError('We could not submit your request. Please try again or contact us directly. Your entered details are still preserved.')
    }
  }

  if (state === 'success') return <div role="status" className="rounded-3xl border border-emerald-deep/20 bg-emerald-soft p-8 text-center"><CheckCircle2 className="mx-auto h-10 w-10 text-emerald-deep" /><h2 className="mt-4 font-serif text-3xl text-navy-900">Thank you for reaching out</h2><p className="mt-3 text-ink/70">Your consultation request has been received. We will contact you shortly.</p></div>

  return <form onSubmit={submit} noValidate className="rounded-3xl border border-navy-900/10 bg-white p-6 shadow-soft sm:p-9">
    <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => set('website', event.target.value)} className="absolute -left-[9999px] h-px w-px" aria-hidden="true" />
    <div className="grid gap-6 sm:grid-cols-2">
      <Field label="Full Name" required><input className="input" autoComplete="name" value={values.name} onChange={(event) => set('name', event.target.value)} /></Field>
      <Field label="Mobile Number" required><input className="input" inputMode="tel" autoComplete="tel" placeholder="+91 9028339548" value={values.mobile} onChange={(event) => set('mobile', event.target.value)} /></Field>
      <Field label="Service you want to enquire about" required><select className="input" value={values.serviceEnquiry} onChange={(event) => set('serviceEnquiry', event.target.value)}><option value="">Select a service</option>{ALL_SERVICES.map((service) => <option key={service.slug} value={service.title}>{service.title}</option>)}</select></Field>
      <Field label="Investment Amount"><select className="input" value={values.amount} onChange={(event) => set('amount', event.target.value)}><option value="">Select an amount range</option>{amountRanges.map((range) => <option key={range} value={range}>{range}</option>)}</select></Field>
      <Field label="Investment Duration"><select className="input" value={values.investmentDuration} onChange={(event) => set('investmentDuration', event.target.value)}><option value="">Select duration (optional)</option>{durations.map((duration) => <option key={duration}>{duration}</option>)}</select></Field>
      <Field label="Investment Type"><select className="input" value={values.investmentType} onChange={(event) => set('investmentType', event.target.value)}><option value="">Select type (optional)</option><option>SIP</option><option>Lump sum</option><option>Fixed income</option><option>Other</option></select></Field>
      <Field label="Previous Mutual Fund Investment?"><select className="input" value={values.previousExperience} onChange={(event) => set('previousExperience', event.target.value)}><option value="">Select one (optional)</option><option>Yes</option><option>No</option></select></Field>
      <Field label="Do you understand investment risk and volatility?"><select className="input" value={values.understandsRisk} onChange={(event) => { set('understandsRisk', event.target.value); set('riskAppetite', '') }}><option value="">Select one (optional)</option><option>Yes</option><option>No</option></select></Field>
      {values.understandsRisk === 'Yes' && <Field label="Risk Appetite"><select className="input" value={values.riskAppetite} onChange={(event) => set('riskAppetite', event.target.value)}><option value="">Select risk</option>{risks.map((risk) => <option key={risk}>{risk}</option>)}</select></Field>}
    </div>
    <fieldset className="mt-6"><legend className="field-label">Other Products</legend><div className="mt-3 grid gap-2 sm:grid-cols-2">{products.map((product) => <label key={product} className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition ${values.otherProducts.includes(product) ? 'border-emerald-deep bg-emerald-soft text-emerald-deep' : 'border-navy-900/15 text-ink/75'}`}><input className="accent-emerald-deep" type="checkbox" checked={values.otherProducts.includes(product)} onChange={() => toggle(product)} />{product}</label>)}</div></fieldset>
    <Field label="Financial Issue / Anything you would like us to know"><textarea className="input min-h-28" placeholder="Write something if you want us to know about your spending habits, goals, or concerns…" value={values.concern} onChange={(event) => set('concern', event.target.value)} /></Field>
    {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    <button disabled={state === 'loading'} className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 font-medium text-ivory disabled:opacity-60">{state === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}{state === 'loading' ? 'Submitting…' : 'Request a consultation'}</button>
  </form>
}

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return <label className="block"><span className="field-label">{label}{required && <span className="text-red-700"> *</span>}</span><span className="mt-2 block">{children}</span></label>
}
