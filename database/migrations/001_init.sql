-- Run once in the Supabase SQL Editor.
create extension if not exists btree_gist;

create table items (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 80),
  description text not null check (char_length(description) <= 600),
  category text not null,
  location text not null check (char_length(location) <= 60),
  price_ore int not null check (price_ore between 100 and 10000000),
  deposit_ore int not null default 0 check (deposit_ore between 0 and 10000000),
  currency text not null default 'SEK',
  created_at timestamptz not null default now()
);

create table bookings (
  id uuid primary key default gen_random_uuid(),
  item_id uuid not null references items on delete restrict,
  renter_id uuid not null default auth.uid() references auth.users on delete restrict,
  start_date date not null,
  end_date date not null,
  total_ore int not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
  created_at timestamptz not null default now(),
  check (end_date >= start_date and end_date - start_date < 30),
  exclude using gist (item_id with =, daterange(start_date, end_date, '[]') with &&)
    where (status = 'approved')
);
create index on bookings (renter_id);
create index on bookings (item_id);

-- The database sets renter, status and price; browser values are ignored.
create function prepare_booking() returns trigger language plpgsql set search_path = public as $$
declare i items; sub int;
begin
  select * into strict i from items where id = new.item_id;
  if i.owner_id = auth.uid() then raise exception 'You cannot book your own item'; end if;
  if new.start_date < (now() at time zone 'Europe/Stockholm')::date then raise exception 'Start date is in the past'; end if;
  if exists (select 1 from bookings b where b.item_id = new.item_id and b.status = 'approved'
             and daterange(b.start_date, b.end_date, '[]') && daterange(new.start_date, new.end_date, '[]'))
  then raise exception 'Those dates are already booked'; end if;
  sub := (new.end_date - new.start_date + 1) * i.price_ore;
  new.total_ore := sub + round(sub * 0.10) + i.deposit_ore;
  new.renter_id := auth.uid();
  new.status := 'pending';
  return new;
end $$;
create trigger bookings_prepare before insert on bookings for each row execute function prepare_booking();

alter table items enable row level security;
alter table bookings enable row level security;

create policy "anyone reads items" on items for select using (true);
create policy "owner adds items" on items for insert to authenticated with check (owner_id = auth.uid());
create policy "owner edits items" on items for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owner deletes items" on items for delete to authenticated using (owner_id = auth.uid());

create policy "participants read bookings" on bookings for select to authenticated
  using (renter_id = auth.uid() or exists (select 1 from items where items.id = item_id and owner_id = auth.uid()));
create policy "renter requests" on bookings for insert to authenticated with check (renter_id = auth.uid());
