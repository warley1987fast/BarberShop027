create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text not null unique,
  email text,
  role text not null default 'client' check (role in ('client','admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price numeric(10,2) not null default 0,
  duration_minutes integer not null check (duration_minutes > 0),
  active boolean not null default true,
  featured boolean not null default false,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.barbers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  bio text,
  avatar_url text,
  specialties text[] default '{}',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  business_name text not null,
  slogan text,
  description text,
  whatsapp text,
  instagram_url text,
  address text,
  google_maps_url text,
  hero_title text,
  hero_subtitle text,
  primary_cta_text text,
  opening_hours_text text,
  updated_at timestamptz not null default now()
);

create table if not exists public.business_hours (
  id uuid primary key default gen_random_uuid(),
  day_of_week integer not null check (day_of_week between 0 and 6),
  open_time time,
  close_time time,
  is_closed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(day_of_week)
);

create table if not exists public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  barber_id uuid references public.barbers(id) on delete cascade,
  blocked_date date not null,
  start_time time not null,
  end_time time not null,
  reason text,
  created_at timestamptz not null default now(),
  check (start_time < end_time)
);

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.profiles(id) on delete cascade,
  barber_id uuid not null references public.barbers(id) on delete restrict,
  service_id uuid not null references public.services(id) on delete restrict,
  appointment_date date not null,
  appointment_time time not null,
  status text not null default 'pendente' check (status in ('pendente','confirmado','cancelado','concluído')),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists appointments_unique_active_slot
on public.appointments (barber_id, appointment_date, appointment_time)
where status <> 'cancelado';

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists(select 1 from public.profiles where id = auth.uid() and role = 'admin');
$$;

create or replace function public.appointment_end_time(service_id uuid, start_time time)
returns time language sql stable as $$
  select start_time + make_interval(mins => duration_minutes) from public.services where id = service_id;
$$;

create or replace function public.prevent_appointment_overlap()
returns trigger language plpgsql as $$
declare
  new_duration int;
  existing record;
begin
  if new.status = 'cancelado' then return new; end if;
  select duration_minutes into new_duration from public.services where id = new.service_id;
  for existing in
    select a.*, s.duration_minutes from public.appointments a join public.services s on s.id = a.service_id
    where a.id <> coalesce(new.id, gen_random_uuid())
      and a.barber_id = new.barber_id
      and a.appointment_date = new.appointment_date
      and a.status <> 'cancelado'
  loop
    if new.appointment_time < (existing.appointment_time + make_interval(mins => existing.duration_minutes))
       and existing.appointment_time < (new.appointment_time + make_interval(mins => new_duration)) then
      raise exception 'Horário indisponível: existe sobreposição de agendamento';
    end if;
  end loop;
  if exists (
    select 1 from public.blocked_times b
    where b.blocked_date = new.appointment_date
      and (b.barber_id is null or b.barber_id = new.barber_id)
      and new.appointment_time < b.end_time
      and b.start_time < (new.appointment_time + make_interval(mins => new_duration))
  ) then
    raise exception 'Horário bloqueado pelo administrador';
  end if;
  return new;
end;
$$;

drop trigger if exists trg_prevent_appointment_overlap on public.appointments;
create trigger trg_prevent_appointment_overlap before insert or update on public.appointments
for each row execute function public.prevent_appointment_overlap();

alter table public.profiles enable row level security;
alter table public.services enable row level security;
alter table public.barbers enable row level security;
alter table public.appointments enable row level security;
alter table public.site_settings enable row level security;
alter table public.business_hours enable row level security;
alter table public.blocked_times enable row level security;

create policy "profiles own select" on public.profiles for select using (auth.uid() = id or public.is_admin());
create policy "profiles own insert" on public.profiles for insert with check (auth.uid() = id and role = 'client');
create policy "profiles own update safe" on public.profiles for update using (auth.uid() = id or public.is_admin()) with check (public.is_admin() or (auth.uid() = id and role = 'client'));

create policy "services public active" on public.services for select using (active = true or public.is_admin());
create policy "services admin all" on public.services for all using (public.is_admin()) with check (public.is_admin());

create policy "barbers public active" on public.barbers for select using (active = true or public.is_admin());
create policy "barbers admin all" on public.barbers for all using (public.is_admin()) with check (public.is_admin());

create policy "appointments owner select" on public.appointments for select using (client_id = auth.uid() or public.is_admin());
create policy "appointments owner insert" on public.appointments for insert with check (client_id = auth.uid() or public.is_admin());
create policy "appointments owner cancel" on public.appointments for update using (client_id = auth.uid() or public.is_admin()) with check (public.is_admin() or (client_id = auth.uid() and status = 'cancelado'));
create policy "appointments admin delete" on public.appointments for delete using (public.is_admin());

create policy "settings public read" on public.site_settings for select using (true);
create policy "settings admin all" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "hours public read" on public.business_hours for select using (true);
create policy "hours admin all" on public.business_hours for all using (public.is_admin()) with check (public.is_admin());

create policy "blocks public read" on public.blocked_times for select using (true);
create policy "blocks admin all" on public.blocked_times for all using (public.is_admin()) with check (public.is_admin());
