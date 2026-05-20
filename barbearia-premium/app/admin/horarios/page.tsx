import AdminShell from '@/components/AdminShell'
import { SimpleCrud } from '@/components/AdminTables'
import { requireAdmin } from '@/lib/admin'
export default async function Page(){ const supabase=await requireAdmin(); const {data:blocks}=await supabase.from('blocked_times').select('*').order('blocked_date'); return <AdminShell><h1 className="mb-6 text-3xl font-black">Bloqueios de horários</h1><SimpleCrud table="blocked_times" rows={blocks||[]} fields={['reason','blocked_date','start_time','end_time','barber_id']}/><div className="card mt-6"><h2 className="text-2xl font-black">Horários fixos</h2><p className="mt-2 text-cream/60">Os horários padrão ficam em business_hours. Edite direto no Supabase ou amplie esta tela para edição detalhada por dia/profissional.</p></div></AdminShell> }
