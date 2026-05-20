export type Profile = { id: string; full_name: string; phone: string; email?: string; role: 'client' | 'admin'; created_at: string }
export type Service = { id: string; name: string; description: string; price: number; duration_minutes: number; active: boolean; featured: boolean; display_order: number }
export type Barber = { id: string; name: string; bio: string; avatar_url?: string; specialties?: string[]; active: boolean }
export type Appointment = { id: string; client_id: string; barber_id: string; service_id: string; appointment_date: string; appointment_time: string; status: 'pendente'|'confirmado'|'cancelado'|'concluído'; notes?: string; services?: Service; barbers?: Barber; profiles?: Profile }
export type SiteSettings = { business_name: string; slogan: string; description: string; whatsapp: string; instagram_url: string; address: string; google_maps_url: string; hero_title: string; hero_subtitle: string; primary_cta_text: string; opening_hours_text: string }
