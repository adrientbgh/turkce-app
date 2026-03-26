// Auto-generated Supabase types (run: npx supabase gen types typescript --local > shared/types/database.ts)
// This is the hand-crafted version matching the initial schema

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'teacher' | 'student'
          avatar_url: string | null
          created_at: string
        }
        Insert: {
          id: string
          email: string
          full_name: string
          role: 'teacher' | 'student'
          avatar_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string
          role?: 'teacher' | 'student'
          avatar_url?: string | null
          created_at?: string
        }
      }
      lessons: {
        Row: {
          id: string
          teacher_id: string
          title: string
          description: string | null
          scheduled_at: string | null
          status: 'draft' | 'live' | 'completed'
          content_json: Json
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          teacher_id: string
          title: string
          description?: string | null
          scheduled_at?: string | null
          status?: 'draft' | 'live' | 'completed'
          content_json?: Json
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          teacher_id?: string
          title?: string
          description?: string | null
          scheduled_at?: string | null
          status?: 'draft' | 'live' | 'completed'
          content_json?: Json
          created_at?: string
          updated_at?: string
        }
      }
      lesson_notes: {
        Row: {
          id: string
          lesson_id: string
          content: string
          timestamp_offset: number | null
          note_type: 'text' | 'vocabulary' | 'grammar'
          created_at: string
        }
        Insert: {
          id?: string
          lesson_id: string
          content: string
          timestamp_offset?: number | null
          note_type?: 'text' | 'vocabulary' | 'grammar'
          created_at?: string
        }
        Update: {
          id?: string
          lesson_id?: string
          content?: string
          timestamp_offset?: number | null
          note_type?: 'text' | 'vocabulary' | 'grammar'
          created_at?: string
        }
      }
      vocabulary: {
        Row: {
          id: string
          turkish: string
          english: string
          pronunciation: string | null
          example_sentence: string | null
          cefr_level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
          topic: string | null
          audio_url: string | null
          created_at: string
        }
        Insert: {
          id?: string
          turkish: string
          english: string
          pronunciation?: string | null
          example_sentence?: string | null
          cefr_level: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
          topic?: string | null
          audio_url?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          turkish?: string
          english?: string
          pronunciation?: string | null
          example_sentence?: string | null
          cefr_level?: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
          topic?: string | null
          audio_url?: string | null
          created_at?: string
        }
      }
      exercises: {
        Row: {
          id: string
          lesson_id: string | null
          teacher_id: string
          type: 'multiple_choice' | 'fill_blank' | 'match_pairs' | 'translation' | 'drag_reorder' | 'conjugation' | 'listening'
          title: string
          instructions: string
          content_json: Json
          difficulty: number
          auto_generated: boolean
          created_at: string
        }
        Insert: {
          id?: string
          lesson_id?: string | null
          teacher_id: string
          type: 'multiple_choice' | 'fill_blank' | 'match_pairs' | 'translation' | 'drag_reorder' | 'conjugation' | 'listening'
          title: string
          instructions?: string
          content_json?: Json
          difficulty?: number
          auto_generated?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          lesson_id?: string | null
          teacher_id?: string
          type?: 'multiple_choice' | 'fill_blank' | 'match_pairs' | 'translation' | 'drag_reorder' | 'conjugation' | 'listening'
          title?: string
          instructions?: string
          content_json?: Json
          difficulty?: number
          auto_generated?: boolean
          created_at?: string
        }
      }
      exercise_assignments: {
        Row: {
          id: string
          exercise_id: string
          student_id: string
          assigned_at: string
          due_at: string | null
          status: 'pending' | 'in_progress' | 'submitted' | 'reviewed'
        }
        Insert: {
          id?: string
          exercise_id: string
          student_id: string
          assigned_at?: string
          due_at?: string | null
          status?: 'pending' | 'in_progress' | 'submitted' | 'reviewed'
        }
        Update: {
          id?: string
          exercise_id?: string
          student_id?: string
          assigned_at?: string
          due_at?: string | null
          status?: 'pending' | 'in_progress' | 'submitted' | 'reviewed'
        }
      }
      exercise_submissions: {
        Row: {
          id: string
          assignment_id: string
          student_id: string
          answers_json: Json
          score: number
          max_score: number
          feedback: string | null
          submitted_at: string
        }
        Insert: {
          id?: string
          assignment_id: string
          student_id: string
          answers_json?: Json
          score?: number
          max_score?: number
          feedback?: string | null
          submitted_at?: string
        }
        Update: {
          id?: string
          assignment_id?: string
          student_id?: string
          answers_json?: Json
          score?: number
          max_score?: number
          feedback?: string | null
          submitted_at?: string
        }
      }
      student_progress: {
        Row: {
          id: string
          student_id: string
          total_xp: number
          current_streak: number
          longest_streak: number
          exercises_completed: number
          avg_accuracy: number
          last_activity_at: string
        }
        Insert: {
          id?: string
          student_id: string
          total_xp?: number
          current_streak?: number
          longest_streak?: number
          exercises_completed?: number
          avg_accuracy?: number
          last_activity_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          total_xp?: number
          current_streak?: number
          longest_streak?: number
          exercises_completed?: number
          avg_accuracy?: number
          last_activity_at?: string
        }
      }
      vocabulary_mastery: {
        Row: {
          id: string
          student_id: string
          vocabulary_id: string
          ease_factor: number
          interval_days: number
          repetitions: number
          next_review_at: string
          last_reviewed_at: string
        }
        Insert: {
          id?: string
          student_id: string
          vocabulary_id: string
          ease_factor?: number
          interval_days?: number
          repetitions?: number
          next_review_at?: string
          last_reviewed_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          vocabulary_id?: string
          ease_factor?: number
          interval_days?: number
          repetitions?: number
          next_review_at?: string
          last_reviewed_at?: string
        }
      }
    }
    Views: Record<string, never>
    Functions: {
      current_user_role: {
        Args: Record<string, never>
        Returns: string
      }
    }
    Enums: Record<string, never>
  }
}
