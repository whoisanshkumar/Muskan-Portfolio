-- Muskan Portfolio — validate anonymous contact inserts at the RLS boundary
-- Applied after 20261227000001_harden_public_access.sql.
-- The form remains insert-only for anonymous users: no SELECT, UPDATE, or
-- DELETE policy is granted. These checks mirror lib/validations/contact.ts so
-- direct PostgREST calls cannot bypass the form's basic input limits.

drop policy if exists "anon insert contact_messages" on public.contact_messages;
drop policy if exists "validated insert contact_messages" on public.contact_messages;

create policy "validated insert contact_messages"
  on public.contact_messages for insert
  to anon, authenticated
  with check (
    char_length(btrim(name)) between 2 and 80
    and char_length(btrim(email)) between 3 and 160
    and btrim(email) ~* '^[^@[:space:]]+@[^@[:space:]]+[.][^@[:space:]]+$'
    and char_length(btrim(message)) between 10 and 2000
    and (
      user_agent_hash is null
      or char_length(user_agent_hash) between 1 and 128
    )
  );
