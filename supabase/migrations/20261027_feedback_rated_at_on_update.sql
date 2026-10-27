-- Keep rated_at current when a user changes their rating (upsert updates the same row).
create function public.touch_rated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.rated_at := now();
  return new;
end;
$$;
revoke execute on function public.touch_rated_at() from public, anon, authenticated;

create trigger recommendation_feedback_touch_rated_at
  before update on public.recommendation_feedback
  for each row execute function public.touch_rated_at();
