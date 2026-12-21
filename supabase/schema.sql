-- 청첩장 방명록 · 참석 여부 테이블
-- Supabase 대시보드 > SQL Editor 에 전체를 붙여 넣고 Run 을 누르세요. (여러 번 실행해도 안전합니다)

-- ───────────── 방명록 ─────────────
create table if not exists public.guestbook (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 20),
  message text not null check (char_length(btrim(message)) between 1 and 300),
  is_hidden boolean not null default false,  -- true 로 바꾸면 청첩장에서 숨겨집니다
  created_at timestamptz not null default now()
);

create index if not exists guestbook_created_at_idx on public.guestbook (created_at desc);

alter table public.guestbook enable row level security;

-- 방문자(anon)는 숨기지 않은 글 읽기와 새 글 쓰기만 가능. 수정·삭제는 불가.
drop policy if exists "guestbook_read_visible" on public.guestbook;
create policy "guestbook_read_visible" on public.guestbook
  for select to anon, authenticated
  using (not is_hidden);

drop policy if exists "guestbook_insert" on public.guestbook;
create policy "guestbook_insert" on public.guestbook
  for insert to anon, authenticated
  with check (not is_hidden);

-- 열 단위 권한: 방문자는 이름·내용만 쓸 수 있고 id·작성 시각·숨김 여부는 건드릴 수 없습니다.
revoke all on public.guestbook from anon, authenticated;
grant select (id, name, message, created_at) on public.guestbook to anon, authenticated;
grant insert (name, message) on public.guestbook to anon, authenticated;

-- ───────────── 참석 여부 ─────────────
create table if not exists public.rsvp (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 20),
  side text not null check (side in ('groom', 'bride')),
  attending boolean not null,
  guest_count integer not null default 1 check (guest_count between 0 and 20),
  meal text not null default 'undecided' check (meal in ('yes', 'no', 'undecided')),
  created_at timestamptz not null default now()
);

alter table public.rsvp enable row level security;

-- 방문자는 답변을 "보내기만" 할 수 있습니다. 다른 사람의 답변은 읽을 수 없습니다.
-- (select 정책이 없으므로 읽기는 모두 거부됩니다. 결과는 대시보드 Table Editor 에서 확인하세요.)
drop policy if exists "rsvp_insert" on public.rsvp;
create policy "rsvp_insert" on public.rsvp
  for insert to anon, authenticated
  with check (true);

revoke all on public.rsvp from anon, authenticated;
grant insert (name, side, attending, guest_count, meal) on public.rsvp to anon, authenticated;

-- ───────────── 결과 확인용 ─────────────
-- 참석 인원 합계 (SQL Editor 에서 실행):
--   select side, count(*) as 답변수, sum(guest_count) as 참석인원,
--          sum(guest_count) filter (where meal = 'yes') as 식사인원
--   from public.rsvp where attending group by side;
-- 방명록 글 숨기기:
--   update public.guestbook set is_hidden = true where id = '글의 id';
