-- Not every Supabase project grants this to the server by default. The other
-- tables do it when they are created, and accounts was the one left out.
grant select, insert, update, delete on table public.accounts to service_role;
