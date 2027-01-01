-- Run after 001. Adds 2 to 3 photos per item. created_at is already the upload date.
alter table items add column image_paths text[] not null default '{}';
-- NOT VALID: old rows without photos are kept; new and edited rows are checked.
alter table items add constraint two_to_three_images check (cardinality(image_paths) between 2 and 3) not valid;

create function check_item() returns trigger language plpgsql set search_path = public as $$
begin
  if exists (select 1 from unnest(new.image_paths) p where p not like auth.uid()::text || '/%')
  then raise exception 'Photos must be your own uploads'; end if;
  if tg_op = 'INSERT' then new.created_at := now(); else new.created_at := old.created_at; end if;
  return new;
end $$;
create trigger items_check before insert or update on items for each row execute function check_item();

-- Listing photos are public. Uploads are limited to the user's own folder.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('item-images', 'item-images', true, 5242880, array['image/jpeg']);
create policy "upload own item images" on storage.objects for insert to authenticated
  with check (bucket_id = 'item-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "see own item images" on storage.objects for select to authenticated
  using (bucket_id = 'item-images' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete own item images" on storage.objects for delete to authenticated
  using (bucket_id = 'item-images' and (storage.foldername(name))[1] = auth.uid()::text);
