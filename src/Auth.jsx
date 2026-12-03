import React, { useEffect, useState } from 'react'
import { supabase, isSupabaseConfigured } from './lib/supabase'
import { ArrowLeft, ShieldCheck, Wallet } from 'lucide-react'

export default function Auth({ onBack }) {
  const [mode, setMode] = useState('signup')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [business, setBusiness] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [session, setSession] = useState(null)

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession))
    return () => listener.subscription.unsubscribe()
  }, [])

  async function submit(event) {
    event.preventDefault()
    setBusy(true); setError(''); setMessage('')
    try {
      if (!isSupabaseConfigured) throw new Error('Authentication is not connected yet. Add the Supabase Project URL and publishable key to Vercel environment variables first.')
      if (mode === 'signup') {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { business_name: business.trim() || 'My business' }
          }
        })
        if (authError) throw authError
        if (data.session) setMessage('Your account is created and signed in. Your private starter workspace was created automatically.')
        else setMessage('Check your email and confirm your address. Your account and starter workspace will be ready after confirmation.')
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password })
        if (authError) throw authError
        setMessage('You are signed in. Your private workspace is ready for the next build phase.')
      }
    } catch (e) {
      setError(e.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    await supabase.auth.signOut()
    setMessage('You have signed out.')
  }

  return <main className="auth-page">
    <div className="auth-card">
      <button className="auth-back" onClick={onBack}><ArrowLeft size={16}/> Back to DueDesk</button>
      <a className="brand auth-brand" onClick={onBack}><span className="brand-mark"><Wallet size={19}/></span>due<span>desk</span></a>
      {session ? <>
        <div className="auth-icon"><ShieldCheck/></div>
        <div className="eyebrow">ACCOUNT CONNECTED</div>
        <h1>You're signed in.</h1>
        <p className="auth-sub">Your DueDesk identity is connected. The secure workspace foundation is in place. Invoice data will be connected in the next build phase.</p>
        <div className="auth-email">{session.user.email}</div>
        <button className="btn btn-dark full" onClick={signOut}>Sign out</button>
      </> : <>
        <div className="eyebrow">YOUR BUSINESS, IN ONE PLACE</div>
        <h1>{mode === 'signup' ? 'Create your workspace.' : 'Welcome back.'}</h1>
        <p className="auth-sub">{mode === 'signup' ? 'Start with a secure account. We'll create your private business workspace automatically.' : 'Sign in to continue to your DueDesk account.'}</p>
        <div className="auth-tabs">
          <button className={mode === 'signup' ? 'selected' : ''} onClick={() => {setMode('signup');setError('');setMessage('')}}>Create account</button>
          <button className={mode === 'signin' ? 'selected' : ''} onClick={() => {setMode('signin');setError('');setMessage('')}}>Sign in</button>
        </div>
        <form onSubmit={submit}>
          {mode === 'signup' && <label className="field">Business name<input value={business} onChange={e=>setBusiness(e.target.value)} placeholder="Your business name"/></label>}
          <label className="field">Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@company.com"/></label>
          <label className="field">Password<input type="password" autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} minLength="8" required value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
          <button className="btn btn-dark full" disabled={busy || !isSupabaseConfigured}>{busy ? 'Please wait…' : mode === 'signup' ? 'Create secure account' : 'Sign in'}</button>
        </form>
        {!isSupabaseConfigured && <p className="auth-hint">Supabase connection is not configured yet. The form will activate after the project URL and publishable key are added in Vercel.</p>}
        {error && <p className="auth-error" role="alert">{error}</p>}
        {message && <p className="auth-message" role="status">{message}</p>}
        <p className="auth-foot"><ShieldCheck size={14}/> Passwords are handled by Supabase Authentication. DueDesk never stores them itself.</p>
      </>}
    </div>
  </main>
}
