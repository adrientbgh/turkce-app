# Mobile App - Student Learning App

React Native (Expo SDK 52+) application. Student-facing, Duolingo-inspired.

## Design

**Full design spec: `/docs/DESIGN_SYSTEM.md` (section "MOBILE APP DESIGN SYSTEM")**

Summary of the "Zen Garden" aesthetic:
- Font: System default (SF Pro iOS, Roboto Android), no custom fonts to stay lightweight
- Colors: warm paper tones (NOT gray), sage-400 green primary, terra-400 for streaks/encouragement, lavender-400 for vocab/grammar, gold-400 for XP/rewards
- Cards: 16px radius, subtle shadow (0.06 opacity), NO hard borders, white bg
- Buttons: 12px radius, 48px height, sage primary, paper secondary
- Inputs: borderless, paper-100 bg, 12px radius, sage focus ring
- Tab bar: white bg, sage-500 active (filled icon variant), paper-400 inactive
- Exercise answers: white cards, 1.5px paper-300 border, sage for correct, terra for wrong
- Flashcards: 20px radius, 3D flip animation, swipe gestures
- Progress: circular sage rings, gold XP bar, terra streak flames
- Animations: 250ms ease-out transitions, spring physics on press, staggered list fade-in
- Screen padding: 20px horizontal, 24px section spacing

## Navigation (Expo Router)

```
(tabs)/
├── index               Home: today's tasks, streak, continue last exercise
├── exercises           Exercise inbox (teacher-assigned + AI suggestions)
├── vocabulary          Personal word bank, flashcard review
├── progress            Stats, charts, achievements, weak areas
└── profile             Settings, notifications, account

(stack)/
├── exercise/[id]              Exercise runner (varies by type)
├── vocabulary/[id]            Vocab card detail (audio, examples, conjugation)
├── lesson-summary/[id]        Read teacher's lesson summary
└── review                     Spaced repetition review session (SM-2)
```

## Component Structure

```
src/
├── app/                       # Expo Router file-based routes
├── components/
│   ├── ui/                    # Button, Card, Badge, ProgressBar, Input, BottomSheet
│   ├── exercise/              # ExerciseRunner, MCQ, FillBlank, MatchPairs, Translation, DragReorder
│   ├── vocabulary/            # VocabCard, FlashcardDeck, WordOfTheDay
│   ├── progress/              # StreakCounter, XPBar, AccuracyChart, WeakAreas, AchievementBadge
│   └── shared/                # LoadingScreen, ErrorScreen, EmptyState
├── hooks/                     # useExercises, useVocabulary, useProgress, useSpacedRepetition
├── lib/                       # supabase client, offline storage, notification helpers
├── stores/                    # Zustand: useExerciseStore, useProgressStore
└── utils/                     # sm2 algorithm, date helpers, haptics
```

## Exercise Types (Component Mapping)

| Type              | Component       | Description                                    |
|-------------------|-----------------|------------------------------------------------|
| multiple_choice   | MCQ             | Pick correct translation/conjugation           |
| fill_blank        | FillBlank       | Type missing word in a sentence                |
| match_pairs       | MatchPairs      | Connect Turkish words to English translations  |
| translation       | Translation     | Translate a sentence (free text, AI-graded)    |
| drag_reorder      | DragReorder     | Arrange words in correct sentence order        |
| conjugation       | ConjugationDrill| Fill verb conjugation table                    |
| listening         | ListeningExercise| Listen to audio, type what you hear           |

## Realtime Sync

- Subscribe to `exercise_assignments` where `student_id = currentUser.id`
- New assignment -> push notification + appear in exercises tab
- Submit exercise -> update `exercise_submissions` -> teacher sees in real-time

## Offline Strategy

- On app open: fetch and cache all pending exercises + vocabulary to review
- Exercise completion saved to local async storage
- When online: batch sync submissions to Supabase
- Vocabulary review works fully offline

## Push Notifications (Expo Notifications)

- New exercise assigned
- Daily review reminder (configurable time)
- Streak at risk (no activity today by 8pm)
- Teacher posted lesson summary
