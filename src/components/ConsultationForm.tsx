import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, ChevronDown, Loader2, Search, X } from 'lucide-react'
import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { addConsultation } from '../lib/consultations'
import { SectionHeading } from './Reveal'

type ServiceId = 'mutual-funds' | 'itr' | 'gst-returns' | 'mca-roc' | 'term-insurance' | 'fixed-deposits-bonds' | 'company-formation' | 'uk-us-taxation' | 'home-loans' | 'other-loans' | 'real-estate'
type AnswerValue = string | string[]
type ServiceAnswers = Partial<Record<ServiceId, Record<string, AnswerValue>>>

const serviceOptions: { id: ServiceId; label: string }[] = [
  { id: 'mutual-funds', label: 'Mutual Funds' },
  { id: 'itr', label: 'Income Tax Returns (ITR)' },
  { id: 'gst-returns', label: 'GST Returns' },
  { id: 'mca-roc', label: 'MCA / ROC & Other Add-ons' },
  { id: 'term-insurance', label: 'Term Insurance' },
  { id: 'fixed-deposits-bonds', label: 'Fixed Deposits & Bonds' },
  { id: 'company-formation', label: 'LLP / Pvt. Ltd. Formation' },
  { id: 'uk-us-taxation', label: 'UK & US Taxation' },
  { id: 'home-loans', label: 'Home Loans' },
  { id: 'other-loans', label: 'Other Loans' },
  { id: 'real-estate', label: 'Real Estate' },
]

const yesNo = ['Yes', 'No']
const investmentDurations = ['0–1 Year', '1–3 Years', '3–5 Years', 'More than 5 Years']
const turnoverOptions = ['0–20 Lakhs', '20–40 Lakhs', '40–50 Lakhs', '50 Lakhs–1 Crore', 'Above 1 Crore']
const serviceIncomeTypes = ['Salaried', 'Business Income', 'Both', 'Other']
const globalIncomeTypes = ['Salary', 'Business', 'Dividends', 'Capital Gains', 'All of the Above']
const businessTypes = ['Sole proprietorship', 'Partnership', 'LLP', 'Private limited company', 'Other']
const insuranceTypes = ['Term Insurance', 'Health / Mediclaim Insurance', 'Group Insurance']
const newCompanyOptions = ['Yes', 'No', 'Not sure yet']
const investmentDurationOptions = ['Less Than Five Years', '5 - 7 Years', '7 - 10 Years', 'More Than 10 Years']
const riskAppetites = ['Less Risk', 'Medium Risk', 'High Risk', 'Not Able To Decide']
const investmentAmountRanges = ['Below ₹10,000', '₹10,000 – ₹50,000', '₹50,001 – ₹1 lakh', '₹1 lakh – ₹5 lakh', 'Above ₹5 lakh', 'Don’t know amount']

const initial = {
  name: '',
  mobile: '',
  email: '',
  referralSource: '',
  selectedServices: [] as ServiceId[],
  serviceAnswers: {} as ServiceAnswers,
  packageInterest: '',
  additionalComments: '',
  consent: false,
  website: '',
}

export function ConsultationForm() {
  const [values, setValues] = useState(initial)
  const [serviceSearch, setServiceSearch] = useState('')
  const [serviceMenuOpen, setServiceMenuOpen] = useState(false)
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  const submitting = useRef(false)
  const filteredServices = useMemo(() => serviceOptions.filter((service) => service.label.toLowerCase().includes(serviceSearch.trim().toLowerCase())), [serviceSearch])

  const setField = (key: 'name' | 'mobile' | 'email' | 'referralSource' | 'packageInterest' | 'additionalComments' | 'website', value: string) => {
    setValues((current) => ({ ...current, [key]: value }))
  }
  const setAnswer = (service: ServiceId, key: string, value: AnswerValue) => {
    setValues((current) => ({
      ...current,
      serviceAnswers: {
        ...current.serviceAnswers,
        [service]: { ...current.serviceAnswers[service], [key]: value },
      },
    }))
  }
  const getAnswer = (service: ServiceId, key: string) => values.serviceAnswers[service]?.[key] ?? ''
  const toggleMultiAnswer = (service: ServiceId, key: string, value: string) => {
    const current = getAnswer(service, key)
    const selected = Array.isArray(current) ? current : []
    setAnswer(service, key, selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value])
  }
  const toggleService = (id: ServiceId) => {
    setValues((current) => ({
      ...current,
      selectedServices: current.selectedServices.includes(id)
        ? current.selectedServices.filter((service) => service !== id)
        : [...current.selectedServices, id],
    }))
    setError('')
  }

  function visibleAnswers(): ServiceAnswers {
    const selected = new Set(values.selectedServices)
    const output: ServiceAnswers = {}
    for (const id of values.selectedServices) {
      const answers = { ...values.serviceAnswers[id] }
      if (id === 'mutual-funds' && answers.receivesIncome !== 'Yes') delete answers.incomeDetails
      if (id === 'term-insurance') {
        const categories = Array.isArray(answers.insuranceTypes) ? answers.insuranceTypes : []
        if (!categories.includes('Term Insurance')) {
          delete answers.termCoverage
          delete answers.termCoverageAmount
          delete answers.termDetails
        }
        if (!categories.includes('Health / Mediclaim Insurance')) {
          delete answers.healthBudget
          delete answers.hasHealthPolicy
          delete answers.familyMembers
          delete answers.healthDetails
        }
        if (!categories.includes('Group Insurance')) {
          delete answers.groupFor
          delete answers.employeeCount
          delete answers.groupRequirements
        }
      }
      output[id] = answers
    }
    for (const id of Object.keys(output) as ServiceId[]) {
      if (!selected.has(id)) delete output[id]
    }
    return output
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    if (submitting.current || values.website) return
    if (!values.name.trim()) return setError('Please enter your full name.')
    if (!/^(?:\+91[ -]?)?[6-9]\d{9}$/.test(values.mobile.replace(/[()]/g, '').trim())) return setError('Enter a valid Indian mobile number, with or without +91.')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) return setError('Enter a valid email address.')
    if (!values.selectedServices.length) return setError('Select at least one service to continue.')
    if (!values.consent) return setError('Please consent to being contacted about your consultation.')

    submitting.current = true
    setState('loading')
    try {
      const answers = visibleAnswers()
      const selectedLabels = serviceOptions.filter((service) => values.selectedServices.includes(service.id)).map((service) => service.label)
      const mutualFundAnswers = answers['mutual-funds'] ?? {}
      const answerText = (value: AnswerValue | undefined) => typeof value === 'string' ? value : ''
      await addConsultation({
        name: values.name.trim(),
        mobile: values.mobile.trim(),
        email: values.email.trim(),
        referralSource: values.referralSource.trim(),
        selectedServices: selectedLabels,
        selectedServiceIds: values.selectedServices,
        serviceAnswers: answers,
        packageInterest: values.packageInterest,
        additionalComments: values.additionalComments.trim(),
        contactConsent: values.consent,
        // Legacy properties remain present for existing dashboard/report consumers.
        serviceEnquiry: selectedLabels.join(', '),
        investmentDuration: answerText(mutualFundAnswers.investmentDuration),
        understandsRisk: mutualFundAnswers.understandsRisk === 'Yes',
        riskAppetite: mutualFundAnswers.understandsRisk === 'Yes' ? answerText(mutualFundAnswers.riskAppetite) || null : null,
        previousMutualFundExperience: mutualFundAnswers.existingInvestments === 'Yes',
        investmentTypes: answerText(mutualFundAnswers.investmentType) ? [answerText(mutualFundAnswers.investmentType)] : [],
        investmentAmount: 0,
        investmentAmountLabel: answerText(mutualFundAnswers.investmentAmountRange),
        otherProducts: [],
        licMonthlyPremium: 0,
        financialConcern: values.additionalComments.trim(),
        status: 'New',
        adminNotes: '',
      })
      setState('success')
      setValues(initial)
      setServiceSearch('')
    } catch {
      setState('error')
      setError('We could not submit your request. Please try again or contact us directly. Your answers are still available in this form.')
    } finally {
      submitting.current = false
    }
  }

  if (state === 'success') return <div role="status" className="rounded-3xl border border-emerald-deep/20 bg-emerald-soft p-8 text-center"><CheckCircle2 className="mx-auto h-10 w-10 text-emerald-deep" /><h2 className="mt-4 font-serif text-3xl text-navy-900">Thank you for reaching out</h2><p className="mt-3 text-ink/70">Your consultation request has been received. We will contact you shortly.</p><button type="button" onClick={() => setState('idle')} className="mt-6 text-sm font-semibold text-emerald-deep underline">Send another enquiry</button></div>

  return <form onSubmit={submit} noValidate className="rounded-3xl border border-navy-900/10 bg-white p-5 shadow-soft sm:p-8 lg:p-9">
    <input tabIndex={-1} autoComplete="off" value={values.website} onChange={(event) => setField('website', event.target.value)} className="absolute -left-[9999px] h-px w-px" aria-hidden="true" />

    <div className="mb-8">
      <SectionHeading eyebrow="Your consultation" title="Tell us what you need." />
    </div>

    <fieldset>
      <legend className="mb-4 font-serif text-xl text-navy-900">Personal information</legend>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required><input className="input" autoComplete="name" value={values.name} onChange={(event) => setField('name', event.target.value)} /></Field>
        <Field label="Mobile Number" required><input className="input" inputMode="tel" autoComplete="tel" placeholder="+91 90283 39548" value={values.mobile} onChange={(event) => setField('mobile', event.target.value)} /></Field>
        <Field label="Email Address" required><input className="input" type="email" autoComplete="email" value={values.email} onChange={(event) => setField('email', event.target.value)} /></Field>
        <Field label="How did you hear about us?" optional><select className="input" value={values.referralSource} onChange={(event) => setField('referralSource', event.target.value)}><option value="">Select a source</option>{['Google Search', 'Google Reviews', 'Instagram', 'LinkedIn', 'Referral', 'Existing client', 'Other'].map((option) => <option key={option}>{option}</option>)}</select></Field>
      </div>
    </fieldset>

    <div className="mt-8 border-t border-navy-900/10 pt-7">
      <Field label="Which services are you interested in?" required>
        <div className="relative">
          <button type="button" aria-expanded={serviceMenuOpen} onClick={() => setServiceMenuOpen((open) => !open)} className="input flex min-h-12 w-full items-center justify-between gap-3 text-left">
            <span className={values.selectedServices.length ? 'text-navy-900' : 'text-ink/45'}>{values.selectedServices.length ? `${values.selectedServices.length} service${values.selectedServices.length === 1 ? '' : 's'} selected` : 'Search and select services'}</span>
            <ChevronDown className={`h-4 w-4 shrink-0 transition-transform ${serviceMenuOpen ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          <AnimatePresence>{serviceMenuOpen && <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-lift">
            <div className="relative border-b border-navy-900/10 p-3"><Search className="absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden /><input autoFocus className="input pl-10" placeholder="Find a service…" value={serviceSearch} onChange={(event) => setServiceSearch(event.target.value)} /></div>
            <div className="max-h-64 overflow-y-auto p-2" role="group" aria-label="Available services">{filteredServices.length ? filteredServices.map((service) => {
              const checked = values.selectedServices.includes(service.id)
              return <button key={service.id} type="button" aria-pressed={checked} onClick={() => toggleService(service.id)} className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm text-navy-900 transition hover:bg-emerald-soft">
                <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${checked ? 'border-emerald-deep bg-emerald-deep text-white' : 'border-navy-900/20 bg-white'}`}>{checked && <Check className="h-3.5 w-3.5" aria-hidden />}</span>{service.label}
              </button>
            }) : <p className="px-3 py-4 text-sm text-ink/55">No matching services found.</p>}</div>
            <div className="border-t border-navy-900/10 p-3 text-right"><button type="button" onClick={() => setServiceMenuOpen(false)} className="rounded-full bg-navy-900 px-4 py-2 text-xs font-semibold text-ivory">Done</button></div>
          </motion.div>}</AnimatePresence>
        </div>
      </Field>
      {!!values.selectedServices.length && <div className="mt-3 flex flex-wrap gap-2">{values.selectedServices.map((id) => {
        const service = serviceOptions.find((option) => option.id === id)
        if (!service) return null
        return <span key={id} className="inline-flex items-center gap-2 rounded-full border border-emerald-deep/20 bg-emerald-soft px-3 py-1.5 text-xs font-medium text-emerald-deep">{service.label}<button type="button" aria-label={`Remove ${service.label}`} onClick={() => toggleService(id)} className="rounded-full p-0.5 hover:bg-emerald-deep/10"><X className="h-3.5 w-3.5" aria-hidden /></button></span>
      })}</div>}
    </div>

    <AnimatePresence initial={false} mode="popLayout">
      {values.selectedServices.map((id) => <motion.section key={id} layout initial={{ opacity: 0, height: 0, y: 8 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -6 }} transition={{ duration: 0.25 }} className="mt-6 overflow-hidden rounded-2xl border border-navy-900/10 bg-ivory-100/60 p-4 sm:p-6">
        <h3 className="mb-5 border-b border-navy-900/10 pb-3 font-serif text-xl text-navy-900">{serviceOptions.find((service) => service.id === id)?.label}</h3>
        <ServiceQuestions id={id} getAnswer={getAnswer} setAnswer={setAnswer} toggleMultiAnswer={toggleMultiAnswer} />
      </motion.section>)}
    </AnimatePresence>

    <fieldset className="mt-8 border-t border-navy-900/10 pt-7">
      <legend className="font-serif text-xl text-navy-900">A little more about your needs</legend>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <Field label="Interested in a complete financial services package?" optional><Select value={values.packageInterest} onChange={(value) => setField('packageInterest', value)} options={yesNo} placeholder="Select one" /></Field>
      </div>
      <Field label="Additional Comments / Requirements" optional><textarea className="input min-h-28" placeholder="Share anything else that would help us prepare for your consultation." value={values.additionalComments} onChange={(event) => setField('additionalComments', event.target.value)} /></Field>
      <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl border border-navy-900/10 bg-white p-4 text-sm leading-relaxed text-ink/70">
        <input className="mt-1 h-4 w-4 shrink-0 accent-emerald-deep" type="checkbox" checked={values.consent} onChange={(event) => setValues((current) => ({ ...current, consent: event.target.checked }))} />
        <span>I consent to being contacted by Prithavi Money regarding this consultation.<span className="ml-1 text-red-700">*</span></span>
      </label>
    </fieldset>

    {error && <p role="alert" className="mt-5 rounded-xl border border-red-700/15 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
    <button disabled={state === 'loading'} className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-900 px-7 py-3.5 font-medium text-ivory transition hover:bg-emerald-deep disabled:cursor-not-allowed disabled:opacity-60">{state === 'loading' && <Loader2 className="h-4 w-4 animate-spin" />}{state === 'loading' ? 'Submitting securely…' : 'Request a consultation'}</button>
    <p className="mt-3 text-xs leading-relaxed text-ink/45">Required fields are marked <span className="text-red-700">*</span>. Your details are used to respond to this enquiry.</p>
  </form>
}

function ServiceQuestions({ id, getAnswer, setAnswer, toggleMultiAnswer }: { id: ServiceId; getAnswer: (service: ServiceId, key: string) => AnswerValue; setAnswer: (service: ServiceId, key: string, value: AnswerValue) => void; toggleMultiAnswer: (service: ServiceId, key: string, value: string) => void }) {
  const answer = (key: string) => getAnswer(id, key)
  const text = (key: string) => typeof answer(key) === 'string' ? answer(key) as string : ''
  const field = (key: string, value: string) => setAnswer(id, key, value)
  const show = (key: string, value: string) => text(key) === value
  const yesNoSelect = (key: string, label: string) => <Field label={label} optional><Select value={text(key)} onChange={(value) => field(key, value)} options={yesNo} placeholder="Select one" /></Field>
  const details = (key: string, label = 'Additional details') => <Field label={label} optional><textarea className="input min-h-24" value={text(key)} onChange={(event) => field(key, event.target.value)} /></Field>

  switch (id) {
    case 'mutual-funds': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Are you investing as an Individual or Business?" optional><Select value={text('investorType')} onChange={(value) => field('investorType', value)} options={['Individual', 'Business']} placeholder="Select investor type" /></Field>
      {yesNoSelect('existingInvestments', 'Do you have existing mutual fund investments?')}
      {yesNoSelect('receivesIncome', 'Do you receive any income or amounts from mutual funds?')}
      {show('receivesIncome', 'Yes') && <Field label="Please provide details of the amount received" optional><input className="input" value={text('incomeDetails')} onChange={(event) => field('incomeDetails', event.target.value)} /></Field>}
      <Field label="Investment Duration" optional><Select value={text('investmentDuration')} onChange={(value) => field('investmentDuration', value)} options={investmentDurationOptions} placeholder="Select duration" /></Field>
      <Field label="Investment Type" optional><Select value={text('investmentType')} onChange={(value) => field('investmentType', value)} options={['SIP', 'Lump sum', 'STP', 'SWP', 'Not sure yet']} placeholder="Select investment type" /></Field>
      <Field label="Investment Amount Range" optional><Select value={text('investmentAmountRange')} onChange={(value) => field('investmentAmountRange', value)} options={investmentAmountRanges} placeholder="Select an amount range" /></Field>
      {yesNoSelect('understandsRisk', 'Do you understand investment risk and volatility?')}
      {show('understandsRisk', 'Yes') && <Field label="Risk Appetite" optional><Select value={text('riskAppetite')} onChange={(value) => field('riskAppetite', value)} options={riskAppetites} placeholder="Select risk appetite" /></Field>}
      {details('additionalInformation')}
    </div>
    case 'itr': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Income Type" optional><Select value={text('incomeType')} onChange={(value) => field('incomeType', value)} options={serviceIncomeTypes} placeholder="Select income type" /></Field>
      {yesNoSelect('mutualFundIncome', 'Do you have income from mutual funds?')}
      {yesNoSelect('capitalGains', 'Do you have capital gains?')}
      {yesNoSelect('dividendIncome', 'Do you receive dividend income?')}
      {details('additionalDetails')}
    </div>
    case 'gst-returns': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="GST registration status" optional><Select value={text('registrationStatus')} onChange={(value) => field('registrationStatus', value)} options={['Applying for new GST registration', 'Already registered for GST']} placeholder="Select status" /></Field>
      <Field label="Expected Annual Turnover" optional><Select value={text('expectedTurnover')} onChange={(value) => field('expectedTurnover', value)} options={turnoverOptions} placeholder="Select turnover" /></Field>
      {details('additionalDetails')}
    </div>
    case 'mca-roc': return <div className="grid gap-5 sm:grid-cols-2">
      {yesNoSelect('existingCompany', 'Do you have an existing company?')}
      <Field label="Are you looking for new company registration?" optional><Select value={text('newRegistration')} onChange={(value) => field('newRegistration', value)} options={newCompanyOptions} placeholder="Select one" /></Field>
      <Field label="Company Name (if applicable)" optional><input className="input" value={text('companyName')} onChange={(event) => field('companyName', event.target.value)} /></Field>
      {details('additionalRequirements')}
    </div>
    case 'term-insurance': {
      const selected = answer('insuranceTypes')
      const selectedTypes = Array.isArray(selected) ? selected : []
      return <div>
        <Field label="Which type of insurance do you need?" optional><div className="grid gap-2 sm:grid-cols-3">{insuranceTypes.map((option) => <CheckOption key={option} checked={selectedTypes.includes(option)} label={option} onChange={() => toggleMultiAnswer(id, 'insuranceTypes', option)} />)}</div></Field>
        <AnimatePresence initial={false}>
          {selectedTypes.includes('Term Insurance') && <ConditionalBlock title="Term Insurance">
            <div className="grid gap-5 sm:grid-cols-2"><Field label="Insurance coverage required" optional><input className="input" value={text('termCoverage')} onChange={(event) => field('termCoverage', event.target.value)} /></Field><Field label="Desired coverage amount" optional><input className="input" inputMode="decimal" value={text('termCoverageAmount')} onChange={(event) => field('termCoverageAmount', event.target.value)} /></Field>{details('termDetails')}</div>
          </ConditionalBlock>}
          {selectedTypes.includes('Health / Mediclaim Insurance') && <ConditionalBlock title="Health / Mediclaim Insurance">
            <div className="grid gap-5 sm:grid-cols-2"><Field label="Desired yearly insurance budget" optional><input className="input" inputMode="decimal" value={text('healthBudget')} onChange={(event) => field('healthBudget', event.target.value)} /></Field>{yesNoSelect('hasHealthPolicy', 'Do you already have an insurance policy?')}<Field label="How many family members need insurance?" optional><input className="input" type="number" min="1" value={text('familyMembers')} onChange={(event) => field('familyMembers', event.target.value)} /></Field>{details('healthDetails')}</div>
          </ConditionalBlock>}
          {selectedTypes.includes('Group Insurance') && <ConditionalBlock title="Group Insurance">
            <div className="grid gap-5 sm:grid-cols-2"><Field label="Is the insurance for employees or a business?" optional><Select value={text('groupFor')} onChange={(value) => field('groupFor', value)} options={['Employees', 'Business', 'Both']} placeholder="Select one" /></Field><Field label="Number of employees / members" optional><input className="input" type="number" min="1" value={text('employeeCount')} onChange={(event) => field('employeeCount', event.target.value)} /></Field>{details('groupRequirements', 'Additional requirements')}</div>
          </ConditionalBlock>}
        </AnimatePresence>
      </div>
    }
    case 'fixed-deposits-bonds': return <div className="grid gap-5 sm:grid-cols-2">
      {yesNoSelect('hasDemat', 'Do you have a Demat account?')}
      <Field label="How much do you want to invest?" optional><input className="input" inputMode="decimal" value={text('investmentAmount')} onChange={(event) => field('investmentAmount', event.target.value)} /></Field>
      <Field label="Investment Duration" optional><Select value={text('investmentDuration')} onChange={(value) => field('investmentDuration', value)} options={investmentDurations} placeholder="Select duration" /></Field>
      {yesNoSelect('hasPensionPlan', 'Do you have a pension plan?')}
      <Field label="Describe your investment goal" optional><Select value={text('investmentGoal')} onChange={(value) => field('investmentGoal', value)} options={['Short-term', 'Long-term']} placeholder="Select goal" /></Field>
      {details('additionalDetails')}
    </div>
    case 'company-formation': return <div className="grid gap-5 sm:grid-cols-2">
      {yesNoSelect('existingBusiness', 'Do you already have a business?')}
      <Field label="Business Type" optional><Select value={text('businessType')} onChange={(value) => field('businessType', value)} options={businessTypes} placeholder="Select business type" /></Field>
      <Field label="Are you looking for new company registration?" optional><Select value={text('newRegistration')} onChange={(value) => field('newRegistration', value)} options={newCompanyOptions} placeholder="Select one" /></Field>
      {details('additionalRequirements')}
    </div>
    case 'uk-us-taxation': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Income Type" optional><div className="grid gap-2 sm:grid-cols-2">{globalIncomeTypes.map((option) => <CheckOption key={option} checked={(Array.isArray(answer('incomeTypes')) ? answer('incomeTypes') as string[] : []).includes(option)} label={option} onChange={() => toggleMultiAnswer(id, 'incomeTypes', option)} />)}</div></Field>
      {details('additionalDetails')}
    </div>
    case 'home-loans': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Required Loan Amount" optional><input className="input" inputMode="decimal" value={text('loanAmount')} onChange={(event) => field('loanAmount', event.target.value)} /></Field>
      <Field label="Are you Salaried or Self-employed?" optional><Select value={text('employmentType')} onChange={(value) => field('employmentType', value)} options={['Salaried', 'Self-employed']} placeholder="Select employment type" /></Field>
      {yesNoSelect('propertyBooked', 'Have you already selected or booked a property?')}
      {details('additionalDetails')}
    </div>
    case 'other-loans': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Required Loan Amount" optional><input className="input" inputMode="decimal" value={text('loanAmount')} onChange={(event) => field('loanAmount', event.target.value)} /></Field>
      <Field label="Type of Loan Required" optional><input className="input" value={text('loanType')} onChange={(event) => field('loanType', event.target.value)} /></Field>
      <Field label="Preferred Loan Duration" optional><input className="input" value={text('loanDuration')} onChange={(event) => field('loanDuration', event.target.value)} placeholder="For example, 5 years" /></Field>
      <Field label="Are you Salaried or Self-employed?" optional><Select value={text('employmentType')} onChange={(value) => field('employmentType', value)} options={['Salaried', 'Self-employed']} placeholder="Select employment type" /></Field>
      {details('additionalDetails')}
    </div>
    case 'real-estate': return <div className="grid gap-5 sm:grid-cols-2">
      <Field label="Property Type" optional><Select value={text('propertyType')} onChange={(value) => field('propertyType', value)} options={['Residential', 'Commercial']} placeholder="Select property type" /></Field>
      <Field label="Budget" optional><input className="input" inputMode="decimal" value={text('budget')} onChange={(event) => field('budget', event.target.value)} /></Field>
      <Field label="Property Specifications" optional><textarea className="input min-h-24" value={text('propertySpecifications')} onChange={(event) => field('propertySpecifications', event.target.value)} /></Field>
      {details('additionalRequirements')}
    </div>
  }
}

function ConditionalBlock({ title, children }: { title: string; children: ReactNode }) {
  return <motion.div initial={{ opacity: 0, height: 0, y: 6 }} animate={{ opacity: 1, height: 'auto', y: 0 }} exit={{ opacity: 0, height: 0, y: -4 }} transition={{ duration: 0.2 }} className="mt-5 overflow-hidden rounded-xl border border-navy-900/10 bg-white p-4 sm:p-5"><h4 className="mb-4 font-medium text-navy-900">{title}</h4>{children}</motion.div>
}

function CheckOption({ checked, label, onChange }: { checked: boolean; label: string; onChange: () => void }) {
  return <label className={`flex cursor-pointer items-center gap-3 rounded-xl border px-3 py-3 text-sm transition ${checked ? 'border-emerald-deep/40 bg-emerald-soft text-emerald-deep' : 'border-navy-900/10 bg-white text-ink/75'}`}><input className="h-4 w-4 accent-emerald-deep" type="checkbox" checked={checked} onChange={onChange} />{label}</label>
}

function Select({ value, options, onChange, placeholder }: { value: string; options: string[]; onChange: (value: string) => void; placeholder: string }) {
  return <select className="input" value={value} onChange={(event) => onChange(event.target.value)}><option value="">{placeholder}</option>{options.map((option) => <option key={option}>{option}</option>)}</select>
}

function Field({ label, required, optional = true, children }: { label: string; required?: boolean; optional?: boolean; children: ReactNode }) {
  return <label className="block"><span className="field-label">{label}<span className="ml-1 text-xs font-normal text-ink/40">{required ? '*' : optional ? 'Optional' : ''}</span></span><span className="mt-2 block">{children}</span></label>
}
