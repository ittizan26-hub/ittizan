-- rls_auto_enable() is created by Supabase when "Enable automatic RLS" is chosen.
-- It only needs to run as an event trigger, so API roles do not need to call it.
revoke execute on function public.rls_auto_enable() from public, anon, authenticated;
