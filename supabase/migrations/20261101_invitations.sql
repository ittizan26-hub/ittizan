-- Invitations to a scheduled group activity. The owner shares a link (?invite=<invitation_id>);
-- the invitee opens it without an account and accepts or declines.
create table public.invitations (
  invitation_id uuid primary key default gen_random_uuid(), -- random, generated in the app; it is the secret in the link
  scheduled_id uuid not null references public.scheduled_activities(scheduled_id) on delete cascade,
  user_id uuid not null default auth.uid() references public.profiles(id) on delete cascade, -- who invited
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined', 'cancelled')),
  invitee_name text check (char_length(invitee_name) between 1 and 40), -- optional, typed by the invitee
  responded_at timestamptz,
  created_at timestamptz not null default now()
);
create index invitations_scheduled_id_idx on public.invitations (scheduled_id);
create index invitations_user_id_idx on public.invitations (user_id);

-- the owner creates, reads and cancels their invitations
alter table public.invitations enable row level security;
create policy "Owner can read own invitations" on public.invitations
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Owner can insert own invitations" on public.invitations
  for insert to authenticated with check (
    (select auth.uid()) = user_id
    and exists (select 1 from public.scheduled_activities s
                where s.scheduled_id = invitations.scheduled_id and s.user_id = (select auth.uid()))
  );
create policy "Owner can update own invitations" on public.invitations
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- The invitee has no account, so they reach one invitation only through these two functions,
-- and only by knowing its random id. They see the appointment details and the inviter's name, nothing else.
create function public.get_invitation(p_invitation_id uuid)
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  select jsonb_build_object(
    'status', i.status,
    'invitee_name', i.invitee_name,
    'inviter_name', p.name,
    'title', s.title,
    'description', s.description,
    'scheduled_at', s.scheduled_at,
    'duration_minutes', s.duration_minutes,
    'location_type', s.location_type,
    'location_text', s.location_text,
    'place_name', s.place_name,
    'open', i.status <> 'cancelled' and s.status = 'upcoming'
            and s.scheduled_at + make_interval(mins => s.duration_minutes) > now()
  )
  from public.invitations i
  join public.scheduled_activities s on s.scheduled_id = i.scheduled_id
  join public.profiles p on p.id = i.user_id
  where i.invitation_id = p_invitation_id;
$$;

create function public.respond_invitation(p_invitation_id uuid, p_response text, p_name text default null)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_name text := nullif(left(btrim(coalesce(p_name, '')), 40), '');
begin
  if p_response not in ('accepted', 'declined') then
    raise exception 'Invalid response' using errcode = '22023';
  end if;
  update public.invitations i
     set status = p_response,
         invitee_name = coalesce(v_name, i.invitee_name),
         responded_at = now()
    from public.scheduled_activities s
   where i.invitation_id = p_invitation_id
     and s.scheduled_id = i.scheduled_id
     and i.status <> 'cancelled'
     and s.status = 'upcoming'
     and s.scheduled_at + make_interval(mins => s.duration_minutes) > now();
  return public.get_invitation(p_invitation_id); -- null if the invitation does not exist
end;
$$;

revoke execute on function public.get_invitation(uuid) from public;
revoke execute on function public.respond_invitation(uuid, text, text) from public;
grant execute on function public.get_invitation(uuid) to anon, authenticated;
grant execute on function public.respond_invitation(uuid, text, text) to anon, authenticated;
