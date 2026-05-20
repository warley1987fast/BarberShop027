import AdminShell from '@/components/AdminShell'
import { SimpleCrud } from '@/components/AdminTables'
import { requireAdmin } from '@/lib/admin'
export default async function Page(){ const supabase=await requireAdmin(); const {data}=await supabase.from('services').select('*').order('display_order'); return <AdminShell><h1 className="mb-6 text-3xl font-black">Serviços</h1><SimpleCrud table="services" rows={data||[]} fields={['name','description','price','duration_minutes','display_order']}/></AdminShell> }
