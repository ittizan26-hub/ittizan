-- Challenges and statistics: store what the frontend tracked only on the device.

-- 1) Minutes spent on each activity (set when the session is saved, complete or partial).
alter table public.user_activities
  add column minutes integer check (minutes >= 0);

-- 2) Long challenges can be paused or left, and resumed later.
alter table public.user_challenges
  drop constraint user_challenges_status_check,
  add constraint user_challenges_status_check
    check (status in ('in_progress', 'paused', 'left', 'completed')),
  add column paused_ms bigint not null default 0 check (paused_ms >= 0), -- total paused time (extends the challenge end date)
  add column stopped_at timestamptz;                                     -- when it was paused or left

-- 3) Every bit of progress inside a challenge:
--    a quick-challenge session, a long-challenge step, or an activity that counted toward a long challenge.
create table public.user_challenge_logs (
  log_id integer generated always as identity primary key,
  user_challenge_id integer not null references public.user_challenges(user_challenge_id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  source text not null,          -- 'session' (quick challenge), 's<n>' (long-challenge step session), 'act<id>' / 'cu<id>' (activity)
  step_index integer check (step_index >= 0), -- the long-challenge step this completed, if any
  minutes integer not null default 0 check (minutes >= 0),
  logged_at timestamptz not null default now()
);
create index user_challenge_logs_user_challenge_id_idx on public.user_challenge_logs (user_challenge_id);
create index user_challenge_logs_user_id_idx on public.user_challenge_logs (user_id);

alter table public.user_challenge_logs enable row level security;
create policy "Owner can read own user_challenge_logs" on public.user_challenge_logs
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owner can insert own user_challenge_logs" on public.user_challenge_logs
  for insert to authenticated with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.user_challenges uc
                where uc.user_challenge_id = user_challenge_logs.user_challenge_id
                  and uc.user_id = (select auth.uid()))
  );
create policy "Owner can delete own user_challenge_logs" on public.user_challenge_logs
  for delete to authenticated using ((select auth.uid()) = user_id);

-- 4) Focus sessions (they count toward achievements and the "first focus session" badge).
create table public.focus_sessions (
  focus_session_id integer generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  minutes integer not null check (minutes > 0),
  completed_at timestamptz not null default now()
);
create index focus_sessions_user_id_idx on public.focus_sessions (user_id);

alter table public.focus_sessions enable row level security;
create policy "Owner can read own focus_sessions" on public.focus_sessions
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owner can insert own focus_sessions" on public.focus_sessions
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Owner can delete own focus_sessions" on public.focus_sessions
  for delete to authenticated using ((select auth.uid()) = user_id);
