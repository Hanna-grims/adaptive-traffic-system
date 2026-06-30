-- =============================================================================
-- Adaptive Traffic System — Supabase Database Schema
-- =============================================================================
-- Run this entire script in: Supabase Dashboard → SQL Editor → New query
--
-- NOTE ON USERS:
-- Supabase Auth already manages login credentials in auth.users.
-- We use a `profiles` table (not a separate `users` table) to store name + role
-- for each authenticated user. This is the recommended Supabase pattern.
-- =============================================================================

-- ---------------------------------------------------------------------------
-- 1. Profiles (extends Supabase Auth users)
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null,
  email text not null unique,
  role text not null default 'operator'
    check (role in ('admin', 'operator', 'viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Auto-create a profile row when a new user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'operator')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- 2. Live traffic status (updated by Raspberry Pi, read by mobile app)
-- ---------------------------------------------------------------------------
create table if not exists public.traffic_status (
  id bigint generated always as identity primary key,
  signal text not null default 'red'
    check (signal in ('green', 'yellow', 'red')),
  density text not null default 'low'
    check (density in ('low', 'medium', 'high')),
  queue_length integer not null default 0,
  average_wait numeric(8, 2) not null default 0,
  cars integer not null default 0,
  motorcycles integer not null default 0,
  tricycles integer not null default 0,
  buses integer not null default 0,
  trucks integer not null default 0,
  emergency integer not null default 0,
  remaining_timer integer not null default 0,
  timestamp timestamptz not null default now()
);

-- Seed one row so the dashboard always has data to read
insert into public.traffic_status (
  signal, density, queue_length, average_wait,
  cars, motorcycles, tricycles, buses, trucks, emergency, remaining_timer
)
select 'red', 'low', 0, 0, 0, 0, 0, 0, 0, 0, 30
where not exists (select 1 from public.traffic_status limit 1);

-- ---------------------------------------------------------------------------
-- 3. Vehicle detection logs
-- ---------------------------------------------------------------------------
create table if not exists public.vehicle_logs (
  id bigint generated always as identity primary key,
  vehicle_type text not null
    check (vehicle_type in ('car', 'motorcycle', 'tricycle', 'bus', 'truck', 'emergency')),
  confidence numeric(5, 4) not null default 0,
  lane text,
  timestamp timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 4. Traffic signal change logs
-- ---------------------------------------------------------------------------
create table if not exists public.signal_logs (
  id bigint generated always as identity primary key,
  previous_signal text not null
    check (previous_signal in ('green', 'yellow', 'red')),
  current_signal text not null
    check (current_signal in ('green', 'yellow', 'red')),
  duration integer not null default 0,
  reason text,
  timestamp timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 5. Waiting time logs
-- ---------------------------------------------------------------------------
create table if not exists public.waiting_logs (
  id bigint generated always as identity primary key,
  vehicle_type text not null
    check (vehicle_type in ('car', 'motorcycle', 'tricycle', 'bus', 'truck', 'emergency')),
  arrival_time timestamptz,
  departure_time timestamptz,
  waiting_time numeric(8, 2) not null default 0,
  timestamp timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 6. System event logs
-- ---------------------------------------------------------------------------
create table if not exists public.system_logs (
  id bigint generated always as identity primary key,
  event_type text not null,
  description text,
  timestamp timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 7. Row Level Security (RLS)
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.traffic_status enable row level security;
alter table public.vehicle_logs enable row level security;
alter table public.signal_logs enable row level security;
alter table public.waiting_logs enable row level security;
alter table public.system_logs enable row level security;

-- Profiles: users can read/update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- Authenticated personnel can read all monitoring data
create policy "Authenticated read traffic_status"
  on public.traffic_status for select
  to authenticated
  using (true);

create policy "Authenticated read vehicle_logs"
  on public.vehicle_logs for select
  to authenticated
  using (true);

create policy "Authenticated read signal_logs"
  on public.signal_logs for select
  to authenticated
  using (true);

create policy "Authenticated read waiting_logs"
  on public.waiting_logs for select
  to authenticated
  using (true);

create policy "Authenticated read system_logs"
  on public.system_logs for select
  to authenticated
  using (true);

-- Service role / Raspberry Pi will use the service key for inserts & updates.
-- For development, allow anon read on traffic_status so Phase 1 connection test works
-- BEFORE login is built. Remove or tighten this policy before production.
create policy "Anon read traffic_status for dev"
  on public.traffic_status for select
  to anon
  using (true);

-- ---------------------------------------------------------------------------
-- 8. Enable Realtime (for Live Monitoring in Phase 3)
-- ---------------------------------------------------------------------------
alter publication supabase_realtime add table public.traffic_status;
alter publication supabase_realtime add table public.vehicle_logs;
alter publication supabase_realtime add table public.system_logs;

-- ---------------------------------------------------------------------------
-- 9. Helpful indexes for log queries and analytics
-- ---------------------------------------------------------------------------
create index if not exists idx_vehicle_logs_timestamp on public.vehicle_logs (timestamp desc);
create index if not exists idx_signal_logs_timestamp on public.signal_logs (timestamp desc);
create index if not exists idx_waiting_logs_timestamp on public.waiting_logs (timestamp desc);
create index if not exists idx_system_logs_timestamp on public.system_logs (timestamp desc);
create index if not exists idx_traffic_status_timestamp on public.traffic_status (timestamp desc);
