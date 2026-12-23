-- SISU shared campaign persistence starter schema
create table if not exists public.campaign_state (
  campaign_id text primary key,
  day integer not null default 1,
  campaign_date text not null default '23 DEC 2026',
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.campaign_decisions (
  id bigint generated always as identity primary key,
  campaign_id text not null references public.campaign_state(campaign_id) on delete cascade,
  report_id text not null,
  decision jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.campaign_state enable row level security;
alter table public.campaign_decisions enable row level security;
-- Prototype read policies only. Before enabling writes, create authenticated-user policies
-- and an auth model appropriate to the campaign owner. Do not expose service_role credentials.
create policy "campaign state readable" on public.campaign_state for select using (true);
create policy "campaign decisions readable" on public.campaign_decisions for select using (true);
