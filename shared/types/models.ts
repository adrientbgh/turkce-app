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
