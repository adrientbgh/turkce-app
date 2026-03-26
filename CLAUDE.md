# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Türkçe App - Turkish Language Learning Platform

## Project Overview

A full-stack Turkish language learning platform with two connected interfaces:
- **Web App** (`/web-app`): Desktop-first teacher dashboard for conducting live lessons, writing notes on a whiteboard, generating AI exercises, tracking student progress
- **Mobile App** (`/mobile-app`): Student-facing React Native (Expo) app for receiving exercises, learning vocabulary, spaced repetition, and progress tracking

Both apps share a Supabase backend (auth, database, realtime sync) and common types in `/shared`.

## Architecture

```
turkce-app/
├── CLAUDE.md              # You are here
├── Plan.md                # Development roadmap
├── web-app/               # Next.js 14 (App Router) teacher dashboard
│   ├── CLAUDE.md          # Web-specific instructions
│   └── ...
├── mobile-app/            # React Native (Expo) student app
│   ├── CLAUDE.md          # Mobile-specific instructions
│   └── ...
├── shared/                # Shared TS types, constants, API helpers
├── supabase/              # Migrations, edge functions, seed data
├── docs/                  # Specs, wireframes
└── .claude/commands/      # Custom slash commands
```

## Tech Stack

| Layer         | Technology                                         |
|---------------|----------------------------------------------------|
| Web Frontend  | Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui   |
| Mobile        | React Native (Expo SDK 52+), TypeScript, NativeWind |
| Backend       | Supabase (PostgreSQL, Auth, Realtime, Edge Funcs)   |
| AI            | Anthropic Claude API via Supabase Edge Functions    |
| State (web)   | Zustand + TanStack Query                           |
| State (mobile)| Zustand + TanStack Query                           |
| Realtime      | Supabase Realtime (exercise push, live sync)        |
| Deploy        | Vercel (web), Expo EAS (mobile)                     |

## Terminology

- **Lesson Session**: Live teaching session. Teacher writes on the whiteboard, types vocab, explains grammar. Stored as structured JSON with timestamps.
- **Whiteboard**: Main teaching canvas in the web app. Rich text, vocab highlighting, grammar annotations.
- **Exercise**: Task assigned by teacher or AI-generated. Types: vocabulary matching, fill-in-the-blank, conjugation drill, translation, listening comprehension, sentence reordering.
- **Vocabulary Card**: Word/phrase with Turkish text, English translation, pronunciation, example sentence, CEFR level (A1 to C2), and topic tag.
- **Lesson Summary**: AI-generated synthesis of a lesson: key vocabulary, grammar points, and suggested exercises.
- **Student Progress**: Per-student tracking: exercise completion rate, accuracy, vocabulary mastery (spaced repetition), identified weak areas.
- **Spaced Repetition**: SM-2 algorithm for vocabulary review scheduling on mobile.

## Bootstrap

The monorepo scaffold must be initialized before anything else:

```bash
chmod +x setup.sh && ./setup.sh   # Creates package.json, shared/, etc.
npm install                        # Install all workspaces
```

## Commands

```bash
# Root
npm run dev               # Start web app (localhost:3000)
npm run dev:mobile        # Start Expo dev server
npm run typecheck         # TS check all packages
npm run lint              # ESLint all packages
npm run test              # Run all tests

# Web
cd web-app && npm run dev          # localhost:3000
cd web-app && npm run build        # Production build
cd web-app && npm run test         # Vitest (all)
cd web-app && npm run test -- --run src/path/to/file.test.ts  # Single test file

# Mobile
cd mobile-app && npx expo start   # Expo dev server

# Supabase
npx supabase start                 # Local Supabase (needs Docker)
npx supabase db reset              # Reset DB with migrations + seed
npx supabase gen types typescript --local > shared/types/database.ts
```

## Code Standards

- TypeScript strict mode, zero `any`
- Functional components only
- async/await, no .then() chains
- All DB calls through shared Supabase client (`/shared/lib/supabase.ts`); import via `@turkce/shared`
- Tailwind CSS for web, NativeWind for mobile
- shadcn/ui for web components (don't reinvent what exists)
- Named exports preferred over default exports
- Files: `kebab-case.ts` for utils, `PascalCase.tsx` for components
- DB columns: `snake_case`
- Components max ~150 lines, extract logic into hooks
- French comments are fine

## Database Schema (key tables)

- `profiles` (id, email, full_name, role: 'teacher'|'student', avatar_url, created_at)
- `lessons` (id, teacher_id, title, scheduled_at, status: 'draft'|'live'|'completed', content_json)
- `lesson_notes` (id, lesson_id, content, timestamp_offset, note_type: 'text'|'vocabulary'|'grammar')
- `vocabulary` (id, turkish, english, pronunciation, example_sentence, cefr_level, topic, audio_url)
- `exercises` (id, lesson_id, teacher_id, type, title, content_json, difficulty, auto_generated)
- `exercise_assignments` (id, exercise_id, student_id, assigned_at, due_at, status)
- `exercise_submissions` (id, assignment_id, student_id, answers_json, score, submitted_at)
- `student_progress` (id, student_id, total_xp, current_streak, exercises_completed, avg_accuracy)
- `vocabulary_mastery` (id, student_id, vocabulary_id, ease_factor, interval_days, next_review_at)

## AI Integration

- Edge function `generate-exercises`: takes lesson content, generates exercises with Claude
- Edge function `summarize-lesson`: takes lesson notes, produces structured summary
- Edge function `assess-difficulty`: analyzes student submissions, recommends next difficulty
- Use model `claude-sonnet-4-20250514` for cost efficiency
- System prompts in `/supabase/functions/_shared/prompts/`

## Design System

**Read `/docs/DESIGN_SYSTEM.md` before building ANY UI component.** It contains the complete visual language.

Summary:
- **Web (Teacher)**: "Atelier Moderne v2" - 3-column workspace (52px dark rail + 240px panel + workspace). Bauhaus/industrial. DM Sans + JetBrains Mono. Warm concrete grays, vermilion accents. Zero border-radius on nav elements. NOT a SaaS dashboard.
- **Mobile (Student)**: "Zen Garden" - Calm pastels. System fonts, warm paper tones, sage green primary, soft 12-20px corners, no hard borders. Peaceful, focused, gentle.
- **Tailwind is the tool, NOT the look.** Extend tailwind.config.ts with the custom color palettes (concrete, vermilion, bauhaus, mustard for web / paper, sage, terra, lavender, gold for mobile). Never use default Tailwind grays or blues.
- **Anti-pattern: anything that looks like a generic Tailwind/AI template.** No blue-on-white, no purple gradients, no classic sidebar+stats SaaS layout.

## Testing

### Unit tests
- Web: Vitest + React Testing Library
- Mobile: Jest + React Native Testing Library
- Run `npm run test` from root

### Browser testing (Playwright MCP)
- Playwright MCP server is configured in `.mcp.json`
- Use `/test-ui [page]` to have Claude test any page with a real browser
- Use `/generate-test [flow description]` to auto-generate Playwright test files
- E2E tests go in `web-app/tests/e2e/`
- Always test Turkish character rendering, responsive layouts (1440/1024/768), and dark mode

## Custom Slash Commands

| Command            | What it does                                               |
|--------------------|------------------------------------------------------------|
| `/feature X`       | Scaffold a full feature across web + mobile + DB           |
| `/exercise-type X` | Add a new exercise type (web builder + mobile runner)      |
| `/migration X`     | Create a Supabase migration                                |
| `/status`          | Check project state (types, lint, tests, plan progress)    |
| `/improve-prompt X`| Review and improve an AI edge function prompt              |
| `/test-ui X`       | Test a page with Playwright (real browser)                 |
| `/generate-test X` | Generate a Playwright test file from a flow description    |

## MCP Servers

Configured in `.mcp.json`:
- **playwright**: `@playwright/mcp@latest` - browser automation for testing. Use "playwright MCP" when asking Claude to test UI.

## Permissions

All permissions are auto-accepted in `.claude/settings.json`:
- `Bash(*)` - all shell commands
- `Read(*)` - all file reads
- `Write(*)` - all file writes
- `Edit(*)` - all file edits
- `mcp__playwright__*` - all Playwright MCP tools

No manual approval needed. Claude Code will execute everything directly.

## Critical Rules

- Web app is DESKTOP-FIRST. Full-width layouts, sidebar nav, spacious. Never a narrow centered column.
- Realtime sync is essential: teacher assigns exercise -> appears on student phone in seconds.
- Turkish special characters (ç, ğ, ı, ö, ş, ü, İ) must work correctly everywhere.
- Teacher UI = professional tool (think Notion/Linear). Student UI = engaging app (think Duolingo).
