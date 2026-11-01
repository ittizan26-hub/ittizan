-- Favorites: an activity, a challenge or a place type the user saved (one per row).
create table public.user_favorites (
  favorite_id integer generated always as identity primary key,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade,
  activity_id integer references public.activities(activity_id),
  challenge_id integer references public.challenges(challenge_id),
  place_key text check (place_key ~ '^pl[0-9]+$'), -- place types live in the app (pl1..pl16)
  created_at timestamptz not null default now(),
  -- exactly one item per row
  constraint user_favorites_one_item check (num_nonnulls(activity_id, challenge_id, place_key) = 1)
);
create unique index user_favorites_activity_uq on public.user_favorites (user_id, activity_id) where activity_id is not null;
create unique index user_favorites_challenge_uq on public.user_favorites (user_id, challenge_id) where challenge_id is not null;
create unique index user_favorites_place_uq on public.user_favorites (user_id, place_key) where place_key is not null;
create index user_favorites_activity_id_idx on public.user_favorites (activity_id);
create index user_favorites_challenge_id_idx on public.user_favorites (challenge_id);

alter table public.user_favorites enable row level security;
create policy "Owner can read own user_favorites" on public.user_favorites
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owner can insert own user_favorites" on public.user_favorites
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Owner can delete own user_favorites" on public.user_favorites
  for delete to authenticated using ((select auth.uid()) = user_id);
