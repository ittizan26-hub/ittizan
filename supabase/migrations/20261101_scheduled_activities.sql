-- Scheduled activities: an appointment the user plans for an activity, a challenge, a challenge step or a custom activity.
create table public.scheduled_activities (
  scheduled_id uuid primary key default gen_random_uuid(), -- generated in the app
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  item_type text not null check (item_type in ('act', 'ch', 'cs', 'cu')), -- activity / challenge / challenge step / custom activity
  activity_id integer references public.activities(activity_id),
  challenge_id integer references public.challenges(challenge_id),
  step_index integer check (step_index >= 0),
  custom_activity_id uuid references public.custom_activities(custom_activity_id) on delete cascade,
  -- what was planned (a copy, so the appointment keeps its details even if the source changes)
  title text not null check (char_length(title) between 1 and 200),
  description text check (char_length(description) <= 400),
  category text check (category in ('ind', 'soc', 'fam')),
  interests text[] not null default '{}',
  duration_minutes integer not null check (duration_minutes between 1 and 480),
  location_type text not null default 'none' check (location_type in ('none', 'near', 'other')),
  location_text text check (char_length(location_text) <= 80),
  place_key text check (place_key ~ '^pl[0-9]+$'),            -- the place type chosen for it, if any
  place_name text check (char_length(place_name) <= 200),      -- a specific place picked from the map, if any
  place_lat numeric(8, 5),
  place_lon numeric(8, 5),
  participation text not null default 'solo' check (participation in ('solo', 'group')),
  -- when, and the reminder
  scheduled_at timestamptz not null,
  remind_minutes integer check (remind_minutes in (0, 10, 30, 60)), -- minutes before; null = no reminder
  reminder_fired boolean not null default false,
  snooze_until timestamptz,
  snooze_count integer not null default 0 check (snooze_count >= 0),
  -- outcome
  status text not null default 'upcoming' check (status in ('upcoming', 'done', 'cancelled')),
  actual_minutes integer check (actual_minutes >= 0),
  done_at timestamptz,
  created_at timestamptz not null default now(),
  -- the link must match the type
  constraint scheduled_activities_item check (
    (item_type = 'act' and activity_id is not null and challenge_id is null and custom_activity_id is null)
    or (item_type = 'ch' and challenge_id is not null and activity_id is null and step_index is null and custom_activity_id is null)
    or (item_type = 'cs' and challenge_id is not null and step_index is not null and activity_id is null and custom_activity_id is null)
    or (item_type = 'cu' and activity_id is null and challenge_id is null)
  )
);
create index scheduled_activities_user_id_idx on public.scheduled_activities (user_id);
create index scheduled_activities_activity_id_idx on public.scheduled_activities (activity_id);
create index scheduled_activities_challenge_id_idx on public.scheduled_activities (challenge_id);
create index scheduled_activities_custom_activity_id_idx on public.scheduled_activities (custom_activity_id);

alter table public.scheduled_activities enable row level security;
create policy "Owner can read own scheduled_activities" on public.scheduled_activities
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owner can insert own scheduled_activities" on public.scheduled_activities
  for insert to authenticated with check (
    (select auth.uid()) = user_id
    and (custom_activity_id is null or exists (
      select 1 from public.custom_activities ca
      where ca.custom_activity_id = scheduled_activities.custom_activity_id and ca.user_id = (select auth.uid())))
  );
create policy "Owner can update own scheduled_activities" on public.scheduled_activities
  for update to authenticated using ((select auth.uid()) = user_id) with check (
    (select auth.uid()) = user_id
    and (custom_activity_id is null or exists (
      select 1 from public.custom_activities ca
      where ca.custom_activity_id = scheduled_activities.custom_activity_id and ca.user_id = (select auth.uid())))
  );
create policy "Owner can delete own scheduled_activities" on public.scheduled_activities
  for delete to authenticated using ((select auth.uid()) = user_id);
