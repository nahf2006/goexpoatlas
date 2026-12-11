-- أطلس المعارض — اقتراحات تصحيح معلومات المعارض («أنا المنظّم / صحّح هذه المعلومة»)
-- Expo Atlas — correction suggestions from fair pages
-- شغّل هذا الملف مرة وحدة في: Supabase → SQL Editor → New query → Run
-- الزائر يقدر يرسل فقط. الإيميل (اختياري) ما يطلع لأحد إلا لك من لوحة Supabase،
-- والوكلاء يشوفون الاقتراحات بدون إيميل عن طريق الدالة pending_corrections.

create table if not exists public.fair_corrections (
  id            bigint generated always as identity primary key,
  created_at    timestamptz not null default now(),
  status        text not null default 'pending' check (status in ('pending','done','rejected')),
  fair_slug     text not null,
  field         text not null check (field in ('dates','venue','name','website','figures','status','other')),
  value         text not null,
  source_url    text not null,
  is_organizer  boolean not null default false,
  contact_email text,
  country       text
);

alter table public.fair_corrections enable row level security;
drop policy if exists "anyone can suggest a correction" on public.fair_corrections;
create policy "anyone can suggest a correction" on public.fair_corrections for insert to anon with check (
  status = 'pending'
  and char_length(fair_slug) <= 120
  and char_length(value) between 3 and 1000
  and char_length(source_url) <= 500 and source_url like 'https://%'
  and char_length(coalesce(contact_email,'')) <= 200
  and char_length(coalesce(country,'')) <= 4
);
grant usage on schema public to anon;
grant insert on public.fair_corrections to anon;

-- الاقتراحات المعلّقة لآخر 60 يوم، بدون الإيميل
create or replace function public.pending_corrections()
returns json language sql stable security definer set search_path = public as $$
  select coalesce(json_agg(x order by x.id), '[]'::json) from (
    select id, created_at, fair_slug, field, value, source_url, is_organizer
    from fair_corrections
    where status = 'pending' and created_at > now() - interval '60 days'
    order by id limit 200
  ) x;
$$;
revoke all on function public.pending_corrections() from public;
grant execute on function public.pending_corrections() to anon;
