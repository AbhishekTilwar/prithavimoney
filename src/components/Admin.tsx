import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../config/firebase'
import { deleteConsultation, listConsultations, updateConsultation, type ConsultationRecord, type ConsultationStatus } from '../lib/consultations'

const statuses: ConsultationStatus[] = ['New', 'Contacted', 'Follow-up Required', 'Converted', 'Closed']
export function Admin() {
  const [user, setUser] = useState(auth.currentUser)
  const [records, setRecords] = useState<ConsultationRecord[]>([])
  const [search, setSearch] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  useEffect(() => onAuthStateChanged(auth, (next) => setUser(next)), [])
  useEffect(() => { if (!user) { setLoading(false); return } listConsultations().then(setRecords).catch(() => setError('You are not authorized or records could not be loaded.')).finally(() => setLoading(false)) }, [user])
  if (!user) return <main className="min-h-screen bg-ivory px-5 py-20 text-center"><h1 className="h2">Admin access required</h1><a className="mt-6 inline-block text-emerald-deep underline" href="/login">Go to login</a></main>
  const filtered = records.filter((r) => `${r.name} ${r.mobile} ${r.email ?? ''} ${(r.selectedServices ?? []).join(' ')} ${r.serviceEnquiry}`.toLowerCase().includes(search.toLowerCase()))
  const setStatus = async (id: string, status: ConsultationStatus) => { await updateConsultation(id, { status }); setRecords((all) => all.map((r) => r.id === id ? { ...r, status } : r)) }
  const remove = async (id: string) => { if (!window.confirm('Delete this consultation?')) return; await deleteConsultation(id); setRecords((all) => all.filter((r) => r.id !== id)) }
  const exportCsv = () => { const header = ['Date', 'Name', 'Mobile', 'Email', 'Referral Source', 'Services', 'Service Answers', 'Complete Package', 'Additional Comments', 'Contact Consent', 'Duration', 'Risk', 'Investment amount range', 'Other products', 'Status']; const rows = filtered.map((r) => ['', r.name, r.mobile, r.email ?? '', r.referralSource ?? '', (r.selectedServices ?? []).join('; '), JSON.stringify(r.serviceAnswers ?? {}), r.packageInterest ?? '', r.additionalComments ?? '', r.contactConsent ? 'Yes' : 'No', r.investmentDuration, r.riskAppetite ?? '', r.investmentAmountLabel || (r.investmentAmount ? `₹${r.investmentAmount}` : ''), r.otherProducts.join('; '), r.status]); const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); const link = document.createElement('a'); link.href = url; link.download = 'consultations.csv'; link.click(); URL.revokeObjectURL(url) }
  return <main className="min-h-screen bg-ivory px-5 py-10"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-center justify-between gap-4"><div><p className="eyebrow">Prithavi Money</p><h1 className="h2 mt-2">Consultation dashboard</h1></div><div className="flex gap-2"><button onClick={exportCsv} className="rounded-full border px-4 py-2 text-sm">Export CSV</button><button onClick={() => signOut(auth)} className="rounded-full bg-navy-900 px-4 py-2 text-sm text-ivory">Logout</button></div></div><div className="mt-8 grid gap-4 sm:grid-cols-4">{[['Total', records.length], ['New', records.filter((r) => r.status === 'New').length], ['Contacted', records.filter((r) => r.status === 'Contacted').length], ['Completed', records.filter((r) => r.status === 'Converted' || r.status === 'Closed').length]].map(([label, count]) => <div key={String(label)} className="rounded-2xl bg-white p-5 shadow-soft"><p className="text-sm text-ink/60">{label}</p><p className="mt-2 font-serif text-3xl text-navy-900">{count}</p></div>)}</div><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or mobile" className="input mt-8 max-w-md" />{error && <p className="mt-4 text-red-700">{error}</p>}{loading ? <p className="mt-8">Loading consultations…</p> : <div className="mt-5 overflow-x-auto rounded-2xl bg-white shadow-soft"><table className="w-full min-w-[900px] text-left text-sm"><thead className="border-b bg-ivory-100"><tr>{['Date', 'Name', 'Mobile', 'Email', 'Referral Source', 'Services', 'Service Answers', 'Complete Package', 'Additional Comments', 'Contact Consent', 'Duration', 'Risk', 'Amount range', 'Status', 'Actions'].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr></thead><tbody className="divide-y">{filtered.map((r) => <tr key={r.id}><td className="px-4 py-3">{r.createdAt?.toDate().toLocaleDateString() ?? '—'}</td><td className="px-4 py-3 font-medium">{r.name}</td><td className="px-4 py-3"><a className="text-emerald-deep underline" href={`tel:${r.mobile}`}>{r.mobile}</a></td><td className="px-4 py-3">{r.email || '—'}</td><td className="px-4 py-3">{r.referralSource}</td><td className="px-4 py-3">{(r.selectedServices ?? []).join(', ')}</td><td className="px-4 py-3">{JSON.stringify(r.serviceAnswers ?? {})}</td><td className="px-4 py-3">{r.packageInterest}</td><td className="px-4 py-3">{r.additionalComments}</td><td className="px-4 py-3">{r.contactConsent ? 'Yes' : 'No'}</td><td className="px-4 py-3">{r.investmentDuration}</td><td className="px-4 py-3">{r.riskAppetite ?? '—'}</td><td className="px-4 py-3">{r.investmentAmountLabel || (r.investmentAmount ? `₹${r.investmentAmount.toLocaleString('en-IN')}` : '—')}</td><td className="px-4 py-3"><select value={r.status} onChange={(e) => void setStatus(r.id, e.target.value as ConsultationStatus)} className="rounded-lg border p-2">{statuses.map((s) => <option key={s}>{s}</option>)}</select></td><td className="px-4 py-3"><button onClick={() => void remove(r.id)} className="text-red-700 underline">Delete</button></td><td className="px-4 py-3">{r.serviceEnquiry || '—'}</td><td className="px-4 py-3"><ConsultationDetails record={r} /></td></tr>)}</tbody></table>{!filtered.length && <p className="p-8 text-center text-ink/60">No consultation records found.</p>}</div>}</div></main>
}

function ConsultationDetails({ record }: { record: ConsultationRecord }) {
  const answerText = (value: string | string[]) => Array.isArray(value) ? value.join(', ') : value
  const title = (value: string) => value.replace(/([A-Z])/g, ' $1').replace(/^./, (letter) => letter.toUpperCase())
  return <details className="min-w-[220px] max-w-md">
    <summary className="cursor-pointer text-xs font-semibold text-emerald-deep">{record.selectedServices?.length ? `${record.selectedServices.length} service(s) · view answers` : 'View consultation details'}</summary>
    <div className="mt-3 space-y-3 rounded-xl bg-ivory-100 p-3 text-xs leading-relaxed">
      <p><strong>Email:</strong> {record.email || '—'}{record.referralSource && <> · <strong>Referral:</strong> {record.referralSource}</>}</p>
      {(record.selectedServices ?? []).map((service) => {
        const id = record.selectedServiceIds?.[record.selectedServices?.indexOf(service) ?? -1]
        const answers = id ? record.serviceAnswers?.[id] : undefined
        return <div key={`${service}-${id}`} className="border-t border-navy-900/10 pt-2"><p className="font-semibold text-navy-900">{service}</p>{answers && Object.entries(answers).map(([key, value]) => <p key={key} className="mt-1 text-ink/70"><strong>{title(key)}:</strong> {answerText(value)}</p>)}</div>
      })}
      {record.packageInterest && <p><strong>Complete package:</strong> {record.packageInterest}</p>}
      {record.additionalComments && <p><strong>Additional comments:</strong> {record.additionalComments}</p>}
      {record.contactConsent && <p className="text-emerald-deep">Contact consent recorded</p>}
    </div>
  </details>
}
