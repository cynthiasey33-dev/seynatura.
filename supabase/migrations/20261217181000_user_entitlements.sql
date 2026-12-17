create table if not exists public.user_entitlements (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null check (plan in ('premium_monthly', 'premium_yearly', 'lifetime')),
  status text not null check (status in ('active', 'trialing', 'past_due', 'canceled', 'inactive')),
  current_period_end timestamptz,
  stripe_customer_id text unique,
  stripe_subscription_id text unique,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint user_entitlements_lifetime_period_check
    check (plan <> 'lifetime' or current_period_end is null)
);

alter table public.user_entitlements enable row level security;
revoke all on public.user_entitlements from anon, authenticated;
grant all on public.user_entitlements to service_role;

drop policy if exists "No direct client access to entitlements" on public.user_entitlements;
create policy "No direct client access to entitlements"
on public.user_entitlements
for all
to anon, authenticated
using (false)
with check (false);

create index if not exists user_entitlements_status_period_idx
  on public.user_entitlements (status, current_period_end);

comment on table public.user_entitlements is
  'Droits Premium Seynatura. Écriture réservée au backend de facturation; aucune lecture directe depuis le navigateur.';
