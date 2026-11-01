-- Custom activities ("نشاط من اختياري"): activities the user creates for themselves.
create table public.custom_activities (
  custom_activity_id uuid primary key default gen_random_uuid(), -- generated in the app, so it can be used before the save finishes
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  title text not null check (char_length(btrim(title)) between 1 and 60),
  description text check (char_length(description) <= 200),
  category text not null default 'ind' check (category in ('ind', 'soc', 'fam')), -- individual / social / family
  interests text[] not null default '{}',
  duration_minutes integer not null check (duration_minutes between 1 and 480),
  location_type text not null default 'none' check (location_type in ('none', 'near', 'other')),
  location_text text check (char_length(location_text) <= 80),
  participation text not null default 'solo' check (participation in ('solo', 'group')),
  created_at timestamptz not null default now(),
  deleted_at timestamptz -- deleting keeps the row so the user's history still shows its name
);
create index custom_activities_user_id_idx on public.custom_activities (user_id);

-- interests must be known keys (same rule as profiles.interests)
create function public.validate_custom_activity_interests()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select 1 from unnest(new.interests) as k
    where not exists (select 1 from public.interests i where i.interest_key = k)
  ) then
    raise exception 'Unknown interest key in custom_activities.interests' using errcode = '23503';
  end if;
  new.interests := array(select distinct k from unnest(new.interests) as k);
  return new;
end;
$$;
revoke execute on function public.validate_custom_activity_interests() from public, anon, authenticated;
create trigger custom_activities_validate_interests
  before insert or update of interests on public.custom_activities
  for each row execute function public.validate_custom_activity_interests();

alter table public.custom_activities enable row level security;
create policy "Owner can read own custom_activities" on public.custom_activities
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owner can insert own custom_activities" on public.custom_activities
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Owner can update own custom_activities" on public.custom_activities
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- user_activities now records sessions of either a catalog activity or a custom one (exactly one).
alter table public.user_activities
  alter column activity_id drop not null,
  add column custom_activity_id uuid references public.custom_activities(custom_activity_id) on delete cascade,
  add constraint user_activities_one_activity check (num_nonnulls(activity_id, custom_activity_id) = 1);
create index user_activities_custom_activity_id_idx on public.user_activities (custom_activity_id);

-- a session may only point to the user's own custom activity
drop policy "Owner can insert own user_activities" on public.user_activities;
create policy "Owner can insert own user_activities" on public.user_activities
  for insert to authenticated with check (
    (select auth.uid()) = user_id
    and (custom_activity_id is null or exists (
      select 1 from public.custom_activities ca
      where ca.custom_activity_id = user_activities.custom_activity_id and ca.user_id = (select auth.uid())))
  );
drop policy "Owner can update own user_activities" on public.user_activities;
create policy "Owner can update own user_activities" on public.user_activities
  for update to authenticated using ((select auth.uid()) = user_id) with check (
    (select auth.uid()) = user_id
    and (custom_activity_id is null or exists (
      select 1 from public.custom_activities ca
      where ca.custom_activity_id = user_activities.custom_activity_id and ca.user_id = (select auth.uid())))
  );
