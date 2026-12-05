-- Supabase SQL migration for FLOSS Dental Janakpuri appointment enquiries
create extension if not exists "pgcrypto";

create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique,
  patient_name text not null check (char_length(patient_name) between 2 and 120),
  phone text not null check (char_length(phone) between 8 and 24),
  email text not null check (char_length(email) between 5 and 160),
  clinic_location text not null,
  treatment text not null,
  preferred_date date not null,
  preferred_time text not null,
  message text not null default '',
  status text not null default 'pending' check (status in ('pending', 'contacted', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

alter table public.appointments enable row level security;

-- Deny public reads so patient PII is never exposed anonymously
create policy "Allow anonymous appointment inserts only"
  on public.appointments
  for insert
  to anon
  with check (status = 'pending');

create policy "Authenticated staff can read appointments"
  on public.appointments
  for select
  to authenticated
  using (true);

create policy "Authenticated staff can update appointment status"
  on public.appointments
  for update
  to authenticated
  using (true)
  with check (status in ('pending', 'contacted', 'completed', 'cancelled'));
