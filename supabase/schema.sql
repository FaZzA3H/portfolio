create extension if not exists pgcrypto;
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text default 'Project',
  description text default '',
  tech text[] default '{}',
  link text default '',
  image text default '',
  created_at timestamptz default now()
);
alter table public.projects enable row level security;
-- No public policies: the site reads/writes only through Next.js API routes
-- using the Supabase service-role key, which stays server-side.
