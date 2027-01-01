-- Run as the project owner, with no client grants. The server checks membership on each request.
begin;
create schema if not exists study_family;
revoke all on schema study_family from public, anon, authenticated;
create table if not exists study_family.households(
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now()
);
create table if not exists study_family.memberships(
 parent_id uuid primary key references auth.users(id) on delete cascade,
 household uuid unique not null references study_family.households(id) on delete cascade,
 change_password boolean not null default true
);
-- One recipient and one learner per household until sharing supports multiple named recipients.
create table if not exists study_family.learners(
 id uuid primary key default gen_random_uuid(),
 household uuid unique not null references study_family.memberships(household) on delete cascade,
 progress jsonb,
 pairing_hash text unique,
 pairing_until timestamptz
);
create table if not exists study_family.sessions(
 token_hash text primary key,
 household uuid not null references study_family.memberships(household) on delete cascade,
 role text not null check(role in ('parent','learner')),
 expires timestamptz not null
);
create unique index if not exists one_paired_device on study_family.sessions(household) where role='learner';
alter table study_family.households enable row level security;
alter table study_family.memberships enable row level security;
alter table study_family.learners enable row level security;
alter table study_family.sessions enable row level security;
revoke all on all tables in schema study_family from public,anon,authenticated;
commit;
