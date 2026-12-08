-- ─────────────────────────────────────────────────────────────
--  Portfolio schema — run in Supabase → SQL Editor
-- ─────────────────────────────────────────────────────────────
create extension if not exists "pgcrypto";

-- Projects shown in the Show Reel (featured = true) and the Archive
create table if not exists public.projects (
  id           uuid primary key default gen_random_uuid(),
  slug         text unique not null,
  title        text not null,
  tagline      text not null default '',
  description  text not null default '',
  category     text not null check (category in ('platform','website','design')),
  year         int  not null default extract(year from now()),
  role         text not null default '',
  stack        text[] not null default '{}',
  live_url     text,
  image_url    text,
  video_url    text,
  accent       text not null default '#C8FF2E',
  layout       text not null default 'landing' check (layout in ('dashboard','landing','report','mobile','email')),
  featured     boolean not null default false,
  sort_order   int not null default 100,
  published    boolean not null default true,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

-- Contact form submissions
create table if not exists public.inquiries (
  id            uuid primary key default gen_random_uuid(),
  name          text not null,
  email         text not null,
  company       text,
  project_type  text,
  budget        text,
  message       text not null,
  source        text,
  status        text not null default 'new' check (status in ('new','replied','archived')),
  created_at    timestamptz not null default now()
);

create index if not exists inquiries_created_idx on public.inquiries (created_at desc);
create index if not exists projects_order_idx on public.projects (sort_order);

-- keep updated_at fresh
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;
drop trigger if exists projects_touch on public.projects;
create trigger projects_touch before update on public.projects
for each row execute function public.touch_updated_at();

-- ── Row Level Security ──
-- The Next.js server uses the service-role key, which bypasses RLS.
-- These policies only matter if you ever query from the browser with the anon key.
alter table public.projects  enable row level security;
alter table public.inquiries enable row level security;

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select using (published = true);

-- No public policies on inquiries: nobody but the server can read or write them.
