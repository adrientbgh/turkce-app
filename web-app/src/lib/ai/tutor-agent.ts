import { Annotation, StateGraph } from '@langchain/langgraph'
import { ChatAnthropic } from '@langchain/anthropic'
import { HumanMessage, SystemMessage } from '@langchain/core/messages'
import type { LessonNote, VocabularyCard, StudentProgress } from '@turkce/shared'
import type { ExerciseType } from '@turkce/shared'
import {
  ANALYZE_CONTEXT_PROMPT,
  GENERATE_EXERCISES_PROMPT,
  REVIEW_SUBMISSION_PROMPT,
  EXPLAIN_GRAMMAR_PROMPT,
  ADAPT_DIFFICULTY_PROMPT,
  WRITE_TO_WHITEBOARD_PROMPT,
} from './prompts'

// ── Types ──────────────────────────────────────────────────────────────────

export type TutorTask =
  | 'analyze_lesson'
  | 'generate_exercises'
  | 'review_submission'
  | 'explain_grammar'
  | 'adapt_difficulty'
  | 'write_to_whiteboard'
  | 'chat'

export interface TutorInput {
  task: TutorTask
  lesson_notes?: LessonNote[]
  vocabulary_list?: VocabularyCard[]
  student_progress?: StudentProgress
  exercise_type?: ExerciseType
  exercise_count?: number
  submission?: {
    exercise_id: string
    answers: Record<string, unknown>
    exercise_content: unknown
  }
  question?: string
  chat_message?: string
  // Free-text lesson content from the whiteboard (takes precedence over lesson_notes)
  lesson_context?: string
}

export interface TutorOutput {
  task: TutorTask
  result: unknown
  raw_text: string
}

// ── LangGraph State ────────────────────────────────────────────────────────

const TutorStateAnnotation = Annotation.Root({
  input: Annotation<TutorInput>(),
  context_summary: Annotation<string | null>({ default: () => null, reducer: (_, b) => b }),
  output: Annotation<TutorOutput | null>({ default: () => null, reducer: (_, b) => b }),
})

type TutorState = typeof TutorStateAnnotation.State

// ── Models ─────────────────────────────────────────────────────────────────

// Haiku for lightweight tasks (chat, grammar explain), Sonnet for generation
const haiku = new ChatAnthropic({
  model: 'claude-haiku-4-5-20251001',
  apiKey: process.env.ANTHROPIC_API_KEY,
  maxTokens: 2048,
})

const sonnet = new ChatAnthropic({
  model: 'claude-sonnet-4-6',
  apiKey: process.env.ANTHROPIC_API_KEY,
  maxTokens: 4096,
})

// ── Helpers ────────────────────────────────────────────────────────────────

function lessonContextText(state: TutorState): string {
  const { lesson_notes, vocabulary_list, lesson_context } = state.input

  // Prefer free-text whiteboard content when available
  if (lesson_context?.trim()) {
    return `LESSON CONTENT (written by teacher on whiteboard):\n${lesson_context}`
  }

  const notes = lesson_notes
    ?.map((n) => `[${n.note_type}] ${n.content}`)
    .join('\n') ?? 'No lesson notes provided.'

  const vocab = vocabulary_list
    ?.map((v) => `${v.turkish} — ${v.english} (${v.cefr_level})`)
    .join('\n') ?? 'No vocabulary provided.'

  return `LESSON NOTES:\n${notes}\n\nVOCABULARY:\n${vocab}`
}

/** Extracts JSON from a model response, returning null on failure (never throws). */
function parseJsonSafe(text: string): unknown {
  try {
    // Strip markdown code fences
    const cleaned = text.replace(/```(?:json)?\n?([\s\S]*?)\n?```/g, '$1').trim()
    const start = cleaned.search(/[{[]/)
    if (start === -1) return null
    const rootChar = cleaned[start] as '{' | '['
    const closeChar = rootChar === '{' ? '}' : ']'
    const end = cleaned.lastIndexOf(closeChar)
    if (end === -1) return null
    return JSON.parse(cleaned.slice(start, end + 1))
  } catch {
    return null
  }
}

/** Extracts string content from a LangChain message response. */
function extractText(content: unknown): string {
  if (typeof content === 'string') return content
  if (Array.isArray(content)) {
    return content
      .map((c) => (typeof c === 'object' && c !== null && 'text' in c ? String((c as { text: unknown }).text) : ''))
      .join('')
  }
  return String(content)
}

// ── Nodes ──────────────────────────────────────────────────────────────────

async function analyzeContext(state: TutorState): Promise<Partial<TutorState>> {
  const context = lessonContextText(state)
  const response = await haiku.invoke([
    new SystemMessage(ANALYZE_CONTEXT_PROMPT),
    new HumanMessage(`Analyze this lesson:\n\n${context}`),
  ])
  const raw = extractText(response.content)
  const result = parseJsonSafe(raw)

  return {
    context_summary: (result as { summary?: string } | null)?.summary ?? raw,
    output: { task: 'analyze_lesson', result: result ?? { summary: raw }, raw_text: raw },
  }
}

async function generateExercises(state: TutorState): Promise<Partial<TutorState>> {
  const context = lessonContextText(state)
  const { exercise_type, exercise_count = 3 } = state.input

  const userMsg = [
    `Generate ${exercise_count} ${exercise_type ?? 'fill_blank'} exercise(s) from this lesson.`,
    context,
  ].join('\n\n')

  const response = await sonnet.invoke([
    new SystemMessage(GENERATE_EXERCISES_PROMPT),
    new HumanMessage(userMsg),
  ])
  const raw = extractText(response.content)
  const result = parseJsonSafe(raw)

  return { output: { task: 'generate_exercises', result: result ?? [], raw_text: raw } }
}

async function reviewSubmission(state: TutorState): Promise<Partial<TutorState>> {
  const { submission } = state.input
  if (!submission) throw new Error('No submission provided')

  const response = await sonnet.invoke([
    new SystemMessage(REVIEW_SUBMISSION_PROMPT),
    new HumanMessage(`Review this submission:\n\n${JSON.stringify(submission, null, 2)}`),
  ])
  const raw = extractText(response.content)
  const result = parseJsonSafe(raw)

  return { output: { task: 'review_submission', result: result ?? { overall_feedback_en: raw }, raw_text: raw } }
}

async function explainGrammar(state: TutorState): Promise<Partial<TutorState>> {
  const context = lessonContextText(state)
  const question = state.input.question ?? state.input.chat_message ?? ''

  const response = await haiku.invoke([
    new SystemMessage(EXPLAIN_GRAMMAR_PROMPT),
    new HumanMessage(`Question: ${question}\n\nLesson context:\n${context}`),
  ])
  const raw = extractText(response.content)

  return { output: { task: 'explain_grammar', result: { explanation: raw }, raw_text: raw } }
}

async function adaptDifficulty(state: TutorState): Promise<Partial<TutorState>> {
  const { student_progress } = state.input
  if (!student_progress) throw new Error('No student progress provided')

  const response = await haiku.invoke([
    new SystemMessage(ADAPT_DIFFICULTY_PROMPT),
    new HumanMessage(`Student progress:\n${JSON.stringify(student_progress, null, 2)}`),
  ])
  const raw = extractText(response.content)
  const result = parseJsonSafe(raw)

  return { output: { task: 'adapt_difficulty', result: result ?? { reasoning: raw }, raw_text: raw } }
}

async function writeToWhiteboard(state: TutorState): Promise<Partial<TutorState>> {
  const context = lessonContextText(state)
  const request = state.input.chat_message ?? ''

  const userMsg = `Teacher request: ${request}\n\nCurrent lesson content:\n${context}`

  const response = await sonnet.invoke([
    new SystemMessage(WRITE_TO_WHITEBOARD_PROMPT),
    new HumanMessage(userMsg),
  ])
  const raw = extractText(response.content)
  const result = parseJsonSafe(raw)
  // If JSON parsing failed, treat the raw text as the content
  const safeResult = result ?? { content: raw, summary: 'Content generated' }

  return { output: { task: 'write_to_whiteboard', result: safeResult, raw_text: raw } }
}

async function chatNode(state: TutorState): Promise<Partial<TutorState>> {
  const context = lessonContextText(state)
  const message = state.input.chat_message ?? ''

  const systemPrompt = `You are an expert Turkish language teaching assistant embedded in a live lesson whiteboard.
You help the teacher by answering questions, generating content, and providing pedagogical insights.
You have deep knowledge of Turkish grammar, CEFR levels, and effective language teaching methods.
Keep responses concise and immediately actionable. Use Turkish examples when relevant.
Current lesson context:
${context}`

  const response = await haiku.invoke([
    new SystemMessage(systemPrompt),
    new HumanMessage(message),
  ])
  const raw = extractText(response.content)

  return { output: { task: 'chat', result: { message: raw }, raw_text: raw } }
}

// ── Router ─────────────────────────────────────────────────────────────────

function routeTask(state: TutorState): string {
  const { task } = state.input
  switch (task) {
    case 'analyze_lesson': return 'analyze_context'
    case 'generate_exercises': return 'generate_exercises'
    case 'review_submission': return 'review_submission'
    case 'explain_grammar': return 'explain_grammar'
    case 'adapt_difficulty': return 'adapt_difficulty'
    case 'write_to_whiteboard': return 'write_to_whiteboard'
    case 'chat':
    default: return 'chat'
  }
}

// ── Graph ──────────────────────────────────────────────────────────────────

const graph = new StateGraph(TutorStateAnnotation)
  .addNode('analyze_context', analyzeContext)
  .addNode('generate_exercises', generateExercises)
  .addNode('review_submission', reviewSubmission)
  .addNode('explain_grammar', explainGrammar)
  .addNode('adapt_difficulty', adaptDifficulty)
  .addNode('write_to_whiteboard', writeToWhiteboard)
  .addNode('chat', chatNode)
  .addConditionalEdges('__start__', routeTask)

export const tutorAgent = graph.compile()

// ── Public API ─────────────────────────────────────────────────────────────

export async function runTutorAgent(input: TutorInput): Promise<TutorOutput> {
  const result = await tutorAgent.invoke({ input })
  if (!result.output) throw new Error('Agent produced no output')
  return result.output
}
