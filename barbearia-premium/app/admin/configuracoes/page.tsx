import AdminShell from '@/components/AdminShell'
import { SimpleCrud } from '@/components/AdminTables'
import { requireAdmin } from '@/lib/admin'
export default async function Page(){ const supabase=await requireAdmin(); const {data}=await supabase.from('site_settings').select('*'); return <AdminShell><h1 className="mb-6 text-3xl font-black">Configurações do site</h1><SimpleCrud table="site_settings" rows={data||[]} fields={['business_name','slogan','description','whatsapp','address','hero_title','hero_subtitle','primary_cta_text','opening_hours_text']}/></AdminShell> }
