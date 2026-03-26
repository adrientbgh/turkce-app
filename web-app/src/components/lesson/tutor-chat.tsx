'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, ClipboardPaste, CheckCheck, Trash2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTutor, type ChatMessage } from '@/hooks/use-tutor'
import type { TutorTask } from '@/lib/ai/tutor-agent'

interface AiPanelProps {
  whiteboardContent?: string
  vocabContext?: string
  grammarContext?: string
  onInsertToWhiteboard?: (text: string) => void
}

const QUICK_ACTIONS: { label: string; message: string; task: TutorTask }[] = [
  { label: 'Summarize lesson', message: 'Summarize what we covered today', task: 'analyze_lesson' },
  { label: '5 fill-in-blank', message: 'Generate 5 fill-in-the-blank exercises from this lesson', task: 'generate_exercises' },
  { label: '5 vocab matching', message: 'Generate 5 vocabulary matching exercises', task: 'generate_exercises' },
  { label: 'Explain grammar', message: 'Explain the main grammar points from this lesson', task: 'explain_grammar' },
  { label: 'Add example phrases', message: 'Write 5 example sentences with the vocabulary from this lesson, formatted for the whiteboard', task: 'write_to_whiteboard' },
]

export function AiPanel({ whiteboardContent = '', vocabContext, grammarContext, onInsertToWhiteboard }: AiPanelProps) {
  const [input, setInput] = useState('')
  const { messages, isLoading, sendMessage, clearMessages } = useTutor()
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const buildLessonContext = () => {
    const parts: string[] = []
    if (whiteboardContent.trim()) parts.push(`WHITEBOARD:\n${whiteboardContent}`)
    if (vocabContext?.trim()) parts.push(`VOCABULARY:\n${vocabContext}`)
    if (grammarContext?.trim()) parts.push(`GRAMMAR:\n${grammarContext}`)
    return parts.join('\n\n') || undefined
  }

  const handleSubmit = async (messageOverride?: string, taskOverride?: TutorTask) => {
    const text = messageOverride ?? input.trim()
    if (!text || isLoading) return
    setInput('')
    await sendMessage({
      task: taskOverride ?? detectTask(text),
      chat_message: text,
      lesson_context: buildLessonContext(),
      exercise_type: (taskOverride ?? detectTask(text)) === 'generate_exercises' ? detectExerciseType(text) : undefined,
      exercise_count: detectExerciseCount(text),
    })
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  const hasContent = whiteboardContent.trim().length > 0

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-concrete-200 shrink-0">
        <span className="text-xs font-mono text-concrete-500 uppercase tracking-[0.05em]">
          AI Assistant
          {hasContent && (
            <span className="ml-2 text-vermilion-500">● lesson loaded</span>
          )}
        </span>
        {messages.length > 0 && (
          <button
            onClick={clearMessages}
            className="text-concrete-400 hover:text-concrete-700 transition-colors"
            title="Clear chat"
          >
            <Trash2 size={12} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.length === 0 && (
          <div className="space-y-3">
            <p className="text-xs text-concrete-400 font-mono leading-relaxed">
              {hasContent
                ? 'Lesson content loaded. Ask anything or use a quick action:'
                : 'Start writing on the whiteboard, then ask anything:'}
            </p>
            <div className="flex flex-col gap-1.5">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action.label}
                  onClick={() => handleSubmit(action.message, action.task)}
                  disabled={isLoading}
                  className="text-xs font-mono px-2 py-1.5 text-left border border-concrete-200 text-concrete-600 hover:border-vermilion-300 hover:text-vermilion-600 hover:bg-vermilion-50 transition-colors disabled:opacity-50"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} onInsert={onInsertToWhiteboard} />
        ))}

        {isLoading && (
          <div className="flex items-center gap-2 text-concrete-400">
            <Loader2 size={12} strokeWidth={1.5} className="animate-spin" />
            <span className="text-xs font-mono">Thinking…</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-concrete-200 p-2 shrink-0 bg-concrete-50">
        <div className="flex gap-2 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about the lesson… (Enter)"
            rows={1}
            className="flex-1 text-xs font-mono bg-white border border-concrete-200 px-2 py-1.5 resize-none outline-none focus:border-concrete-400 text-concrete-900 placeholder:text-concrete-300 min-h-[28px] max-h-24"
            style={{ fieldSizing: 'content' } as React.CSSProperties}
          />
          <button
            onClick={() => handleSubmit()}
            disabled={!input.trim() || isLoading}
            className="w-7 h-7 flex items-center justify-center bg-vermilion-500 text-white hover:bg-vermilion-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
          >
            <Send size={12} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Message bubble ─────────────────────────────────────────────────────────

function MessageBubble({ message, onInsert }: { message: ChatMessage; onInsert?: (text: string) => void }) {
  const isUser = message.role === 'user'
  const [actionState, setActionState] = useState<'idle' | 'inserted' | 'dismissed'>('idle')

  const handleAddToWhiteboard = () => {
    if (!message.insertable_content || !onInsert) return
    onInsert(message.insertable_content)
    setActionState('inserted')
  }

  const handleDismiss = () => {
    setActionState('dismissed')
  }

  return (
    <div className={cn('flex flex-col gap-0.5', isUser ? 'items-end' : 'items-start')}>
      <div
        className={cn(
          'px-2.5 py-2 text-xs leading-relaxed max-w-[95%] relative',
          isUser
            ? 'bg-concrete-100 text-concrete-800'
            : 'bg-vermilion-50 border-l-2 border-vermilion-200 text-concrete-800'
        )}
      >
        {!isUser && (
          <span className="block text-[10px] font-mono text-vermilion-400 mb-1">AI</span>
        )}
        <FormattedText text={message.content} />
      </div>

      {message.insertable_content && onInsert && actionState === 'idle' && (
        <div className="flex items-center gap-1.5 mt-0.5">
          <button
            onClick={handleAddToWhiteboard}
            className="flex items-center gap-1.5 px-2.5 h-6 text-xs font-mono bg-vermilion-500 text-white hover:bg-vermilion-600 transition-colors"
          >
            <ClipboardPaste size={10} strokeWidth={1.5} />
            Add to whiteboard
          </button>
          <button
            onClick={handleDismiss}
            className="h-6 px-2 text-xs font-mono text-concrete-500 hover:text-concrete-900 transition-colors"
          >
            Dismiss
          </button>
        </div>
      )}

      {actionState === 'inserted' && (
        <span className="flex items-center gap-1 text-xs font-mono text-green-600 mt-0.5">
          <CheckCheck size={10} strokeWidth={1.5} />
          Added to whiteboard
        </span>
      )}

      <span className="text-xs font-mono text-concrete-300">
        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
      </span>
    </div>
  )
}

function FormattedText({ text }: { text: string }) {
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, i) => {
        const parts = line.split(/(\*\*[^*]+\*\*)/)
        return (
          <span key={i}>
            {parts.map((part, j) =>
              part.startsWith('**') ? (
                <strong key={j} className="font-semibold">{part.slice(2, -2)}</strong>
              ) : (
                <span key={j}>{part}</span>
              )
            )}
            {i < lines.length - 1 && <br />}
          </span>
        )
      })}
    </>
  )
}

// ── Intent detection ───────────────────────────────────────────────────────

function detectTask(message: string): TutorTask {
  const lower = message.toLowerCase()
  if (
    lower.includes('insert') || lower.includes('add to whiteboard') ||
    lower.includes('write on') || lower.includes('write to') ||
    lower.includes('put on whiteboard') || lower.includes('phrases') ||
    lower.includes('fill-in') || lower.includes('sentences on')
  ) return 'write_to_whiteboard'
  if (lower.includes('summar') || lower.includes('covered') || lower.includes('overview')) return 'analyze_lesson'
  if (lower.includes('exercise') || lower.includes('generat') || lower.includes('fill') || lower.includes('matching') || lower.includes('quiz')) return 'generate_exercises'
  if (lower.includes('review') || lower.includes('submission') || lower.includes('feedback')) return 'review_submission'
  if (lower.includes('grammar') || lower.includes('suffix') || lower.includes('conjugat') || lower.includes('explain') || lower.includes('why') || lower.includes('how')) return 'explain_grammar'
  if (lower.includes('difficulty') || lower.includes('adapt') || lower.includes('level')) return 'adapt_difficulty'
  return 'chat'
}

function detectExerciseType(message: string) {
  const lower = message.toLowerCase()
  if (lower.includes('fill') || lower.includes('blank')) return 'fill_blank' as const
  if (lower.includes('match') || lower.includes('vocab')) return 'match_pairs' as const
  if (lower.includes('translat')) return 'translation' as const
  if (lower.includes('multiple') || lower.includes('choice')) return 'multiple_choice' as const
  if (lower.includes('conjugat')) return 'conjugation' as const
  if (lower.includes('order') || lower.includes('reorder')) return 'drag_reorder' as const
  return 'fill_blank' as const
}

function detectExerciseCount(message: string): number {
  const match = message.match(/(\d+)\s+(?:exercise|question|item|phrase|sentence)/)
  return match ? Math.min(parseInt(match[1], 10), 10) : 5
}
