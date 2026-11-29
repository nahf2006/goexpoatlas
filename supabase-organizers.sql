-- أطلس المعارض — جدول طلبات إضافة المعارض من المنظمين
-- Expo Atlas — exhibition submissions from organizers
-- شغّل هذا الملف مرة وحدة في: Supabase → SQL Editor → New query → Run
-- الطلبات تنحفظ هنا للمراجعة، وبعد ما تتأكد منها تنضاف لملف data.js

create table if not exists public.fair_submissions (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  status        text not null default 'pending' check (status in ('pending','approved','rejected')),
  -- بيانات المعرض
  fair_name     text not null,
  category      int  check (category between 0 and 15),   -- نفس أرقام الأنواع في data.js
  country       text not null,                            -- رمز ISO من حرفين مثل sa
  city          text not null,
  venue         text,
  start_date    date not null,
  end_date      date not null,
  open_hour     int  check (open_hour between 0 and 23),
  hours         text,                                     -- مثل 10:00–18:00
  audience      int  check (audience in (0,1,2)),         -- 0 مختصين، 1 جمهور، 2 الاثنين
  fee           int  check (fee in (0,1,2)),              -- 0 مجاني، 1 مدفوع، 2 مجاني بتسجيل
  website       text not null,
  register_url  text,
  exhibitors    int,
  visitors      int,
  countries     int,
  edition       int,
  description   text,
  -- بيانات المنظم
  org_name      text not null,
  contact_name  text not null,
  contact_email text not null,
  contact_phone text,
  wants_featured boolean default false,                   -- مهتم بالظهور المميز (مدفوع لاحقاً)
  lang          text,
  constraint dates_ok check (end_date >= start_date)
);

-- الحماية: المنظم يقدر يرسل فقط، وما أحد يقرأ الطلبات إلا أنت من لوحة Supabase
alter table public.fair_submissions enable row level security;

drop policy if exists "organizers can submit" on public.fair_submissions;
create policy "organizers can submit" on public.fair_submissions
  for insert to anon with check (
    status = 'pending'
    and char_length(fair_name) < 300
    and char_length(contact_email) < 200
    and char_length(coalesce(description,'')) < 2000
    and website like 'https://%'
  );
