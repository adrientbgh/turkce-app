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
