-- Run once in Supabase SQL Editor after admin-auth.sql.
begin;
create table if not exists public.site_reviews (
 id uuid primary key default gen_random_uuid(),
 display_name text not null check (char_length(btrim(display_name)) between 2 and 60),
 product text not null check (product in ('TV ünitesi','Dolap sistemi','Masa','Sandalye','Konsol','Özel üretim','Diğer')),
 city text not null default '' check (char_length(city)<=60),
 district text not null default '' check (char_length(district)<=60),
 neighborhood text not null default '' check (char_length(neighborhood)<=80),
 rating integer not null check (rating between 1 and 5),
 body text not null check (char_length(btrim(body)) between 10 and 1200),
 published boolean not null default true,
 created_at timestamptz not null default now()
);
alter table public.site_reviews enable row level security;
revoke all on public.site_reviews from public, anon, authenticated;
grant select on public.site_reviews to authenticated;
grant update (published) on public.site_reviews to authenticated;
drop policy if exists site_reviews_admin_read on public.site_reviews;
create policy site_reviews_admin_read on public.site_reviews for select to authenticated using ((select public.is_admin()));
drop policy if exists site_reviews_admin_update on public.site_reviews;
create policy site_reviews_admin_update on public.site_reviews for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create index if not exists site_reviews_public_date on public.site_reviews(published,created_at desc);
create or replace function public.list_site_reviews(p_offset integer default 0)
returns table(id uuid,display_name text,product text,city text,district text,neighborhood text,rating integer,body text,created_at timestamptz)
language sql stable security definer set search_path='' as $$
 select r.id,r.display_name,r.product,r.city,r.district,r.neighborhood,r.rating,r.body,r.created_at from public.site_reviews r
 where r.published order by r.created_at desc,r.id desc limit 30 offset greatest(0,coalesce(p_offset,0));
$$;
create or replace function public.submit_site_review(p_name text,p_product text,p_city text,p_district text,p_neighborhood text,p_rating integer,p_body text)
returns uuid language plpgsql security definer set search_path='' as $$
declare v_id uuid;
begin
 -- Serialize submissions briefly to prevent concurrent exact duplicates.
 perform pg_advisory_xact_lock(820261214);
 if exists(select 1 from public.site_reviews r where r.created_at>now()-interval '10 minutes' and lower(r.display_name)=lower(btrim(p_name)) and r.body=btrim(p_body)) then
   raise exception 'Duplicate review';
 end if;
 insert into public.site_reviews(display_name,product,city,district,neighborhood,rating,body)
 values(btrim(p_name),p_product,btrim(coalesce(p_city,'')),btrim(coalesce(p_district,'')),btrim(coalesce(p_neighborhood,'')),p_rating,btrim(p_body)) returning id into v_id;
 return v_id;
end $$;
revoke all on function public.list_site_reviews(integer),public.submit_site_review(text,text,text,text,text,integer,text) from public,anon,authenticated;
grant execute on function public.list_site_reviews(integer),public.submit_site_review(text,text,text,text,text,integer,text) to anon,authenticated;
commit;
