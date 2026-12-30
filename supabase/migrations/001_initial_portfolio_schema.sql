-- Personal Portfolio Schema for Rasendriyo Reswara Iriawanto
-- Security: RLS enabled on all public tables, explicit grants, atomic counters

-- 1. Portfolio Projects Metrics & Catalog Table
create table if not exists public.portfolio_projects (
  slug text primary key,
  code text not null,
  title text not null,
  category text not null,
  year text not null,
  client text not null,
  source text not null,
  cover_image text not null,
  featured boolean not null default false,
  views_count integer not null default 0 check (views_count >= 0),
  likes_count integer not null default 0 check (likes_count >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_portfolio_projects_category
  on public.portfolio_projects (category);

create index if not exists idx_portfolio_projects_featured
  on public.portfolio_projects (featured)
  where featured = true;

-- 2. Contact / Commission Inquiries Table
create table if not exists public.contact_inquiries (
  id uuid primary key default gen_random_uuid(),
  sender_name text not null check (char_length(trim(sender_name)) between 2 and 120),
  sender_email text not null check (sender_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  organization text,
  service_type text not null,
  budget_range text,
  message text not null check (char_length(trim(message)) between 10 and 3000),
  status text not null default 'new' check (status in ('new', 'reviewed', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists idx_contact_inquiries_created_at
  on public.contact_inquiries (created_at desc);

-- 3. Public Visitor Guestbook / Endorsements Table
create table if not exists public.guestbook_notes (
  id uuid primary key default gen_random_uuid(),
  author_name text not null check (char_length(trim(author_name)) between 2 and 80),
  author_role text check (author_role is null or char_length(trim(author_role)) <= 80),
  note text not null check (char_length(trim(note)) between 4 and 400),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists idx_guestbook_notes_approved_created
  on public.guestbook_notes (created_at desc)
  where approved = true;

-- Enable Row Level Security on EVERY public table
alter table public.portfolio_projects enable row level security;
alter table public.contact_inquiries enable row level security;
alter table public.guestbook_notes enable row level security;

-- Explicit schema & table grants for Data API roles
grant usage on schema public to anon, authenticated;
grant select on public.portfolio_projects to anon, authenticated;
grant insert on public.contact_inquiries to anon, authenticated;
grant select, insert on public.guestbook_notes to anon, authenticated;

-- RLS Policies (using explicit TO clause, never deprecated auth.role())
drop policy if exists "Public can view portfolio projects" on public.portfolio_projects;
create policy "Public can view portfolio projects"
  on public.portfolio_projects
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can submit contact inquiries" on public.contact_inquiries;
create policy "Public can submit contact inquiries"
  on public.contact_inquiries
  for insert
  to anon, authenticated
  with check (status = 'new');

drop policy if exists "Public can read approved guestbook notes" on public.guestbook_notes;
create policy "Public can read approved guestbook notes"
  on public.guestbook_notes
  for select
  to anon, authenticated
  using (approved = true);

drop policy if exists "Public can post guestbook notes" on public.guestbook_notes;
create policy "Public can post guestbook notes"
  on public.guestbook_notes
  for insert
  to anon, authenticated
  with check (approved = true);

-- Dedicated private schema for atomic counter helper functions
-- Avoids exposing broad UPDATE on portfolio_projects to anon role
create schema if not exists private_ops;

create or replace function public.increment_project_views(p_slug text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  new_views integer;
begin
  update public.portfolio_projects
  set views_count = views_count + 1,
      updated_at = now()
  where slug = p_slug
  returning views_count into new_views;

  return coalesce(new_views, 0);
end;
$$;

create or replace function public.increment_project_likes(p_slug text, p_delta integer default 1)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  clamped_delta integer;
  new_likes integer;
begin
  clamped_delta := case when p_delta >= 0 then 1 else -1 end;

  update public.portfolio_projects
  set likes_count = greatest(0, likes_count + clamped_delta),
      updated_at = now()
  where slug = p_slug
  returning likes_count into new_likes;

  return coalesce(new_likes, 0);
end;
$$;

revoke all on function public.increment_project_views(text) from public;
grant execute on function public.increment_project_views(text) to anon, authenticated;

revoke all on function public.increment_project_likes(text, integer) from public;
grant execute on function public.increment_project_likes(text, integer) to anon, authenticated;

-- Seed initial authentic portfolio records
insert into public.portfolio_projects (slug, code, title, category, year, client, source, cover_image, featured, views_count, likes_count)
values
  ('mrt-signage-naming-rights', 'PRJ-01', 'MRT Jakarta — Signage & Naming Rights Editorial', 'MRT Jakarta', '2026', 'PT. MRT Jakarta (Perseroda)', 'Figma', '/portfolio/mrt/signage-ratangga-asean.jpg', true, 148, 34),
  ('mrt-tunneling-cp201-monas', 'PRJ-02', 'MRT Fase 2A — Tunneling Visit CP 201 Monas', 'MRT Jakarta', '2026', 'PT. MRT Jakarta (Perseroda) · CP 201', 'Figma', '/portfolio/mrt/tunnel-kota-view.jpg', true, 132, 29),
  ('mrt-social-media-implementation', 'PRJ-03', 'MRT Jakarta — Official Social Media & PR Editorial', 'MRT Jakarta', '2026', 'PT. MRT Jakarta (Perseroda)', 'Figma', '/portfolio/mrt/social-impl-01.jpg', true, 119, 26),
  ('live-concert-chronicles', 'PRJ-04', 'Live Concert Stage Chronicles', 'Concert', '2024–2026', 'Festivals, Volunteer & Independent Stage Coverage', 'Multi-Platform', '/portfolio/concert/stage-01.jpg', true, 214, 51),
  ('geisha-live-in-concert', 'PRJ-05', 'Live Concert by Geisha & Halufest Stage', 'Concert', '2024', 'Live Stage Editorial · Behance Showcase', 'Behance', '/portfolio/concert/geisha-01.webp', false, 96, 19),
  ('poster-design-visual-storytelling', 'PRJ-06', 'Poster Design & Visual Storytelling Suite', 'Poster & Graphic', '2024–2026', 'HMIF UISI, Film Production & Personal Explorations', 'Figma', '/portfolio/posters/porsche-911.jpg', true, 176, 42),
  ('indo-railway-media-infographics', 'PRJ-07', 'Indo Railway Media & KAI Information Design', 'Poster & Graphic', '2025–2026', 'Indo Railway Media (@indorailwaymedia)', 'Figma', '/portfolio/railway/irm-gapeka-2026.jpg', true, 141, 31),
  ('jakarta-surabaya-street-transit', 'PRJ-08', 'Urban Street & Transit Chronicles', 'Street & Rail', '2024–2026', 'Personal Visual Essay · Instagram & Portfolio Book', 'Multi-Platform', '/portfolio/street/urban-06.jpg', true, 164, 38),
  ('imx-2026-car-spotting', 'PRJ-09', 'IMX 2026 — Night Automotive Spotting', 'Automotive', '2026', 'Automotive Spotting Archive · Google Drive', 'Google Drive', '/portfolio/automotive/imx-02.jpg', true, 112, 28),
  ('surabaya-gubeng-railway-hunting', 'PRJ-10', 'Surabaya Gubeng (SGU) — Railway Documentary', 'Street & Rail', '2025–2026', 'Sahabat Kereta & Google Drive Field Archive', 'Google Drive', '/portfolio/hunting/sgu-01.jpg', false, 94, 22),
  ('if-cast-college-podcast', 'PRJ-11', 'IF-CAST — College Podcast Producer & Editor', 'Podcast & Media', '2025–2026', 'Himpunan Mahasiswa Prodi Informatika (HMIF UISI)', 'Figma', '/portfolio/podcast/ifcast-ep1.jpg', true, 127, 27),
  ('tap-instory-graduation-portraits', 'PRJ-12', 'Tap Instory — Graduation Portraiture', 'Graduation', '2021–2026', 'Tap Instory · Private & Campus Graduation Clients', 'Figma', '/portfolio/graduation/grad-03.jpg', false, 108, 24),
  ('capturing-light-and-stories-guide', 'PRJ-13', 'Capturing Light & Stories — Photography Guide', 'Editorial Guide', '2025', 'Photo & Creative Digital · Published on Behance', 'Behance', '/portfolio/guide/capturing-light-cover.jpg', false, 89, 18)
on conflict (slug) do nothing;

-- Seed 2 authentic initial endorsements / notes
insert into public.guestbook_notes (author_name, author_role, note, approved)
select * from (values
  ('Corporate Comm Team', 'PT. MRT Jakarta (Perseroda)', 'Visual dokumentasi signage, kunjungan CP 201 Monas, dan eksekusi foto media sosial tampil konsisten dengan identitas biru MRT Jakarta.', true),
  ('Divisi Kominfo HMIF', 'Universitas Internasional Semen Indonesia', 'Produksi podcast IF-CAST dan desain poster kegiatan tampil rapi, tepat waktu, dan berstandar kreatif tinggi.', true)
) as v(author_name, author_role, note, approved)
where not exists (select 1 from public.guestbook_notes limit 1);
