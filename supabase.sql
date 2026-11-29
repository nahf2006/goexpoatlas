-- أطلس المعارض — جداول التسجيلات والحجوزات
-- Expo Atlas — sign-ups and bookings tables
-- شغّل هذا الملف مرة وحدة في: Supabase → SQL Editor → New query → Run

create table if not exists public.signups (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  type        text not null check (type in ('individual','company')),
  name        text not null,
  email       text not null,
  phone       text not null,
  country     text,
  city        text,
  channels    text[],
  interests   int[],
  company     text,
  sector      int,
  website     text,
  goals       text[],
  lang        text
);

create table if not exists public.bookings (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  code        text not null,
  fair        text not null,
  fair_id     text,
  city        text,
  name        text not null,
  email       text not null,
  phone       text not null,
  people      int check (people between 1 and 20),
  day         date,
  lang        text
);

-- الحماية: الزوار يقدرون يضيفون فقط، وما أحد يقدر يقرأ البيانات إلا أنت من لوحة Supabase
-- Security: visitors can only insert; nobody can read rows through the public key
alter table public.signups  enable row level security;
alter table public.bookings enable row level security;

drop policy if exists "visitors can sign up" on public.signups;
create policy "visitors can sign up" on public.signups
  for insert to anon with check (char_length(email) < 200 and char_length(name) < 200);

drop policy if exists "visitors can book" on public.bookings;
create policy "visitors can book" on public.bookings
  for insert to anon with check (char_length(email) < 200 and char_length(name) < 200);
