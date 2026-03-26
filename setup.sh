#!/bin/bash
set -e

echo "🇹🇷 Setting up Türkçe App monorepo..."

# Root package.json with workspaces
cat > package.json << 'EOF'
{
  "name": "turkce-app",
  "private": true,
  "workspaces": [
    "web-app",
    "mobile-app",
    "shared"
  ],
  "scripts": {
    "dev": "cd web-app && npm run dev",
    "dev:mobile": "cd mobile-app && npx expo start",
    "typecheck": "npm run typecheck --workspaces --if-present",
    "lint": "npm run lint --workspaces --if-present",
    "test": "npm run test --workspaces --if-present"
  }
}
EOF

echo "✅ Root package.json created"

# ── Shared package ──────────────────────────────────────
cd shared
cat > package.json << 'EOF'
{
  "name": "@turkce/shared",
  "version": "0.1.0",
  "private": true,
  "main": "index.ts",
  "types": "index.ts",
  "scripts": {
    "typecheck": "tsc --noEmit"
  },
  "devDependencies": {
    "typescript": "^5.4.0"
  }
}
EOF

cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "declaration": true,
    "outDir": "./dist",
    "rootDir": "."
  },
  "include": ["./**/*.ts"],
  "exclude": ["node_modules", "dist"]
}
EOF

mkdir -p types lib

cat > types/index.ts << 'EOF'
// Re-export all shared types
export * from './models'
export * from './exercises'
EOF

cat > types/models.ts << 'EOF'
export type UserRole = 'teacher' | 'student'
export type CEFRLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
export type LessonStatus = 'draft' | 'live' | 'completed'
export type AssignmentStatus = 'pending' | 'in_progress' | 'submitted' | 'reviewed'

export interface Profile {
  id: string
  email: string
  full_name: string
  role: UserRole
  avatar_url: string | null
  created_at: string
}

export interface Lesson {
  id: string
  teacher_id: string
  title: string
  description: string | null
  scheduled_at: string | null
  status: LessonStatus
  content_json: LessonContent
  created_at: string
  updated_at: string
}

export interface LessonContent {
  sections: LessonSection[]
}

export interface LessonSection {
  id: string
  title: string
  notes: LessonNote[]
  created_at: string
}

export interface LessonNote {
  id: string
  content: string
  note_type: 'text' | 'vocabulary' | 'grammar'
  timestamp_offset: number | null
  created_at: string
}

export interface VocabularyCard {
  id: string
  turkish: string
  english: string
  pronunciation: string | null
  example_sentence: string | null
  cefr_level: CEFRLevel
  topic: string | null
  audio_url: string | null
  created_at: string
}

export interface StudentProgress {
  id: string
  student_id: string
  total_xp: number
  current_streak: number
  longest_streak: number
  exercises_completed: number
  avg_accuracy: number
  last_activity_at: string
}

export interface VocabularyMastery {
  id: string
  student_id: string
  vocabulary_id: string
  ease_factor: number
  interval_days: number
  repetitions: number
  next_review_at: string
  last_reviewed_at: string
}
EOF

cat > types/exercises.ts << 'EOF'
export type ExerciseType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'match_pairs'
  | 'translation'
  | 'drag_reorder'
  | 'conjugation'
  | 'listening'

export interface Exercise {
  id: string
  lesson_id: string | null
  teacher_id: string
  type: ExerciseType
  title: string
  instructions: string
  content: ExerciseContent
  difficulty: number // 1-5
  auto_generated: boolean
  created_at: string
}

export interface ExerciseAssignment {
  id: string
  exercise_id: string
  student_id: string
  assigned_at: string
  due_at: string | null
  status: 'pending' | 'in_progress' | 'submitted' | 'reviewed'
}

export interface ExerciseSubmission {
  id: string
  assignment_id: string
  student_id: string
  answers: Record<string, unknown>
  score: number
  max_score: number
  feedback: string | null
  submitted_at: string
}

// Exercise content types per exercise type
export type ExerciseContent =
  | MultipleChoiceContent
  | FillBlankContent
  | MatchPairsContent
  | TranslationContent
  | DragReorderContent
  | ConjugationContent
  | ListeningContent

export interface MultipleChoiceContent {
  type: 'multiple_choice'
  questions: {
    id: string
    question: string
    options: string[]
    correct_index: number
  }[]
}

export interface FillBlankContent {
  type: 'fill_blank'
  sentences: {
    id: string
    text: string // Use ___ for the blank
    answer: string
    hint: string | null
  }[]
}

export interface MatchPairsContent {
  type: 'match_pairs'
  pairs: {
    id: string
    left: string  // Turkish
    right: string // English
  }[]
}

export interface TranslationContent {
  type: 'translation'
  sentences: {
    id: string
    source: string
    source_language: 'tr' | 'en'
    expected_translation: string
    acceptable_alternatives: string[]
  }[]
}

export interface DragReorderContent {
  type: 'drag_reorder'
  sentences: {
    id: string
    correct_order: string[] // Words in correct order
    hint: string | null
  }[]
}

export interface ConjugationContent {
  type: 'conjugation'
  verbs: {
    id: string
    infinitive: string
    tense: string
    answers: Record<string, string> // "ben" -> "gidiyorum", "sen" -> "gidiyorsun", etc.
  }[]
}

export interface ListeningContent {
  type: 'listening'
  clips: {
    id: string
    audio_url: string
    expected_text: string
    hint: string | null
  }[]
}
EOF

cat > index.ts << 'EOF'
export * from './types'
EOF

cd ..
echo "✅ Shared package created"

echo ""
echo "🎉 Project scaffold ready!"
echo ""
echo "Next steps with Claude Code:"
echo "  1. cd turkce-app"
echo "  2. claude"
echo "  3. Type: /init  (let Claude read the project and refine CLAUDE.md)"
echo "  4. Then say: Setup the Next.js web app in /web-app with shadcn/ui, Tailwind, and the AppShell layout"
echo "  5. Then say: Setup the Expo app in /mobile-app with NativeWind and tab navigation"
echo "  6. Then say: Setup Supabase with the database schema from CLAUDE.md"
echo "  7. Use /feature, /exercise-type, /migration, /status commands as you build"
echo ""
