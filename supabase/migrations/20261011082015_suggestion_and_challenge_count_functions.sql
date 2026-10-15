-- ===== Additive columns used by the suggestion logic (SRS 4.5: additions only) =====
alter table public.activities add column is_outdoor boolean not null default false;
comment on column public.activities.is_outdoor is 'True when the activity requires leaving home';

alter table public.interests add column interest_key text unique;
alter table public.states    add column state_key    text unique;

update public.interests set interest_key = v.k
from (values ('الرياضة','sports'),('المشي','walking'),('القراءة','reading'),('الفنون','art'),('الأنشطة الاجتماعية','social')) as v(n,k)
where interest_name = v.n;

update public.states set state_key = v.k
from (values ('طفشان','bored'),('أبي أطلع','out'),('عندي وقت فراغ','free'),('أبي نشاط','active')) as v(n,k)
where state_name = v.n;

update public.activities set is_outdoor = true
where activity_name in ('لعب بادل','مشي في الحي','مشي في ممشى أو حديقة','زيارة مكتبة','زيارة معرض فني','قهوة مع صديق','زيارة أحد الأقارب');

-- ===== suggest_activities (SRS 3.4.1) =====
-- Ported from the frontend's pick(): interest +3, state match +2 (bored +1),
-- fits available time +2 / else -2, past completions in the same interest up to +2.
-- Activities the user marked "not interested" are skipped unless fewer than 3 would remain.
-- Runs with the caller's permissions, so RLS limits it to the caller's own records.
create function public.suggest_activities(
  p_state_id          int default null,
  p_available_minutes int default null,
  p_limit             int default 3
)
returns table (
  activity_id        int,
  activity_name      text,
  interest_id        int,
  estimated_duration int,
  is_outdoor         boolean,
  score              numeric
)
language sql
stable
security invoker
set search_path = ''
as $$
  with me as (
    select auth.uid() as uid
  ),
  st as (
    select s.state_key from public.states s where s.state_id = p_state_id
  ),
  disliked as (
    select distinct sf.activity_id as aid
    from public.suggestion_feedback sf
    where sf.user_id = (select uid from me) and sf.rating = false
  ),
  cand as (
    select a.* from public.activities a
    where a.activity_id not in (select aid from disliked)
  ),
  pool as (
    select c.* from cand c where (select count(*) from cand) >= 3
    union all
    select a.* from public.activities a where (select count(*) from cand) < 3
  ),
  hist as (
    select a.interest_id as iid, count(*) as n
    from public.user_activities ua
    join public.activities a on a.activity_id = ua.activity_id
    where ua.user_id = (select uid from me) and ua.status = 'completed'
    group by a.interest_id
  )
  select
    p.activity_id,
    p.activity_name,
    p.interest_id,
    p.estimated_duration,
    p.is_outdoor,
    (
        case when exists (
          select 1 from public.user_interests ui
          where ui.user_id = (select uid from me) and ui.interest_id = p.interest_id
        ) then 3 else 0 end
      + case (select state_key from st)
          when 'out'    then case when p.is_outdoor then 2 else 0 end
          when 'change' then case when p.is_outdoor then 2 else 0 end
          when 'active' then case when i.interest_key in ('sports','walking','outdoor') then 2 else 0 end
          when 'bored'  then 1
          else 0
        end
      + case when p.estimated_duration <= coalesce(p_available_minutes, 30) then 2 else -2 end
      + least(2, coalesce(h.n, 0) * 0.5)
      + ((p.activity_id * 7) % 5) * 0.1
    )::numeric as score
  from pool p
  join public.interests i on i.interest_id = p.interest_id
  left join hist h on h.iid = p.interest_id
  order by score desc, p.activity_id
  limit greatest(1, least(coalesce(p_limit, 3), 20));
$$;

revoke execute on function public.suggest_activities(int, int, int) from public, anon;
grant  execute on function public.suggest_activities(int, int, int) to authenticated;

-- ===== challenge_completion_counts =====
-- Number of distinct users who completed each challenge in the last 7 days.
-- Needs to see every user's rows, so it runs as definer, but returns counts only.
create function public.challenge_completion_counts()
returns table (challenge_id int, completed_count int)
language sql
stable
security definer
set search_path = ''
as $$
  select c.challenge_id, count(distinct uc.user_id)::int
  from public.challenges c
  left join public.user_challenges uc
    on uc.challenge_id = c.challenge_id
   and uc.status = 'completed'
   and uc.completed_at >= now() - interval '7 days'
  group by c.challenge_id
  order by c.challenge_id;
$$;

revoke execute on function public.challenge_completion_counts() from public, anon;
grant  execute on function public.challenge_completion_counts() to authenticated;
