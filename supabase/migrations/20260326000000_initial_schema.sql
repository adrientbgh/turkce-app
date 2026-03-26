-- ============================================================
-- Türkçe App — Initial Schema
-- ============================================================

-- Enable required extensions
create extension if not exists "uuid-ossp";

-- ============================================================
-- PROFILES
-- ============================================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null,
  full_name   text not null,
  role        text not null check (role in ('teacher', 'student')),
  avatar_url  text,
  created_at  timestamptz not null default now()
);

-- Auto-create profile on user signup
create or replace function public.handle_new_user()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    coalesce(new.raw_user_meta_data->>'role', 'student')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================
-- LESSONS
-- ============================================================
create table public.lessons (
  id            uuid primary key default uuid_generate_v4(),
  teacher_id    uuid not null references public.profiles(id) on delete cascade,
  title         text not null,
  description   text,
  scheduled_at  timestamptz,
  status        text not null default 'draft' check (status in ('draft', 'live', 'completed')),
  content_json  jsonb not null default '{"sections": []}'::jsonb,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index lessons_teacher_id_idx on public.lessons(teacher_id);
create index lessons_status_idx on public.lessons(status);

-- Auto-update updated_at
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger lessons_updated_at
  before update on public.lessons
  for each row execute function public.set_updated_at();

-- ============================================================
-- LESSON NOTES
-- ============================================================
create table public.lesson_notes (
  id               uuid primary key default uuid_generate_v4(),
  lesson_id        uuid not null references public.lessons(id) on delete cascade,
  content          text not null,
  timestamp_offset integer, -- seconds from lesson start
  note_type        text not null default 'text' check (note_type in ('text', 'vocabulary', 'grammar')),
  created_at       timestamptz not null default now()
);

create index lesson_notes_lesson_id_idx on public.lesson_notes(lesson_id);

-- ============================================================
-- VOCABULARY
-- ============================================================
create table public.vocabulary (
  id               uuid primary key default uuid_generate_v4(),
  turkish          text not null,
  english          text not null,
  pronunciation    text,
  example_sentence text,
  cefr_level       text not null check (cefr_level in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  topic            text,
  audio_url        text,
  created_at       timestamptz not null default now()
);

create index vocabulary_cefr_idx on public.vocabulary(cefr_level);
create index vocabulary_topic_idx on public.vocabulary(topic);

-- ============================================================
-- EXERCISES
-- ============================================================
create table public.exercises (
  id             uuid primary key default uuid_generate_v4(),
  lesson_id      uuid references public.lessons(id) on delete set null,
  teacher_id     uuid not null references public.profiles(id) on delete cascade,
  type           text not null check (type in ('multiple_choice', 'fill_blank', 'match_pairs', 'translation', 'drag_reorder', 'conjugation', 'listening')),
  title          text not null,
  instructions   text not null default '',
  content_json   jsonb not null default '{}'::jsonb,
  difficulty     integer not null default 1 check (difficulty between 1 and 5),
  auto_generated boolean not null default false,
  created_at     timestamptz not null default now()
);

create index exercises_teacher_id_idx on public.exercises(teacher_id);
create index exercises_lesson_id_idx on public.exercises(lesson_id);
create index exercises_type_idx on public.exercises(type);

-- ============================================================
-- EXERCISE ASSIGNMENTS
-- ============================================================
create table public.exercise_assignments (
  id          uuid primary key default uuid_generate_v4(),
  exercise_id uuid not null references public.exercises(id) on delete cascade,
  student_id  uuid not null references public.profiles(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  due_at      timestamptz,
  status      text not null default 'pending' check (status in ('pending', 'in_progress', 'submitted', 'reviewed')),
  unique (exercise_id, student_id)
);

create index exercise_assignments_student_id_idx on public.exercise_assignments(student_id);
create index exercise_assignments_status_idx on public.exercise_assignments(status);

-- ============================================================
-- EXERCISE SUBMISSIONS
-- ============================================================
create table public.exercise_submissions (
  id            uuid primary key default uuid_generate_v4(),
  assignment_id uuid not null references public.exercise_assignments(id) on delete cascade,
  student_id    uuid not null references public.profiles(id) on delete cascade,
  answers_json  jsonb not null default '{}'::jsonb,
  score         numeric not null default 0,
  max_score     numeric not null default 0,
  feedback      text,
  submitted_at  timestamptz not null default now()
);

create index exercise_submissions_assignment_id_idx on public.exercise_submissions(assignment_id);
create index exercise_submissions_student_id_idx on public.exercise_submissions(student_id);

-- ============================================================
-- STUDENT PROGRESS
-- ============================================================
create table public.student_progress (
  id                  uuid primary key default uuid_generate_v4(),
  student_id          uuid not null unique references public.profiles(id) on delete cascade,
  total_xp            integer not null default 0,
  current_streak      integer not null default 0,
  longest_streak      integer not null default 0,
  exercises_completed integer not null default 0,
  avg_accuracy        numeric not null default 0,
  last_activity_at    timestamptz not null default now()
);

-- Auto-create student_progress row when a student profile is created
create or replace function public.handle_new_student()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.role = 'student' then
    insert into public.student_progress (student_id) values (new.id)
    on conflict (student_id) do nothing;
  end if;
  return new;
end;
$$;

create trigger on_student_profile_created
  after insert on public.profiles
  for each row execute function public.handle_new_student();

-- ============================================================
-- VOCABULARY MASTERY (Spaced Repetition)
-- ============================================================
create table public.vocabulary_mastery (
  id              uuid primary key default uuid_generate_v4(),
  student_id      uuid not null references public.profiles(id) on delete cascade,
  vocabulary_id   uuid not null references public.vocabulary(id) on delete cascade,
  ease_factor     numeric not null default 2.5,      -- SM-2 ease factor
  interval_days   integer not null default 1,        -- days until next review
  repetitions     integer not null default 0,        -- successful repetitions
  next_review_at  timestamptz not null default now(),
  last_reviewed_at timestamptz not null default now(),
  unique (student_id, vocabulary_id)
);

create index vocabulary_mastery_student_id_idx on public.vocabulary_mastery(student_id);
create index vocabulary_mastery_next_review_idx on public.vocabulary_mastery(student_id, next_review_at);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

alter table public.profiles enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_notes enable row level security;
alter table public.vocabulary enable row level security;
alter table public.exercises enable row level security;
alter table public.exercise_assignments enable row level security;
alter table public.exercise_submissions enable row level security;
alter table public.student_progress enable row level security;
alter table public.vocabulary_mastery enable row level security;

-- Helper: current user role
create or replace function public.current_user_role()
returns text language sql stable security definer set search_path = public as $$
  select role from public.profiles where id = auth.uid()
$$;

-- ── PROFILES ──
create policy "Users can read their own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Teachers can read all profiles"
  on public.profiles for select
  using (public.current_user_role() = 'teacher');

create policy "Users can update their own profile"
  on public.profiles for update
  using (auth.uid() = id);

-- ── LESSONS ──
create policy "Teachers can manage their own lessons"
  on public.lessons for all
  using (auth.uid() = teacher_id);

create policy "Students can read live/completed lessons"
  on public.lessons for select
  using (
    public.current_user_role() = 'student'
    and status in ('live', 'completed')
  );

-- ── LESSON NOTES ──
create policy "Teachers can manage notes for their lessons"
  on public.lesson_notes for all
  using (
    exists (
      select 1 from public.lessons
      where lessons.id = lesson_notes.lesson_id
      and lessons.teacher_id = auth.uid()
    )
  );

create policy "Students can read notes for live/completed lessons"
  on public.lesson_notes for select
  using (
    exists (
      select 1 from public.lessons
      where lessons.id = lesson_notes.lesson_id
      and lessons.status in ('live', 'completed')
      and public.current_user_role() = 'student'
    )
  );

-- ── VOCABULARY ──
create policy "Everyone can read vocabulary"
  on public.vocabulary for select
  using (auth.uid() is not null);

create policy "Teachers can manage vocabulary"
  on public.vocabulary for all
  using (public.current_user_role() = 'teacher');

-- ── EXERCISES ──
create policy "Teachers can manage their exercises"
  on public.exercises for all
  using (auth.uid() = teacher_id);

create policy "Students can read assigned exercises"
  on public.exercises for select
  using (
    public.current_user_role() = 'student'
    and exists (
      select 1 from public.exercise_assignments
      where exercise_assignments.exercise_id = exercises.id
      and exercise_assignments.student_id = auth.uid()
    )
  );

-- ── EXERCISE ASSIGNMENTS ──
create policy "Teachers can manage assignments for their exercises"
  on public.exercise_assignments for all
  using (
    exists (
      select 1 from public.exercises
      where exercises.id = exercise_assignments.exercise_id
      and exercises.teacher_id = auth.uid()
    )
  );

create policy "Students can read their own assignments"
  on public.exercise_assignments for select
  using (student_id = auth.uid());

create policy "Students can update their own assignment status"
  on public.exercise_assignments for update
  using (student_id = auth.uid());

-- ── EXERCISE SUBMISSIONS ──
create policy "Students can manage their own submissions"
  on public.exercise_submissions for all
  using (student_id = auth.uid());

create policy "Teachers can read submissions for their exercises"
  on public.exercise_submissions for select
  using (
    exists (
      select 1 from public.exercise_assignments ea
      join public.exercises e on e.id = ea.exercise_id
      where ea.id = exercise_submissions.assignment_id
      and e.teacher_id = auth.uid()
    )
  );

-- ── STUDENT PROGRESS ──
create policy "Students can read and update their own progress"
  on public.student_progress for all
  using (student_id = auth.uid());

create policy "Teachers can read all student progress"
  on public.student_progress for select
  using (public.current_user_role() = 'teacher');

-- ── VOCABULARY MASTERY ──
create policy "Students can manage their own vocabulary mastery"
  on public.vocabulary_mastery for all
  using (student_id = auth.uid());

create policy "Teachers can read all vocabulary mastery"
  on public.vocabulary_mastery for select
  using (public.current_user_role() = 'teacher');

-- ============================================================
-- SEED DATA (for development)
-- ============================================================

insert into public.vocabulary (turkish, english, pronunciation, example_sentence, cefr_level, topic) values
  ('merhaba', 'hello', 'mer-ha-BA', 'Merhaba, nasılsınız?', 'A1', 'greetings'),
  ('günaydın', 'good morning', 'gü-nay-DIN', 'Günaydın! Nasılsın?', 'A1', 'greetings'),
  ('iyi günler', 'good day', 'i-yi gün-LER', 'Iyi günler!', 'A1', 'greetings'),
  ('iyi akşamlar', 'good evening', 'i-yi ak-sham-LAR', 'Iyi akşamlar, hoş geldiniz.', 'A1', 'greetings'),
  ('hoşça kal', 'goodbye', 'hosh-cha KAL', 'Hoşça kal, görüşürüz!', 'A1', 'greetings'),
  ('teşekkür ederim', 'thank you', 'te-shek-kür e-de-RIM', 'Teşekkür ederim, çok naziksiniz.', 'A1', 'politeness'),
  ('lütfen', 'please', 'lüt-FEN', 'Lütfen oturun.', 'A1', 'politeness'),
  ('evet', 'yes', 'e-VET', 'Evet, anlıyorum.', 'A1', 'basics'),
  ('hayır', 'no', 'ha-YIR', 'Hayır, teşekkürler.', 'A1', 'basics'),
  ('bir', 'one', 'BIR', 'Bir çay lütfen.', 'A1', 'numbers'),
  ('iki', 'two', 'i-KI', 'İki kişilik masa, lütfen.', 'A1', 'numbers'),
  ('üç', 'three', 'üch', 'Üç dakika bekleyin.', 'A1', 'numbers');
