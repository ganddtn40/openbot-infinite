create table if not exists public.feedback (
  id text primary key,
  kind text not null check (kind in ('bug', 'idea')),
  title text not null,
  description text not null,
  contact text not null default '',
  app_version text not null default '',
  platform text not null default '',
  status text not null default 'new' check (status in ('new', 'triaged', 'done', 'rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists feedback_created_at_idx on public.feedback (created_at desc);
create index if not exists feedback_status_idx on public.feedback (status);
create index if not exists feedback_kind_idx on public.feedback (kind);

alter table public.feedback enable row level security;
