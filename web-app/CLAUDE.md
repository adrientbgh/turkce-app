# Web App - Teacher Dashboard

Next.js 14+ App Router application. Desktop-first professional teaching tool.

## Design

**Full design spec: `/docs/DESIGN_SYSTEM.md` (section "WEB APP DESIGN SYSTEM Atelier Moderne v2")**

### Layout: 3-column workspace (NOT a SaaS dashboard)
- **Rail** (52px): dark concrete-900, icons only (no text labels), vermilion active bar on left edge. Square logo top, avatar bottom. Zero border-radius everywhere.
- **Panel** (240px): contextual list (lessons / students / exercises depending on current section). Items have no radius, 2px vermilion left border when active.
- **Workspace** (flex-1): splits into whiteboard (flex-1, white bg) + side panel (280px, tabbed: Vocab/Grammar/Notes)
- **Topstrip** (40px): lesson title + live badge + mono timer + action buttons. Ultra compact.
- **Toolbar** (sticky bottom of whiteboard): formatting tools (B/I/U/Vocab/Gram/H1/H2) + AI assist button in vermilion.

### Visual identity
- Font: DM Sans (display + body), JetBrains Mono (timestamps, grammar annotations, numbers)
- Colors: warm concrete grays (NOT blue-gray), vermilion-500 primary, bauhaus-500 for grammar/links, mustard for vocab highlights
- Vocab highlights: mustard-100 bg, mustard-800 text, 2px bottom border mustard-400, hover mustard-200
- Grammar annotations: bauhaus-100 bg, bauhaus-800 text, JetBrains Mono 13px
- ALL navigation elements have ZERO border-radius (rail, panel items, toolbar buttons, status badges)
- Only badges (4px) and cards on other pages (6-8px max) get rounded corners
- Page bg: concrete-50 warm off-white. Whiteboard: pure white. Rail: concrete-900.
- Shadows: almost none. Only card-hover at 0.04 opacity. No drop-shadows.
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
