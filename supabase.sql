create table data_pengguna (
  user_id uuid not null references auth.users on delete cascade,
  kunci text not null,
  isi text not null,
  primary key (user_id, kunci)
);
alter table data_pengguna enable row level security;
create policy "hanya pemilik" on data_pengguna for all to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on data_pengguna to authenticated;
