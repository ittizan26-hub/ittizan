-- Enable RLS on all tables (SRS 8.1)
alter table public.interests           enable row level security;
alter table public.states              enable row level security;
alter table public.activities          enable row level security;
alter table public.activity_states     enable row level security;
alter table public.challenges          enable row level security;
alter table public.users               enable row level security;
alter table public.user_interests      enable row level security;
alter table public.user_states         enable row level security;
alter table public.suggestion_feedback enable row level security;
alter table public.user_activities     enable row level security;
alter table public.user_challenges     enable row level security;

-- Guest (anon) cannot access any table
revoke all on table
  public.interests, public.states, public.activities, public.activity_states, public.challenges,
  public.users, public.user_interests, public.user_states, public.suggestion_feedback,
  public.user_activities, public.user_challenges
from anon;

-- Reference tables: read-only for registered users; edited from the Supabase dashboard only
revoke all on table
  public.interests, public.states, public.activities, public.activity_states, public.challenges
from authenticated;
grant select on table
  public.interests, public.states, public.activities, public.activity_states, public.challenges
to authenticated;

create policy "Registered users can read interests"       on public.interests       for select to authenticated using (true);
create policy "Registered users can read states"          on public.states          for select to authenticated using (true);
create policy "Registered users can read activities"      on public.activities      for select to authenticated using (true);
create policy "Registered users can read activity_states" on public.activity_states for select to authenticated using (true);
create policy "Registered users can read challenges"      on public.challenges      for select to authenticated using (true);

-- Users: owner can read, insert, update. Deletion happens only through the delete-account Edge Function.
revoke all on table public.users from authenticated;
grant select, insert, update on table public.users to authenticated;

create policy "Owner can read own user row"   on public.users for select to authenticated using ((select auth.uid()) = id);
create policy "Owner can insert own user row" on public.users for insert to authenticated with check ((select auth.uid()) = id);
create policy "Owner can update own user row" on public.users for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- User-owned tables: owner can read, insert, update, delete
revoke all on table
  public.user_interests, public.user_states, public.suggestion_feedback, public.user_activities, public.user_challenges
from authenticated;
grant select, insert, update, delete on table
  public.user_interests, public.user_states, public.suggestion_feedback, public.user_activities, public.user_challenges
to authenticated;

do $$
declare t text;
begin
  foreach t in array array['user_interests','user_states','suggestion_feedback','user_activities','user_challenges'] loop
    execute format('create policy "Owner can read own %1$s"   on public.%1$I for select to authenticated using ((select auth.uid()) = user_id)', t);
    execute format('create policy "Owner can insert own %1$s" on public.%1$I for insert to authenticated with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "Owner can update own %1$s" on public.%1$I for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
    execute format('create policy "Owner can delete own %1$s" on public.%1$I for delete to authenticated using ((select auth.uid()) = user_id)', t);
  end loop;
end $$;
