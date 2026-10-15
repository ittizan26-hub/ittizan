-- ===== Reference tables =====
create table public.interests (
  interest_id   int generated always as identity primary key,
  interest_name text not null unique
);

create table public.states (
  state_id   int generated always as identity primary key,
  state_name text not null unique
);

create table public.activities (
  activity_id        int generated always as identity primary key,
  activity_name      text not null,
  interest_id        int  not null references public.interests (interest_id),
  estimated_duration int  not null check (estimated_duration > 0)
);
comment on column public.activities.estimated_duration is 'Estimated duration in minutes';

create table public.activity_states (
  activity_id int not null references public.activities (activity_id) on delete cascade,
  state_id    int not null references public.states (state_id) on delete cascade,
  primary key (activity_id, state_id)
);

create table public.challenges (
  challenge_id          int generated always as identity primary key,
  challenge_name        text not null,
  challenge_description text
);

-- ===== User tables =====
create table public.users (
  id         uuid primary key references auth.users (id) on delete cascade,
  full_name  text,
  created_at timestamptz not null default now()
);

create table public.user_interests (
  user_id     uuid not null default auth.uid() references public.users (id) on delete cascade,
  interest_id int  not null references public.interests (interest_id),
  primary key (user_id, interest_id)
);

create table public.user_states (
  user_state_id int generated always as identity primary key,
  user_id       uuid not null default auth.uid() references public.users (id) on delete cascade,
  state_id      int  not null references public.states (state_id),
  recorded_at   timestamptz not null default now()
);

create table public.suggestion_feedback (
  feedback_id int generated always as identity primary key,
  user_id     uuid not null default auth.uid() references public.users (id) on delete cascade,
  activity_id int  not null references public.activities (activity_id),
  rating      boolean not null,
  rated_at    timestamptz not null default now()
);

create table public.user_activities (
  user_activity_id int generated always as identity primary key,
  user_id          uuid not null default auth.uid() references public.users (id) on delete cascade,
  activity_id      int  not null references public.activities (activity_id),
  status           text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  started_at       timestamptz not null default now(),
  completed_at     timestamptz
);

create table public.user_challenges (
  user_challenge_id int generated always as identity primary key,
  user_id           uuid not null default auth.uid() references public.users (id) on delete cascade,
  challenge_id      int  not null references public.challenges (challenge_id),
  status            text not null default 'in_progress' check (status in ('in_progress', 'completed')),
  started_at        timestamptz not null default now(),
  completed_at      timestamptz
);

-- ===== Indexes on foreign keys =====
create index activities_interest_id_idx          on public.activities (interest_id);
create index activity_states_state_id_idx        on public.activity_states (state_id);
create index user_interests_interest_id_idx      on public.user_interests (interest_id);
create index user_states_user_id_idx             on public.user_states (user_id);
create index user_states_state_id_idx            on public.user_states (state_id);
create index suggestion_feedback_user_id_idx     on public.suggestion_feedback (user_id);
create index suggestion_feedback_activity_id_idx on public.suggestion_feedback (activity_id);
create index user_activities_user_id_idx         on public.user_activities (user_id);
create index user_activities_activity_id_idx     on public.user_activities (activity_id);
create index user_challenges_user_id_idx         on public.user_challenges (user_id);
create index user_challenges_challenge_id_idx    on public.user_challenges (challenge_id);

-- ===== Create the public.users row automatically on sign-up =====
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.users (id, full_name)
  values (new.id, new.raw_user_meta_data ->> 'full_name')
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
