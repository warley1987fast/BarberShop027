import { redirect } from 'next/navigation'
import { createServerSupabase } from '@/lib/supabase-server'
export async function requireAdmin(){ const supabase=createServerSupabase(); const {data:{session}}=await supabase.auth.getSession(); if(!session) redirect('/login'); const {data:profile}=await supabase.from('profiles').select('role').eq('id',session.user.id).single(); if(profile?.role !== 'admin') redirect('/cliente'); return supabase }
