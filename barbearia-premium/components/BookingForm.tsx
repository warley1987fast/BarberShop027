'use client'
import { useEffect, useMemo, useState } from 'react'
import { createBrowserSupabase } from '@/lib/supabase-browser'
import { generateAvailableSlots } from '@/lib/availability'
import { money } from '@/lib/utils'

export default function BookingForm({ services, barbers, businessHours }: any) {
  const [serviceId, setServiceId] = useState(services?.[0]?.id || '')
  const [barberId, setBarberId] = useState(barbers?.[0]?.id || '')
  const [date, setDate] = useState(new Date().toISOString().slice(0,10))
  const [time, setTime] = useState('')
  const [notes, setNotes] = useState('')
  const [busy, setBusy] = useState<any[]>([])
  const [blocks, setBlocks] = useState<any[]>([])
  const [message, setMessage] = useState('')
  const service = services.find((s: any) => s.id === serviceId)
  const supabase = createBrowserSupabase()

  useEffect(() => {
    async function load() {
      if (!date || !barberId) return
      const { data: a } = await supabase.from('appointments').select('appointment_time,status,services(duration_minutes)').eq('barber_id', barberId).eq('appointment_date', date).neq('status', 'cancelado')
      const { data: b } = await supabase.from('blocked_times').select('*').eq('blocked_date', date).or(`barber_id.is.null,barber_id.eq.${barberId}`)
      setBusy(a || []); setBlocks(b || []); setTime('')
    }
    load()
  }, [date, barberId])

  const slots = useMemo(() => service ? generateAvailableSlots({ date, serviceDuration: service.duration_minutes, businessHours, appointments: busy, blockedTimes: blocks }) : [], [date, service, busy, blocks, businessHours])

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setMessage('')
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { location.href = '/login'; return }
    const { error } = await supabase.from('appointments').insert({ client_id: user.id, service_id: serviceId, barber_id: barberId, appointment_date: date, appointment_time: time, notes, status: 'pendente' })
    if (error) setMessage('Não foi possível agendar. Talvez esse horário acabou de ser escolhido por outra pessoa.')
    else setMessage('Agendamento criado com sucesso! Aguarde confirmação.')
  }

  return <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
    <section className="card space-y-5">
      <h1 className="text-3xl font-black">Agendar horário</h1>
      <div><label className="label">Serviço</label><select className="input" value={serviceId} onChange={e=>setServiceId(e.target.value)}>{services.map((s:any)=><option key={s.id} value={s.id}>{s.name} - {money(s.price)} - {s.duration_minutes} min</option>)}</select></div>
      <div><label className="label">Profissional</label><select className="input" value={barberId} onChange={e=>setBarberId(e.target.value)}>{barbers.map((b:any)=><option key={b.id} value={b.id}>{b.name}</option>)}</select></div>
      <div><label className="label">Data</label><input className="input" type="date" min={new Date().toISOString().slice(0,10)} value={date} onChange={e=>setDate(e.target.value)} /></div>
      <div><label className="label">Observações</label><textarea className="input min-h-28" value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Ex: prefiro degradê baixo..." /></div>
    </section>
    <section className="card space-y-5">
      <h2 className="text-2xl font-black">Horários disponíveis</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">{slots.length ? slots.map(slot=><button type="button" key={slot} onClick={()=>setTime(slot)} className={`rounded-2xl border p-3 font-bold transition ${time===slot?'border-gold bg-gold text-coal':'border-white/10 bg-white/5 hover:bg-white/10'}`}>{slot}</button>) : <p className="col-span-full text-cream/60">Nenhum horário disponível para essa seleção.</p>}</div>
      <button disabled={!time} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-50">Confirmar agendamento</button>
      {message && <p className="rounded-2xl bg-white/10 p-4 text-sm text-cream/80">{message}</p>}
    </section>
  </form>
}
