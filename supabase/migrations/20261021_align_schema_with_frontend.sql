-- Phase 1: align the schema with the frontend's data model (decision 2026-10-20).
-- All user tables are empty at this point, so no user data is affected.
-- Run once in Supabase: SQL Editor > New query > paste > Run.

begin;

-- ===== profiles (was users) =====
alter table public.users rename to profiles;
alter table public.profiles rename column full_name to name;
alter table public.profiles add column gender text check (gender in ('f', 'm', 'none'));
alter table public.profiles add column interests text[] not null default '{}';
comment on column public.profiles.gender is 'Used only to phrase messages (f / m / none). Does not restrict any content.';
comment on column public.profiles.interests is 'Interest keys chosen by the user; each must exist in interests.interest_key';

alter policy "Owner can read own user row"   on public.profiles rename to "Owner can read own profile";
alter policy "Owner can insert own user row" on public.profiles rename to "Owner can insert own profile";
alter policy "Owner can update own user row" on public.profiles rename to "Owner can update own profile";

-- The frontend sends the name as user metadata "name"
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'name', new.raw_user_meta_data ->> 'full_name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

-- Interests are now stored in profiles.interests
drop table public.user_interests;

-- ===== recommendation_feedback (was suggestion_feedback) =====
-- One rating per user and activity, which the user can change (matches the frontend's upsert).
alter table public.suggestion_feedback rename to recommendation_feedback;
alter table public.recommendation_feedback drop column rating;
alter table public.recommendation_feedback add column value text not null check (value in ('up', 'down'));
alter table public.recommendation_feedback
  add constraint recommendation_feedback_user_activity_key unique (user_id, activity_id);

alter policy "Owner can read own suggestion_feedback"   on public.recommendation_feedback rename to "Owner can read own recommendation_feedback";
alter policy "Owner can insert own suggestion_feedback" on public.recommendation_feedback rename to "Owner can insert own recommendation_feedback";
alter policy "Owner can update own suggestion_feedback" on public.recommendation_feedback rename to "Owner can update own recommendation_feedback";
alter policy "Owner can delete own suggestion_feedback" on public.recommendation_feedback rename to "Owner can delete own recommendation_feedback";

-- ===== challenges: extra columns used by the frontend =====
alter table public.challenges add column challenge_key      text unique;
alter table public.challenges add column challenge_type     text not null default 'quick' check (challenge_type in ('quick', 'steps', 'count'));
alter table public.challenges add column is_family          boolean not null default false;
alter table public.challenges add column duration_days      int check (duration_days > 0);
alter table public.challenges add column target_count       int check (target_count > 0);
alter table public.challenges add column commitment_minutes int check (commitment_minutes > 0);

-- ===== Reload reference data from the frontend's lists =====
delete from public.activity_states;
delete from public.activities;
delete from public.challenges;
delete from public.interests;
delete from public.states;

insert into public.interests (interest_key, interest_name) values
  ('sports','رياضة'), ('walking','مشي'), ('reading','قراءة'), ('volunteering','تطوع'),
  ('art','فن'), ('photography','تصوير'), ('coffee','مقاهي'), ('family','عائلي'),
  ('outdoor','أنشطة خارجية'), ('social','فعاليات اجتماعية'), ('learning','تعلّم'),
  ('religious','أنشطة دينية'), ('culture','ثقافة'), ('travel','سفر'),
  ('wellness','استرخاء وهدوء'), ('crafts','حرف يدوية'), ('food','طعام ومشروبات'),
  ('games','ألعاب وتحديات');
alter table public.interests alter column interest_key set not null;

insert into public.states (state_key, state_name) values
  ('bored','طفشان'), ('out','أبي أطلع'), ('free','عندي وقت فراغ'),
  ('active','أبي نشاط'), ('change','أبي أغير جو');
alter table public.states alter column state_key set not null;

-- Activity ids match the frontend's ids
insert into public.activities (activity_id, activity_name, interest_id, estimated_duration, is_outdoor)
overriding system value
select v.id, v.name, i.interest_id, v.mins, v.outdoor
from (values
  (1,'امشِ 20 دقيقة في ممشى قريب','walking',20,true),
  (2,'جرّب ملعب بادل قريب منك','sports',45,true),
  (3,'اقرأ 10 صفحات من كتاب','reading',15,false),
  (4,'التقط 5 صور لشيء جميل في حيّك','photography',30,true),
  (5,'اشرب قهوة مختصة مع صديق','coffee',40,false),
  (6,'ارسم أو لوّن لمدة 20 دقيقة','art',20,false),
  (7,'وجبة عائلية بدون جوالات','family',40,false),
  (8,'زر معلماً ثقافياً أو متحفاً','culture',90,true),
  (9,'شارك في مبادرة تطوعية','volunteering',120,true),
  (10,'تعلّم مهارة جديدة 15 دقيقة','learning',15,false),
  (11,'اتصل بشخص تحبه وسلّم عليه','social',10,false),
  (12,'نزهة عائلية على الواجهة البحرية','outdoor',90,true),
  (13,'ورد هادئ أو تلاوة 15 دقيقة','religious',15,false),
  (14,'خطّط لرحلة قصيرة نهاية الأسبوع','travel',30,false),
  (15,'تمارين تنفس عميق 5 دقايق','wellness',5,false),
  (16,'جلسة هدوء بدون جوال 15 دقيقة','wellness',15,false),
  (17,'لعبة جماعية مع العائلة','family',40,false),
  (18,'زيارة حديقة قريبة مع العائلة','outdoor',60,true),
  (19,'اصنع شي بيدك 20 دقيقة','art',20,false),
  (20,'جلسة مذاكرة 25 دقيقة بدون جوال','learning',25,false),
  (21,'فعالية عائلية قريبة','family',90,true),
  (22,'مكان هادي: مكتبة أو مقهى هادي','reading',45,false),
  (23,'اصنع مشروباً جديداً من مكونات البيت','food',15,false),
  (24,'مهمة تصوير: ثلاث أشياء غير متوقعة','photography',20,true),
  (25,'خربشة بكلمة عشوائية','art',10,false),
  (26,'رسالة شكر بخط اليد','social',10,false),
  (27,'اصنع علامة كتاب أو بطاقة','crafts',20,false),
  (28,'جرّب وصفة بدون جوال','food',30,false),
  (29,'جلسة ورق أو ألعاب لوحية','games',45,false),
  (30,'ألوان مائية لعشرين دقيقة','art',20,false),
  (31,'مسابقة معلومات عائلية','family',25,false),
  (32,'طبخ مع العائلة','family',40,false),
  (33,'نزهة غروب مع قهوة','outdoor',40,true),
  (34,'اكتشف شارعاً لم تمشِ فيه من قبل','walking',30,true),
  (35,'قصة بخمس لقطات','photography',25,true),
  (36,'مبادئ الخط العربي لـ 15 دقيقة','art',15,false),
  (37,'أوريغامي بسيط','crafts',15,false),
  (38,'مغامرة مشي عشوائية','walking',20,true),
  (39,'مهمة اللون الواحد','photography',15,true),
  (40,'رسالة صوتية لمن تحب','social',10,false),
  (41,'بطاقة مفاجأة: ارسم بعينين مغمضتين','art',10,false),
  (42,'طبخة من بلد جديد','food',45,false),
  (43,'مشي الغروب وصيد الظلال','walking',25,true),
  (44,'ليلة ألعاب لوحية','games',40,false),
  (45,'جرّب ورشة اليوم','crafts',60,true),
  (46,'رسالة لنفسك بعد سنة','learning',15,false),
  (47,'اكتشاف حيّ جديد','travel',60,true),
  (48,'ركن هدوء بأصوات الطبيعة','wellness',10,false)
) as v(id, name, ikey, mins, outdoor)
join public.interests i on i.interest_key = v.ikey;

select setval(pg_get_serial_sequence('public.activities', 'activity_id'), (select max(activity_id) from public.activities));

insert into public.challenges (challenge_key, challenge_name, challenge_type, is_family, duration_days, target_count, commitment_minutes) values
  ('c1','امشِ 20 دقيقة','quick',false,null,null,20),
  ('c2','اقرأ 10 صفحات','quick',false,null,null,15),
  ('c3','وجبة عائلية بدون جوالات','quick',true,null,null,30),
  ('c4','جرّب هواية جديدة','quick',false,null,null,20),
  ('c5','تواصل مع شخص تحبه','quick',false,null,null,10),
  ('c6','لعبة جماعية مع العائلة','quick',true,null,null,30),
  ('k1','مغامرة الأيام الخمسة','steps',false,5,null,80),
  ('k2','أسبوع الهواية','steps',false,7,null,105),
  ('k3','أسبوع العائلة','steps',true,7,null,85),
  ('k4','مهمة الصور الخمس','steps',false,5,null,50),
  ('k5','أسبوع التواصل','steps',false,7,null,50),
  ('k6','رحلة الهدوء','steps',false,7,null,50),
  ('k7','عادة هواية خلال 14 يومًا','count',false,14,10,150),
  ('k8','30 يومًا من التوازن','count',false,30,20,200),
  ('k9','هدف أسبوعي لمدة 3 أسابيع','count',false,21,9,90),
  ('k10','مشروع إبداعي بمحطات','steps',false,21,null,95),
  ('k11','تحدي العائلة 14 يومًا','count',true,14,6,120);
alter table public.challenges alter column challenge_key set not null;

-- ===== Validate profiles.interests against the interests table =====
create function public.validate_profile_interests()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if exists (
    select 1 from unnest(new.interests) as k
    where not exists (select 1 from public.interests i where i.interest_key = k)
  ) then
    raise exception 'Unknown interest key in profiles.interests' using errcode = '23503';
  end if;
  new.interests := array(select distinct k from unnest(new.interests) as k);
  return new;
end;
$$;
revoke execute on function public.validate_profile_interests() from public, anon, authenticated;

create trigger profiles_validate_interests
  before insert or update of interests on public.profiles
  for each row execute function public.validate_profile_interests();

-- ===== suggest_activities: read interests from profiles, dislikes from recommendation_feedback =====
create or replace function public.suggest_activities(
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
    select p.interests from public.profiles p where p.id = auth.uid()
  ),
  st as (
    select s.state_key from public.states s where s.state_id = p_state_id
  ),
  disliked as (
    select distinct rf.activity_id as aid
    from public.recommendation_feedback rf
    where rf.user_id = auth.uid() and rf.value = 'down'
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
    where ua.user_id = auth.uid() and ua.status = 'completed'
    group by a.interest_id
  )
  select
    p.activity_id,
    p.activity_name,
    p.interest_id,
    p.estimated_duration,
    p.is_outdoor,
    (
        case when i.interest_key = any (coalesce((select interests from me), '{}')) then 3 else 0 end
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

-- ===== challenge_completion_counts: also return the frontend's challenge key =====
drop function public.challenge_completion_counts();
create function public.challenge_completion_counts()
returns table (challenge_id int, challenge_key text, completed_count int)
language sql
stable
security definer
set search_path = ''
as $$
  select c.challenge_id, c.challenge_key, count(distinct uc.user_id)::int
  from public.challenges c
  left join public.user_challenges uc
    on uc.challenge_id = c.challenge_id
   and uc.status = 'completed'
   and uc.completed_at >= now() - interval '7 days'
  group by c.challenge_id, c.challenge_key
  order by c.challenge_id;
$$;
revoke execute on function public.challenge_completion_counts() from public, anon;
grant  execute on function public.challenge_completion_counts() to authenticated;

commit;
