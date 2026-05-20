use client
import { useState } from 'react'
import { createBrowserSupabase } from '@/lib/supabase-browser'

export function AppointmentActions({ id, current }: { id: string; current: string }) {
  const [status, setStatus] = useState(current)
  const supabase = createBrowserSupabase()
  async function update(v: string) { setStatus(v); await supabase.from('appointments').update({ status: v }).eq('id', id) }
  return <select className="input min-w-36" value={status} onChange={e=>update(e.target.value)}><option>pendente</option><option>confirmado</option><option>cancelado</option><option>concluído</option></select>
}

export function SimpleCrud({ table, rows, fields }: { table: string; rows: any[]; fields: string[] }) {
  const supabase = createBrowserSupabase(); const [data,setData]=useState(rows); const [form,setForm]=useState<any>({})
  async function save() { const payload:any={...form}; ['price','duration_minutes','display_order','day_of_week'].forEach(k=>{ if(payload[k]!==undefined) payload[k]=Number(payload[k]) }); const { data: created } = await supabase.from(table).insert(payload).select().single(); if(created) setData([created,...data]); setForm({}) }
  async function toggle(id:string, key:string, val:any) { await supabase.from(table).update({[key]: !val}).eq('id',id); setData(data.map(r=>r.id===id?{...r,[key]:!val}:r)) }
  async function remove(id:string) { await supabase.from(table).delete().eq('id',id); setData(data.filter(r=>r.id!==id)) }
  return <div className="card space-y-5"><div className="grid gap-3 md:grid-cols-3">{fields.map(f=><input key={f} className="input" placeholder={f} value={form[f]||''} onChange={e=>setForm({...form,[f]:e.target.value})}/>)}</div><button onClick={save} className="btn-primary">Criar</button><div className="overflow-auto"><table className="w-full min-w-[720px] text-sm"><tbody>{data.map(r=><tr key={r.id} className="border-t border-white/10"><td className="py-3 font-bold">{r.name || r.reason || r.business_name}</td>{fields.slice(1,5).map(f=><td key={f} className="text-cream/65">{String(r[f]??'')}</td>)}<td className="text-right">{'active' in r && <button className="btn-secondary mr-2 px-3 py-2" onClick={()=>toggle(r.id,'active',r.active)}>{r.active?'Ativo':'Inativo'}</button>}<button className="btn-secondary px-3 py-2" onClick={()=>remove(r.id)}>Excluir</button></td></tr>)}</tbody></table></div></div>
}
