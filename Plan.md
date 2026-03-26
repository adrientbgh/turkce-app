# Plan.md - Development Roadmap

## Phase 1: Foundation (Week 1)
> Monorepo setup, database, auth, basic shells

- [ ] Initialize monorepo with npm workspaces
- [ ] Setup Next.js 14 in `/web-app` with TypeScript, Tailwind, shadcn/ui
- [ ] Setup Expo in `/mobile-app` with TypeScript, NativeWind
- [ ] Setup Supabase project (local dev with Docker)
- [ ] Create database schema (all tables + RLS policies)
- [ ] Setup shared types in `/shared` (auto-generated from Supabase)
- [ ] Implement auth flow (Supabase Auth): teacher login (web), student login (mobile)
- [ ] Web: AppShell with sidebar, basic routing, dark mode toggle
- [ ] Mobile: Tab navigation shell, basic screens

## Phase 2: Lesson System (Week 2)
> The teacher can create and conduct lessons

- [ ] Web: Lesson list page (CRUD)
- [ ] Web: Whiteboard component (rich text editor with TipTap or Slate)
- [ ] Web: Vocabulary highlighting (select text -> add to vocab bank)
- [ ] Web: Grammar annotation system
- [ ] Web: Auto-save to Supabase (debounced)
- [ ] Web: Lesson timer and session management
- [ ] Database: lesson_notes with timestamps
- [ ] Mobile: Lesson summary view (read-only)

## Phase 3: Exercise Engine (Week 3)
> Teacher creates/assigns exercises, student completes them

- [ ] Shared: Exercise type definitions and validation schemas
- [ ] Web: Exercise builder (manual creation for each type)
- [ ] Web: AI exercise generation (Claude API edge function)
- [ ] Web: Exercise assignment flow (select students, set due date)
- [ ] Supabase: Realtime subscription setup
- [ ] Mobile: Exercise inbox with realtime updates
- [ ] Mobile: Exercise runner (MCQ, FillBlank, MatchPairs, Translation, DragReorder)
- [ ] Mobile: Submission flow + immediate feedback
- [ ] Web: Submission review dashboard for teacher

## Phase 4: Vocabulary & Spaced Repetition (Week 4)
> Smart vocabulary learning on mobile

- [ ] Web: Master vocabulary bank (CRUD, bulk import CSV, CEFR filter)
- [ ] Web: Auto-extract vocabulary from lesson notes
- [ ] Mobile: Personal vocab bank (synced from teacher assignments)
- [ ] Mobile: Flashcard deck with flip animation
- [ ] Mobile: SM-2 spaced repetition engine
- [ ] Mobile: Daily review session screen
- [ ] Mobile: Word of the Day feature

## Phase 5: AI Integration (Week 5)
> AI-powered features for both teacher and student

- [ ] Edge function: generate-exercises (from lesson content)
- [ ] Edge function: summarize-lesson (structured summary)
- [ ] Edge function: assess-difficulty (analyze submissions)
- [ ] Web: "Summarize" button on whiteboard sections
- [ ] Web: AI exercise suggestions based on lesson content
- [ ] Mobile: AI-graded free text translation exercises
- [ ] Mobile: Adaptive difficulty (easier/harder based on performance)

## Phase 6: Progress & Gamification (Week 6)
> Student engagement and teacher analytics

- [ ] Mobile: XP system (points per exercise, bonus for streaks)
- [ ] Mobile: Streak tracking (daily activity counter)
- [ ] Mobile: Achievement badges (first exercise, 7-day streak, 100 words, etc.)
- [ ] Mobile: Progress charts (accuracy over time, exercises per week)
- [ ] Mobile: Weak areas identification
- [ ] Web: Student progress dashboard (per-student and aggregate)
- [ ] Web: Exercise analytics (which types are hardest, common mistakes)
- [ ] Push notifications setup (Expo Notifications)

## Phase 7: Polish & Deploy (Week 7)
> Production readiness

- [ ] Web: Command palette (Cmd+K) for quick navigation
- [ ] Web: Keyboard shortcuts throughout
- [ ] Mobile: Offline mode with sync queue
- [ ] Mobile: Haptic feedback everywhere
- [ ] Both: Error handling, loading states, empty states
- [ ] Both: Comprehensive testing
- [ ] Web: Deploy to Vercel
- [ ] Mobile: EAS Build + TestFlight / Play Store internal testing
- [ ] Supabase: Production project + env config
