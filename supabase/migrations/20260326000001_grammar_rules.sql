-- Grammar rules table: stores grammar patterns detected/confirmed during lessons.
-- Accumulates across all lessons, building a complete grammar reference bank.

create table public.grammar_rules (
  id            uuid primary key default gen_random_uuid(),
  lesson_id     uuid references public.lessons(id) on delete set null,
  teacher_id    uuid references public.profiles(id) on delete cascade not null,
  rule_name     text not null,
  explanation   text not null,
  examples_json jsonb not null default '[]',
  cefr_level    text check (cefr_level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  source        text not null default 'auto' check (source in ('auto', 'manual')),
  confirmed     boolean not null default false,
  created_at    timestamptz not null default now()
);

-- Row-level security: teachers manage their own rules
alter table public.grammar_rules enable row level security;

create policy "Teachers can manage their grammar rules"
  on public.grammar_rules
  for all
  using (teacher_id = auth.uid())
  with check (teacher_id = auth.uid());

-- Index for fetching rules by teacher or by lesson
create index grammar_rules_teacher_id_idx on public.grammar_rules (teacher_id);
create index grammar_rules_lesson_id_idx  on public.grammar_rules (lesson_id);
