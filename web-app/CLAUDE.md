# Web App - Teacher Dashboard

Next.js 14+ App Router application. Desktop-first professional teaching tool.

## Design

**Full design spec: `/docs/DESIGN_SYSTEM.md` (section "WEB APP DESIGN SYSTEM Atelier Moderne v2")**

### Navigation: Horizontal top bar (48px)
- White background, 1px bottom border `concrete-200`
- **Left**: "Türkçe" logo in Syne bold, links to dashboard
- **Center**: Text links (Lessons, Exercises, Students, Vocabulary, Grammar) in DM Sans 13px — `concrete-500` default, `concrete-900` + 2px `vermilion-500` underline when active
- **Right**: Session timer (JetBrains Mono), Share button, Assign exercises button (vermilion primary), user avatar
- On lesson pages: show lesson title + LIVE badge inline between logo and spacer

### Main layout (lesson view)
- Full-width canvas whiteboard (`flex-1`, white bg, auto-growing content area, parent scrolls)
- Right side panel (300px, `concrete-50` bg, 1px left border `concrete-200`)
- **No left sidebar. No icon rail. No floating elements** (except the formatting toolbar at the bottom of the whiteboard).

### Side panel — 3 tabs

**Tab 1 — Vocabulary**
- Auto-detected from whiteboard text + manual add
- Unconfirmed (auto-detected) items: `mustard-50` bg, `mustard-200` border, confirm ✓ / dismiss ✗
- Confirmed items: white bg, `concrete-100` border. Turkish word in `mustard-100/800`, English below, CEFR badge
- "Add manually" button at bottom
- Saved to Supabase `vocabulary` table; accumulates across lessons

**Tab 2 — Grammar**
- Auto-detected grammar patterns from whiteboard
- Rule name in `bauhaus-100/700`, explanation, examples list
- Confirm/dismiss for auto-detected items
- Saved to `grammar_rules` table; accumulates across lessons

**Tab 3 — AI Assistant**
- Full chat interface inside the tab
- Teacher messages: right-aligned, `concrete-100` bg, `concrete-800` text
- AI responses: left-aligned, white bg with `vermilion-50` tint, 2px `vermilion-200` left border, small "AI" badge (10px, `vermilion-400`)
- Structured content responses (exercises, summaries, whiteboard text): show a rich preview with two buttons:
  - **"Add to whiteboard"**: `vermilion-500` primary button — inserts an AI block into the whiteboard
  - **"Dismiss"**: ghost button — hides the preview without inserting
- Input textarea at bottom, Enter to send

### AI block styling (whiteboard, after "Add to whiteboard")
- 2px left border `vermilion-200`
- Background: `vermilion-50`
- Small "AI" label top-right: `vermilion-400`, 10px JetBrains Mono
- `contenteditable` — fully editable by teacher after insertion
- Dismiss "✕" button top-right to remove the block

### Whiteboard requirements
- Auto-growing textarea or contenteditable div — NOT fixed height
- Must handle 100+ lines of notes without overflow or scrolling within the area
- Parent container scrolls, content grows naturally
- Feels like writing in Notion or Google Docs
- AI blocks appear inline in the writing area as styled sections

### Visual identity
- Font: DM Sans (display + body), JetBrains Mono (timestamps, grammar annotations, numbers, timer)
- Colors: warm concrete grays (NOT blue-gray), `vermilion-500` primary, `bauhaus-500` for grammar/links, mustard for vocab highlights
- Vocab highlights (inline in whiteboard): `mustard-100` bg, `mustard-800` text, 2px bottom border `mustard-400`, hover `mustard-200`
- Grammar annotations (inline): `bauhaus-100` bg, `bauhaus-800` text, JetBrains Mono 13px
- ALL navigation elements have ZERO border-radius (top nav links, toolbar buttons, status badges)
- Only badges (4px) and cards on other pages (6-8px max) get rounded corners
- Page bg: `concrete-50`. Whiteboard: pure white. Top nav: white.
- Shadows: almost none. Only `card-hover` at 0.04 opacity. No drop-shadows.
- Animations: minimal, functional only. 150ms ease-out transitions.

## Routes

```
/                         Dashboard (upcoming lessons, recent activity, student overview)
/lessons                  Lesson list with filters (past, upcoming, draft)
/lessons/new              Create new lesson
/lessons/[id]             LIVE lesson view: whiteboard + vocab panel + grammar tools
/lessons/[id]/summary     AI-generated summary, editable, shareable
/exercises                Exercise library (browse, filter, search)
/exercises/create         Exercise builder (manual + AI-assisted generation)
/students                 Student roster with progress cards
/students/[id]            Student detail: progress charts, submission history, weak areas
/vocabulary               Master vocabulary bank, filter by CEFR/topic, bulk import
/settings                 Account, preferences, notification settings
```

## Component Structure

```
src/
├── app/                    # App Router pages + layouts
├── components/
│   ├── ui/                 # shadcn/ui (auto-generated, don't edit)
│   ├── layout/             # AppShell, Sidebar, Navbar, CommandPalette
│   ├── lesson/             # Whiteboard, NoteEditor, VocabPanel, GrammarAnnotator, Timer
│   ├── exercise/           # ExerciseBuilder, ExerciseCard, ExercisePreview, AIGenerator
│   ├── student/            # StudentCard, ProgressChart, SubmissionReview, WeakAreas
│   └── shared/             # SearchInput, LoadingState, EmptyState, ConfirmDialog
├── hooks/                  # useLesson, useExercises, useStudents, useRealtime, useAI
├── lib/                    # supabase client, ai helpers, utils
├── stores/                 # Zustand: useLessonStore, useUIStore
└── styles/                 # globals.css, tailwind config
```

## Whiteboard (Core Feature)

The whiteboard is the heart of the app. It must:
1. Rich text input (bold, underline, color-code Turkish text)
2. Vocab highlighting: select word -> right-click or toolbar -> "Add to vocabulary" -> creates VocabularyCard
3. Grammar annotations: inline tags for suffixes (-yor, -mış, -ecek), cases (accusative, dative), verb stems
4. Sections: divide lesson into topics with headers (e.g., "挨拶 / Selamlaşma / Greetings")
5. Auto-save: debounced 1s save to Supabase
6. AI buttons: "Summarize section", "Generate exercises from this", "Explain grammar rule"
7. Timestamps: each note block has a timestamp relative to lesson start

## State Management

- Zustand for UI state (sidebar open, active tab, current lesson)
- TanStack Query for server data (lessons, exercises, students, vocabulary)
- Supabase Realtime subscriptions for live data (student submissions, exercise status)
