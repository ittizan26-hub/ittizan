-- Contact details and marketing consent (requested by the association).
-- Following the Saudi Personal Data Protection Law: the phone number is optional, and contact details
-- are used for the association's news and offers only with the user's explicit consent, which they can withdraw.
alter table public.profiles
  add column email text,                                                -- copied from the sign-up account, read-only for the user
  add column phone text check (phone ~ '^\+9665[0-9]{8}$'),             -- optional, Saudi mobile in +9665XXXXXXXX form
  add column marketing_consent boolean not null default false,          -- off unless the user turns it on
  add column marketing_consent_at timestamptz;                          -- when it was given (null when not given)

-- Keep email in sync with the account, and stamp the consent time; the user cannot write these two directly.
create function public.profiles_contact_fields()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  new.email := (select u.email from auth.users u where u.id = new.id);
  if new.marketing_consent and (tg_op = 'INSERT' or not old.marketing_consent) then
    new.marketing_consent_at := now();
  elsif not new.marketing_consent then
    new.marketing_consent_at := null;
  else
    new.marketing_consent_at := old.marketing_consent_at;
  end if;
  return new;
end;
$$;
revoke execute on function public.profiles_contact_fields() from public, anon, authenticated;
create trigger profiles_contact_fields
  before insert or update on public.profiles
  for each row execute function public.profiles_contact_fields();

-- Fill in the email of existing accounts.
update public.profiles p set email = u.email from auth.users u where u.id = p.id;

-- For the association: the list of users who agreed, to export from the dashboard (Table Editor or SQL Editor → CSV).
-- It lives in a separate schema that the app's API does not expose, so no app user can read it.
create schema if not exists admin;
revoke all on schema admin from public, anon, authenticated;
create view admin.marketing_contacts as
  select name, email, phone, marketing_consent_at as consented_at
  from public.profiles
  where marketing_consent
  order by marketing_consent_at;
revoke all on admin.marketing_contacts from public, anon, authenticated;
