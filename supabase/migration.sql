-- henry-notify DB schema

-- Projects
create table if not exists projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  created_at timestamptz default now()
);
alter table projects enable row level security;
create policy "users manage own projects" on projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "service role full access to projects" on projects for all using (true) with check (true);

-- Announcements
create table if not exists announcements (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects(id) on delete cascade not null,
  title text not null,
  body text not null,
  tag text not null default 'info' check (tag in ('feature', 'fix', 'info')),
  published boolean default false,
  published_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table announcements enable row level security;
create policy "public read published announcements" on announcements for select using (published = true);
create policy "service role full access to announcements" on announcements for all using (true) with check (true);

-- Reads (track which user/visitor read which announcement)
create table if not exists reads (
  id uuid primary key default gen_random_uuid(),
  announcement_id uuid references announcements(id) on delete cascade not null,
  visitor_id text not null,
  read_at timestamptz default now(),
  unique(announcement_id, visitor_id)
);
alter table reads enable row level security;
create policy "service role full access to reads" on reads for all using (true) with check (true);

-- Profiles (billing)
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free',
  stripe_customer_id text,
  created_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "users manage own profile" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "service role full access to profiles" on profiles for all using (true) with check (true);

-- Indexes
create index if not exists idx_announcements_project on announcements(project_id, published, published_at desc);
create index if not exists idx_reads_announcement on reads(announcement_id);
