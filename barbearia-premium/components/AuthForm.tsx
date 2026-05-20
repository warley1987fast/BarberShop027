'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createBrowserSupabase } from '@/lib/supabase-browser'
import Link from 'next/link'

export function LoginForm() {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  async function login(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError('')
    const supabase = createBrowserSupabase()
    let email = identifier
    if (!identifier.includes('@')) {
      const { data } = await supabase.from('profiles').select('email').eq('phone', identifier).maybeSingle()
      email = data?.email || `${identifier.replace(/\D/g, '')}@telefone.local`
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) return setError('Login inválido. Confira telefone/e-mail e senha.')
    router.push('/cliente')
    router.refresh()
  }
  return <form onSubmit={login} className="card mx-auto max-w-md space-y-4">
    <h1 className="text-3xl font-black">Entrar</h1><p className="text-cream/65">Acesse sua conta para ver e criar agendamentos.</p>
    <label className="label">Telefone ou e-mail</label><input className="input" value={identifier} onChange={e=>setIdentifier(e.target.value)} required />
    <label className="label">Senha</label><input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
    {error && <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
    <button className="btn-primary w-full" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
    <p className="text-center text-sm text-cream/60">Não tem conta? <Link className="text-gold" href="/cadastro">Cadastrar</Link></p>
  </form>
}

export function SignupForm() {
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  async function signup(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setError('')
    const supabase = createBrowserSupabase()
    const finalEmail = email || `${phone.replace(/\D/g, '')}@telefone.local`
    const { data, error } = await supabase.auth.signUp({ email: finalEmail, password, options: { data: { full_name: fullName, phone, email: finalEmail } } })
    if (error) { setLoading(false); return setError(error.message) }
    if (data.user) await supabase.from('profiles').upsert({ id: data.user.id, full_name: fullName, phone, email: finalEmail, role: 'client' })
    setLoading(false); router.push('/cliente'); router.refresh()
  }
  return <form onSubmit={signup} className="card mx-auto max-w-md space-y-4">
    <h1 className="text-3xl font-black">Criar conta</h1><p className="text-cream/65">Cadastre-se em poucos segundos para agendar.</p>
    <label className="label">Nome completo</label><input className="input" value={fullName} onChange={e=>setFullName(e.target.value)} required />
    <label className="label">WhatsApp / telefone</label><input className="input" value={phone} onChange={e=>setPhone(e.target.value)} required />
    <label className="label">Gmail/e-mail opcional</label><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
    <label className="label">Senha</label><input className="input" type="password" minLength={6} value={password} onChange={e=>setPassword(e.target.value)} required />
    {error && <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
    <button className="btn-primary w-full" disabled={loading}>{loading ? 'Criando...' : 'Cadastrar'}</button>
  </form>
}
