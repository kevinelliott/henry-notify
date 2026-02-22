-- henry-notify schema

create table projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  name text not null,
  widget_key text unique not null default replace(gen_random_uuid()::text, '-', ''),
  allowed_origins text[] default '{}',
  badge_color text default '#6366f1',
  badge_position text default 'bottom-right',
  created_at timestamptz default now()
);

create table announcements (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects not null,
  user_id uuid references auth.users not null,
  title text not null,
  body text not null,
  category text default 'update',
  status text default 'draft',
  published_at timestamptz,
  scheduled_for timestamptz,
  pin_to_top boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create table reads (
  id uuid primary key default gen_random_uuid(),
  project_id uuid references projects not null,
  announcement_id uuid references announcements not null,
  end_user_id text not null,
  read_at timestamptz default now(),
  unique(announcement_id, end_user_id)
);

create table subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null unique,
  stripe_customer_id text,
  stripe_subscription_id text,
  plan text not null default 'free',
  status text not null default 'active',
  created_at timestamptz default now()
);

-- RLS
alter table projects enable row level security;
alter table announcements enable row level security;
alter table reads enable row level security;
alter table subscriptions enable row level security;

create policy "users own projects" on projects for all using (auth.uid() = user_id);
create policy "users own announcements" on announcements for all using (auth.uid() = user_id);
create policy "service role reads" on reads for all using (true);
create policy "users own subscriptions" on subscriptions for all using (auth.uid() = user_id);
