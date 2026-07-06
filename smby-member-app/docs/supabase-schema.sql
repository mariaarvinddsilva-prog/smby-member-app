-- SMBY Member App starter schema for Supabase
-- Run this in Supabase SQL Editor after creating your project.

create extension if not exists "uuid-ossp";

create table if not exists public.members (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid references auth.users(id) on delete set null,
  member_id text unique,
  name text not null,
  initials text,
  role text not null default 'member' check (role in ('member', 'executive', 'admin')),
  committee text,
  position text,
  blood_group text,
  dob date,
  phone text,
  parish text,
  profession text,
  volunteer_hours integer default 0,
  valid_through text,
  created_at timestamptz default now()
);

create table if not exists public.events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  starts_at timestamptz,
  ends_at timestamptz,
  location text,
  featured boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.attendance (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  event_id uuid references public.events(id) on delete cascade,
  status text not null default 'present' check (status in ('present', 'absent', 'late')),
  marked_at timestamptz default now(),
  marked_by uuid references public.members(id) on delete set null
);

create table if not exists public.notifications (
  id uuid primary key default uuid_generate_v4(),
  member_id uuid references public.members(id) on delete cascade,
  text text not null,
  read boolean default false,
  created_at timestamptz default now()
);

alter table public.members enable row level security;
alter table public.events enable row level security;
alter table public.attendance enable row level security;
alter table public.notifications enable row level security;

create policy "members can read directory"
  on public.members for select
  to authenticated
  using (true);

create policy "events are readable by signed in users"
  on public.events for select
  to authenticated
  using (true);

create policy "members can read own attendance"
  on public.attendance for select
  to authenticated
  using (
    exists (
      select 1 from public.members m
      where m.id = attendance.member_id and m.auth_user_id = auth.uid()
    )
    or exists (
      select 1 from public.members m
      where m.auth_user_id = auth.uid() and m.role in ('executive', 'admin')
    )
  );

create policy "members can read own notifications"
  on public.notifications for select
  to authenticated
  using (
    exists (
      select 1 from public.members m
      where m.id = notifications.member_id and m.auth_user_id = auth.uid()
    )
    or exists (
      select 1 from public.members m
      where m.auth_user_id = auth.uid() and m.role in ('executive', 'admin')
    )
  );
