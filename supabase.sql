create table bookings (
  id uuid primary key, created_at timestamptz default now(),
  type text not null, service text not null, name text not null, phone text not null,
  area text, address text, maps text, proof text not null, total int not null, deposit int not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected','cancelled')),
  starts_at timestamp not null, block_start timestamp not null, block_end timestamp not null,
  exclude using gist (tsrange(block_start, block_end) with &&) where (status in ('pending','approved'))
);
alter table bookings enable row level security;
insert into storage.buckets (id, name, public) values ('proofs','proofs',false);
