-- imo: accounts and sync. Run once in the Supabase SQL editor (Database → SQL).
--
-- One row per signed-in user holding the same two blobs the app keeps in
-- localStorage: `state` (settings + learned words, newest device wins) and
-- `progress` (quiz counts, writing, streak days; merged, never overwritten).

create table if not exists public.user_data (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  state      jsonb  not null default '{}'::jsonb,
  progress   jsonb  not null default '{}'::jsonb,
  state_at   bigint not null default 0,          -- ms; when `state` last changed on a device
  updated_at timestamptz not null default now()
);

alter table public.user_data enable row level security;

-- Each person can only see and change their own row.
drop policy if exists "own row: read" on public.user_data;
create policy "own row: read" on public.user_data
  for select to authenticated using (auth.uid() = user_id);

drop policy if exists "own row: insert" on public.user_data;
create policy "own row: insert" on public.user_data
  for insert to authenticated with check (auth.uid() = user_id);

drop policy if exists "own row: update" on public.user_data;
create policy "own row: update" on public.user_data
  for update to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

create or replace function public.touch_user_data() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists user_data_touch on public.user_data;
create trigger user_data_touch before update on public.user_data
  for each row execute function public.touch_user_data();

-- "Delete account" in Settings (the App Store requires one when an app has
-- sign-up). Removes the auth user; their user_data row goes with it.
create or replace function public.delete_my_account() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = auth.uid();
end $$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
