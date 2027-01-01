-- One table for the journal. Each row is one scrambled page.
create table public.journal (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id text not null,
  data text not null,
  saved bigint not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, id)
);

-- Lock the table, then let each signed-in person reach only their own rows.
alter table public.journal enable row level security;
revoke all on public.journal from anon, authenticated;
grant select, insert, update on public.journal to authenticated;

create policy "Read my own pages" on public.journal
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Add my own pages" on public.journal
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Change my own pages" on public.journal
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

-- If two devices changed the same page, the newest version wins.
create function public.keep_newest() returns trigger language plpgsql set search_path = '' as $$
begin
  if tg_op = 'UPDATE' and new.saved <= old.saved then return null; end if;
  new.updated_at := clock_timestamp();
  return new;
end $$;

create trigger journal_keep_newest before insert or update on public.journal
  for each row execute function public.keep_newest();
