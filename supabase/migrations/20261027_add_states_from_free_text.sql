-- The frontend now infers the user's state from free text ("كيف حالك اليوم؟"),
-- which can produce three states that were not in the list.
insert into public.states (state_key, state_name) values
  ('stress', 'متوتر'),
  ('focus',  'أبي أركز'),
  ('calm',   'أبي هدوء')
on conflict (state_key) do nothing;
