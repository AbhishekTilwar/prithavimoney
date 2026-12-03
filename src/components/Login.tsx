import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../config/firebase'

export function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  async function submit(event: React.FormEvent) {
    event.preventDefault(); setError(''); setLoading(true)
    try { await signInWithEmailAndPassword(auth, email, password); window.location.assign('/admin') } catch { setError('Unable to sign in. Check your credentials or admin authorization.') } finally { setLoading(false) }
  }
  return <main className="min-h-screen bg-ivory px-5 py-20"><form onSubmit={submit} className="mx-auto max-w-md rounded-3xl border border-navy-900/10 bg-white p-8 shadow-soft"><p className="eyebrow">Prithavi Money</p><h1 className="h2 mt-4">Administrator login</h1><label className="mt-8 block text-sm font-medium">Email<input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input mt-2" /></label><label className="mt-5 block text-sm font-medium">Password<div className="mt-2 flex gap-2"><input required type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="input" /><button type="button" onClick={() => setShow(!show)} className="rounded-xl border px-3 text-sm">{show ? 'Hide' : 'Show'}</button></div></label>{error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}<button disabled={loading} className="mt-7 w-full rounded-full bg-navy-900 px-5 py-3.5 font-medium text-ivory disabled:opacity-60">{loading ? 'Signing in…' : 'Sign in'}</button></form></main>
}
