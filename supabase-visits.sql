-- أطلس المعارض — عدّاد الزوار
-- Expo Atlas — visit counter
-- شغّل هذا الملف مرة وحدة في: Supabase → SQL Editor → New query → Run
-- يحفظ لكل زيارة: اليوم، الدولة، الصفحة، مصدر الزيارة، ورقم عشوائي للزائر (بدون أي بيانات شخصية)

create table if not exists public.visits (
  id       bigint generated always as identity primary key,
  at       timestamptz not null default now(),
  day      date not null default ((now() at time zone 'Asia/Riyadh')::date),
  country  text,
  path     text,
  ref      text,
  vid      text
);
create index if not exists visits_day_idx on public.visits (day);

alter table public.visits enable row level security;
drop policy if exists "anyone can log a visit" on public.visits;
create policy "anyone can log a visit" on public.visits for insert to anon with check (
  char_length(coalesce(path,'')) <= 300 and char_length(coalesce(ref,'')) <= 300 and char_length(coalesce(vid,'')) <= 40 and char_length(coalesce(country,'')) <= 4
);
grant usage on schema public to anon;
grant insert on public.visits to anon;

-- إحصائيات يوم واحد (أرقام مجمّعة فقط، بدون تفاصيل أي زائر)
create or replace function public.visit_stats(d date)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'day', d,
    'views', (select count(*) from visits where day = d),
    'visitors', (select count(distinct vid) from visits where day = d),
    'countries', coalesce((select json_agg(x) from (select coalesce(country,'??') as country, count(distinct vid) as visitors, count(*) as views from visits where day = d group by 1 order by 2 desc, 3 desc limit 20) x), '[]'::json),
    'pages', coalesce((select json_agg(x) from (select path, count(*) as views from visits where day = d group by 1 order by 2 desc limit 10) x), '[]'::json),
    'sources', coalesce((select json_agg(x) from (select coalesce(nullif(ref,''),'direct') as source, count(distinct vid) as visitors from visits where day = d group by 1 order by 2 desc limit 10) x), '[]'::json),
    'total_all_time', (select count(distinct vid) from visits)
  );
$$;
revoke all on function public.visit_stats(date) from public;
grant execute on function public.visit_stats(date) to anon;
