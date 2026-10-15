insert into public.interests (interest_name) values
  ('الرياضة'), ('المشي'), ('القراءة'), ('الفنون'), ('الأنشطة الاجتماعية');

insert into public.states (state_name) values
  ('طفشان'), ('أبي أطلع'), ('عندي وقت فراغ'), ('أبي نشاط');

insert into public.challenges (challenge_name, challenge_description) values
  ('المشي لمدة 20 دقيقة',            'امشِ 20 دقيقة متواصلة في مكان تحبه.'),
  ('ممارسة هواية',                    'خصّص وقتًا لهواية تحبها بعيدًا عن الأجهزة.'),
  ('تجربة نشاط جديد',                 'جرّب نشاطًا لم تجربه من قبل.'),
  ('وجبة مع العائلة بدون أجهزة',      'تناول وجبة مع عائلتك دون استخدام أي جهاز.'),
  ('التواصل مع شخص مقرب',             'اتصل بشخص مقرب أو زره.');

-- Trial activities (to be reviewed)
with a (activity_name, interest_name, estimated_duration, state_names) as (
  values
    ('لعب بادل',                'الرياضة',             60, array['طفشان','أبي أطلع','أبي نشاط']),
    ('تمارين منزلية خفيفة',     'الرياضة',             20, array['طفشان','عندي وقت فراغ','أبي نشاط']),
    ('مشي في الحي',             'المشي',               20, array['طفشان','عندي وقت فراغ','أبي نشاط']),
    ('مشي في ممشى أو حديقة',    'المشي',               45, array['أبي أطلع','أبي نشاط']),
    ('قراءة فصل من كتاب',       'القراءة',             30, array['طفشان','عندي وقت فراغ']),
    ('زيارة مكتبة',             'القراءة',             60, array['أبي أطلع']),
    ('رسم أو تلوين',            'الفنون',              30, array['طفشان','عندي وقت فراغ']),
    ('زيارة معرض فني',          'الفنون',              90, array['أبي أطلع']),
    ('قهوة مع صديق',            'الأنشطة الاجتماعية',  60, array['طفشان','أبي أطلع']),
    ('زيارة أحد الأقارب',       'الأنشطة الاجتماعية',  90, array['أبي أطلع','عندي وقت فراغ'])
),
ins as (
  insert into public.activities (activity_name, interest_id, estimated_duration)
  select a.activity_name, i.interest_id, a.estimated_duration
  from a join public.interests i on i.interest_name = a.interest_name
  returning activity_id, activity_name
)
insert into public.activity_states (activity_id, state_id)
select ins.activity_id, s.state_id
from ins
join a on a.activity_name = ins.activity_name
join public.states s on s.state_name = any (a.state_names);
