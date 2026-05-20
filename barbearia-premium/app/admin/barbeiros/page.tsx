import AdminShell from '@/components/AdminShell'
import { SimpleCrud } from '@/components/AdminTables'
import { requireAdmin } from '@/lib/admin'
export default async function Page(){ const supabase=await requireAdmin(); const {data}=await supabase.from('barbers').select('*').order('name'); return <AdminShell><h1 className="mb-6 text-3xl font-black">Barbeiros</h1><SimpleCrud table="barbers" rows={data||[]} fields={['name','bio','avatar_url']}/></AdminShell> }
