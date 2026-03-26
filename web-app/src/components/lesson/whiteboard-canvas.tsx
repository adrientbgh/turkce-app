'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { cn } from '@/lib/utils'
import {
  Bold, Italic, Underline, Heading1, Heading2,
  BookMarked, Tag, Sparkles, Plus, Check, X, Copy, CheckCheck,
} from 'lucide-react'
import { TopNav } from '@/components/layout/top-nav'
import { AiPanel } from './tutor-chat'
import { scanWhiteboardContent } from '@/lib/ai/content-scanner'

// ── Types ──────────────────────────────────────────────────────────────────

interface AiBlock {
  id: string
  content: string
}

interface VocabItem {
  id: string
  turkish: string
  english: string
  cefr_level: string
  confirmed: boolean
  source: 'auto' | 'manual'
}

interface GrammarItem {
  id: string
  rule_name: string
  explanation: string
  examples: string[]
  cefr_level: string
  confirmed: boolean
  source: 'auto' | 'manual'
}

// ── Initial placeholder data ───────────────────────────────────────────────

const INITIAL_VOCAB: VocabItem[] = [
  { id: '1', turkish: 'merhaba', english: 'hello', cefr_level: 'A1', confirmed: true, source: 'auto' },
  { id: '2', turkish: 'günaydın', english: 'good morning', cefr_level: 'A1', confirmed: true, source: 'auto' },
  { id: '3', turkish: 'iyi günler', english: 'good day', cefr_level: 'A1', confirmed: true, source: 'auto' },
]

const INITIAL_GRAMMAR: GrammarItem[] = [
  {
    id: '1',
    rule_name: '-iyor (present continuous)',
    explanation: 'Present continuous tense suffix. Attaches to verb stem with vowel harmony.',
    examples: ['Geliyor — He/she is coming', 'Gidiyorum — I am going'],
    cefr_level: 'A1',
    confirmed: true,
    source: 'auto',
  },
]

// ── CEFR badge color ───────────────────────────────────────────────────────

function CefrBadge({ level }: { level: string }) {
  const colors: Record<string, string> = {
    A1: 'bg-mustard-100 text-mustard-700',
    A2: 'bg-mustard-50 text-mustard-600',
    B1: 'bg-bauhaus-100 text-bauhaus-700',
    B2: 'bg-bauhaus-50 text-bauhaus-600',
    C1: 'bg-vermilion-100 text-vermilion-700',
    C2: 'bg-vermilion-50 text-vermilion-600',
  }
  return (
    <span className={cn('text-xs font-mono px-1 py-0.5 rounded-sm shrink-0', colors[level] ?? 'bg-concrete-100 text-concrete-600')}>
      {level}
    </span>
  )
}

// ── Vocab panel ────────────────────────────────────────────────────────────

function VocabPanel({
  items,
  isScanning,
  onConfirm,
  onDismiss,
}: {
  items: VocabItem[]
  isScanning: boolean
  onConfirm: (id: string) => void
  onDismiss: (id: string) => void
}) {
  const pending = items.filter((v) => !v.confirmed && v.source === 'auto')
  const confirmed = items.filter((v) => v.confirmed)

  return (
    <div className="flex-1 overflow-y-auto p-3 space-y-3">
      {isScanning && (
        <p className="text-xs font-mono text-concrete-400 animate-pulse">Scanning whiteboard…</p>
      )}

      {pending.length > 0 && (
        <div>
          <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-2">Detected — confirm?</p>
          <div className="space-y-1.5">
            {pending.map((word) => (
              <div key={word.id} className="bg-mustard-50 border border-mustard-200 p-2 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-medium bg-mustard-100 text-mustard-800 px-0.5">{word.turkish}</span>
                  <p className="text-xs text-concrete-500 mt-0.5 truncate">{word.english}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <CefrBadge level={word.cefr_level} />
                  <button onClick={() => onConfirm(word.id)} className="text-green-600 hover:text-green-800 p-0.5" title="Confirm">
                    <Check size={12} strokeWidth={2} />
                  </button>
                  <button onClick={() => onDismiss(word.id)} className="text-concrete-400 hover:text-concrete-700 p-0.5" title="Dismiss">
                    <X size={12} strokeWidth={2} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {confirmed.length > 0 && (
        <div>
          <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-2">
            Vocabulary ({confirmed.length})
          </p>
          <div className="space-y-1.5">
            {confirmed.map((word) => (
              <div key={word.id} className="bg-white border border-concrete-100 p-2 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <span className="text-sm font-medium bg-mustard-100 text-mustard-800 px-0.5">{word.turkish}</span>
                  <p className="text-xs text-concrete-500 mt-0.5">{word.english}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <CefrBadge level={word.cefr_level} />
                  <button onClick={() => onDismiss(word.id)} className="text-concrete-300 hover:text-concrete-600 p-0.5" title="Remove">
                    <X size={11} strokeWidth={2} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && !isScanning && (
        <p className="text-xs text-concrete-400 font-mono leading-relaxed">
          Write vocabulary on the whiteboard (e.g. "merhaba = hello") and it will appear here automatically.
        </p>
      )}

      {/* Manual add placeholder */}
      <button className="flex items-center gap-1.5 text-xs font-mono text-concrete-400 hover:text-concrete-700 transition-colors mt-2">
        <Plus size={12} strokeWidth={1.5} />
        Add manually
      </button>
    </div>
  )
}

// ── Grammar panel ──────────────────────────────────────────────────────────

function GrammarPanel({
  items,
  isScanning,
  onConfirm,
  onDismiss,
}: {
  items: GrammarItem[]
  isScanning: boolean
  onConfirm: (id: string) => void
  onDismiss: (id: string) => void
}) {
  const pending = items.filter((g) => !g.confirmed && g.source === 'auto')
  const confirmed = items.filter((g) => g.confirmed)

  return (
    <div className="flex-1 overflow-y-auto p-3 space-y-3">
      {isScanning && (
        <p className="text-xs font-mono text-concrete-400 animate-pulse">Scanning whiteboard…</p>
      )}

      {pending.length > 0 && (
        <div>
          <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-2">Detected — confirm?</p>
          <div className="space-y-2">
            {pending.map((rule) => (
              <div key={rule.id} className="bg-bauhaus-50 border border-bauhaus-200 p-2">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-mono text-sm text-bauhaus-700 bg-bauhaus-100 px-0.5">{rule.rule_name}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <CefrBadge level={rule.cefr_level} />
                    <button onClick={() => onConfirm(rule.id)} className="text-green-600 hover:text-green-800 p-0.5" title="Confirm">
                      <Check size={12} strokeWidth={2} />
                    </button>
                    <button onClick={() => onDismiss(rule.id)} className="text-concrete-400 hover:text-concrete-700 p-0.5" title="Dismiss">
                      <X size={12} strokeWidth={2} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-concrete-500">{rule.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {confirmed.length > 0 && (
        <div>
          <p className="text-xs font-mono text-concrete-400 uppercase tracking-[0.05em] mb-2">
            Grammar ({confirmed.length})
          </p>
          <div className="space-y-2">
            {confirmed.map((rule) => (
              <div key={rule.id} className="bg-white border border-concrete-100 p-2">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className="font-mono text-sm text-bauhaus-700 bg-bauhaus-100 px-0.5">{rule.rule_name}</span>
                  <div className="flex items-center gap-1 shrink-0">
                    <CefrBadge level={rule.cefr_level} />
                    <button onClick={() => onDismiss(rule.id)} className="text-concrete-300 hover:text-concrete-600 p-0.5" title="Remove">
                      <X size={11} strokeWidth={2} />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-concrete-500 mt-0.5">{rule.explanation}</p>
                {rule.examples.length > 0 && (
                  <div className="mt-1.5 space-y-0.5">
                    {rule.examples.map((ex, i) => (
                      <p key={i} className="text-xs font-mono text-concrete-600 pl-2 border-l border-bauhaus-200">{ex}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {items.length === 0 && !isScanning && (
        <p className="text-xs text-concrete-400 font-mono leading-relaxed">
          Write grammar explanations or suffix patterns on the whiteboard and they will appear here automatically.
        </p>
      )}

      <button className="flex items-center gap-1.5 text-xs font-mono text-concrete-400 hover:text-concrete-700 transition-colors mt-2">
        <Plus size={12} strokeWidth={1.5} />
        Add manually
      </button>
    </div>
  )
}

// ── AI block (whiteboard) ──────────────────────────────────────────────────

function AiBlockView({
  block,
  onDismiss,
  onContentChange,
}: {
  block: AiBlock
  onDismiss: () => void
  onContentChange: (id: string, content: string) => void
}) {
  return (
    <div className="relative border-l-2 border-vermilion-200 bg-vermilion-50 px-4 py-3 mb-4 group">
      <span className="absolute top-2 right-6 text-[10px] font-mono text-vermilion-400 select-none">AI</span>
      <button
        onClick={onDismiss}
        className="absolute top-2 right-1.5 text-concrete-300 hover:text-concrete-700 opacity-0 group-hover:opacity-100 transition-opacity"
        title="Remove AI block"
      >
        <X size={12} strokeWidth={1.5} />
      </button>
      <div
        contentEditable
        suppressContentEditableWarning
        onBlur={(e) => onContentChange(block.id, e.currentTarget.innerText)}
        className="text-base text-concrete-900 outline-none whitespace-pre-wrap min-h-[1.5em]"
      >
        {block.content}
      </div>
    </div>
  )
}

// ── Share modal ────────────────────────────────────────────────────────────

function ShareModal({ url, onClose }: { url: string; onClose: () => void }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-concrete-900/50">
      <div className="bg-white border border-concrete-200 w-[440px] p-6 shadow-[0_4px_24px_rgba(0,0,0,0.08)]">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-base font-display font-semibold text-concrete-900">Share session</h2>
            <p className="text-xs text-concrete-500 mt-1 font-mono">
              Students can view the whiteboard in real-time — no login required.
            </p>
          </div>
          <button onClick={onClose} className="text-concrete-400 hover:text-concrete-700 p-0.5">
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex items-center gap-2 bg-concrete-50 border border-concrete-200 p-2">
          <span className="flex-1 text-xs font-mono text-concrete-700 truncate">{url}</span>
          <button
            onClick={handleCopy}
            className={cn(
              'flex items-center gap-1.5 px-2.5 h-7 text-xs font-mono transition-colors shrink-0',
              copied
                ? 'bg-green-500 text-white'
                : 'bg-concrete-900 text-white hover:bg-concrete-700'
            )}
          >
            {copied ? <><CheckCheck size={12} strokeWidth={1.5} />Copied!</> : <><Copy size={12} strokeWidth={1.5} />Copy link</>}
          </button>
        </div>

        <p className="text-xs text-concrete-400 font-mono mt-3">
          The link stays accessible after the lesson ends as an archive.
        </p>

        <div className="flex justify-end mt-4">
          <button onClick={onClose} className="px-4 h-8 text-xs font-mono border border-concrete-300 text-concrete-600 hover:bg-concrete-50 transition-colors">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Main component ─────────────────────────────────────────────────────────

interface WhiteboardCanvasProps {
  lessonId: string
}

export function WhiteboardCanvas({ lessonId }: WhiteboardCanvasProps) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [isLive, setIsLive] = useState(false)
  const [sidePanelTab, setSidePanelTab] = useState<'vocab' | 'grammar' | 'ai'>('vocab')
  const [lessonTitle] = useState('Selamlaşma — Greetings')
  const [whiteboardContent, setWhiteboardContent] = useState('')
  const [aiBlocks, setAiBlocks] = useState<AiBlock[]>([])
  const [vocabItems, setVocabItems] = useState<VocabItem[]>(INITIAL_VOCAB)
  const [grammarItems, setGrammarItems] = useState<GrammarItem[]>(INITIAL_GRAMMAR)
  const [isScanning, setIsScanning] = useState(false)
  const [shareModalOpen, setShareModalOpen] = useState(false)
  const scanTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Session timer
  useEffect(() => {
    if (!isLive) return
    const interval = setInterval(() => setElapsedSeconds((s) => s + 1), 1000)
    return () => clearInterval(interval)
  }, [isLive])

  // Debounced auto-scan (5s after last keystroke)
  const scheduleContentScan = useCallback((text: string) => {
    if (scanTimerRef.current) clearTimeout(scanTimerRef.current)
    scanTimerRef.current = setTimeout(async () => {
      if (text.trim().length < 20) return
      setIsScanning(true)
      try {
        const data = await scanWhiteboardContent(text)

        setVocabItems((prev) => {
          const existing = new Set(prev.map((v) => v.turkish.toLowerCase()))
          const newItems = data.vocabulary
            .filter((v) => !existing.has(v.turkish.toLowerCase()))
            .map((v) => ({ ...v, id: crypto.randomUUID(), confirmed: false, source: 'auto' as const }))
          return [...prev, ...newItems]
        })

        setGrammarItems((prev) => {
          const existing = new Set(prev.map((g) => g.rule_name.toLowerCase()))
          const newItems = data.grammar
            .filter((g) => !existing.has(g.rule_name.toLowerCase()))
            .map((g) => ({ ...g, id: crypto.randomUUID(), confirmed: false, source: 'auto' as const }))
          return [...prev, ...newItems]
        })
      } catch {
        // Scan silently failed
      } finally {
        setIsScanning(false)
      }
    }, 5000)
  }, [])

  const handleWhiteboardChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value
    setWhiteboardContent(text)
    scheduleContentScan(text)
  }

  const handleInsertToWhiteboard = (text: string) => {
    setAiBlocks((prev) => [...prev, { id: crypto.randomUUID(), content: text }])
  }

  const handleAiBlockContentChange = (id: string, content: string) => {
    setAiBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, content } : b)))
  }

  const handleAiBlockDismiss = (id: string) => {
    setAiBlocks((prev) => prev.filter((b) => b.id !== id))
  }

  // Context strings passed to AI panel
  const vocabContext = vocabItems
    .filter((v) => v.confirmed)
    .map((v) => `${v.turkish} — ${v.english} (${v.cefr_level})`)
    .join('\n')

  const grammarContext = grammarItems
    .filter((g) => g.confirmed)
    .map((g) => `${g.rule_name}: ${g.explanation}`)
    .join('\n')

  const shareUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/session/${lessonId}`
    : `/session/${lessonId}`

  // Unconfirmed item counts for tab badges
  const pendingVocab = vocabItems.filter((v) => !v.confirmed && v.source === 'auto').length
  const pendingGrammar = grammarItems.filter((g) => !g.confirmed && g.source === 'auto').length

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Top navigation — lesson mode */}
      <TopNav
        isLessonMode
        lessonTitle={lessonTitle}
        isLive={isLive}
        elapsedSeconds={elapsedSeconds}
        onGoLive={() => setIsLive((v) => !v)}
        onSummarize={() => setSidePanelTab('ai')}
        onAssignExercises={() => setSidePanelTab('ai')}
        onShare={() => setShareModalOpen(true)}
      />

      {/* Workspace */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Whiteboard ── */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* Scrollable canvas */}
          <div className="flex-1 overflow-y-auto bg-white px-10 py-8">
            {/* Static sample section */}
            <div className="mb-6">
              <p className="text-xs font-mono uppercase tracking-[0.12em] text-concrete-500 border-b border-concrete-200 pb-2 mb-3">
                Introduction / Giriş
              </p>
              <div className="group relative pl-4 py-1.5 border-l-2 border-concrete-300 hover:border-vermilion-500 transition-colors mb-2">
                <p className="text-base text-concrete-900">
                  Merhaba! — Hello!{' '}
                  <span className="bg-mustard-100 text-mustard-800 border-b-2 border-mustard-400 px-0.5 font-medium hover:bg-mustard-200 cursor-pointer">
                    merhaba
                  </span>{' '}
                  is the standard greeting.
                </p>
                <span className="absolute right-0 top-1.5 font-mono text-xs text-concrete-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  00:00
                </span>
              </div>
              <div className="group relative pl-4 py-1.5 border-l-2 border-concrete-300 hover:border-vermilion-500 transition-colors mb-2">
                <p className="text-base text-concrete-900">
                  Verb conjugation:{' '}
                  <span className="bg-bauhaus-100 text-bauhaus-800 font-mono text-sm px-0.5">-iyor</span>{' '}
                  is the present continuous suffix.
                </p>
                <span className="absolute right-0 top-1.5 font-mono text-xs text-concrete-300 opacity-0 group-hover:opacity-100 transition-opacity">
                  02:15
                </span>
              </div>
            </div>

            {/* AI blocks — inserted from AI assistant */}
            {aiBlocks.map((block) => (
              <AiBlockView
                key={block.id}
                block={block}
                onDismiss={() => handleAiBlockDismiss(block.id)}
                onContentChange={handleAiBlockContentChange}
              />
            ))}

            {/* Main writing area — fills remaining space, auto-resizes to content */}
            <textarea
              value={whiteboardContent}
              onChange={handleWhiteboardChange}
              className="w-full text-base text-concrete-900 bg-white resize-none outline-none placeholder:text-concrete-300 block"
              style={{
                minHeight: 'calc(100vh - 280px)',
                fieldSizing: 'content',
              } as React.CSSProperties}
              placeholder="Start writing your lesson notes here… (ç ğ ı ö ş ü İ)"
            />
          </div>

          {/* Formatting toolbar */}
          <div className="h-10 border-t border-concrete-200 bg-concrete-50 flex items-center px-4 gap-1 shrink-0">
            <div className="flex items-center gap-0.5 mr-3">
              {[
                { icon: Bold, label: 'Bold' },
                { icon: Italic, label: 'Italic' },
                { icon: Underline, label: 'Underline' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  title={label}
                  className="w-7 h-7 flex items-center justify-center text-concrete-500 hover:text-concrete-900 hover:border hover:border-concrete-300 transition-colors"
                >
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-0.5 mr-3 border-l border-concrete-200 pl-3">
              {[
                { icon: Heading1, label: 'H1' },
                { icon: Heading2, label: 'H2' },
              ].map(({ icon: Icon, label }) => (
                <button
                  key={label}
                  title={label}
                  className="w-7 h-7 flex items-center justify-center text-concrete-500 hover:text-concrete-900 hover:border hover:border-concrete-300 transition-colors"
                >
                  <Icon size={14} strokeWidth={1.5} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-0.5 border-l border-concrete-200 pl-3">
              <button
                title="Add vocabulary"
                className="flex items-center gap-1 px-2 h-7 text-xs font-mono text-mustard-600 hover:border hover:border-mustard-300 hover:bg-mustard-50 transition-colors"
              >
                <BookMarked size={12} strokeWidth={1.5} />
                Vocab
              </button>
              <button
                title="Add grammar annotation"
                className="flex items-center gap-1 px-2 h-7 text-xs font-mono text-bauhaus-600 hover:border hover:border-bauhaus-300 hover:bg-bauhaus-50 transition-colors"
              >
                <Tag size={12} strokeWidth={1.5} />
                Gram
              </button>
            </div>
            <div className="ml-auto">
              <button
                onClick={() => setSidePanelTab('ai')}
                className="flex items-center gap-1.5 px-3 h-7 text-xs font-mono text-vermilion-500 border border-vermilion-300 hover:bg-vermilion-50 transition-colors"
              >
                <Sparkles size={12} strokeWidth={1.5} />
                AI Assist
              </button>
            </div>
          </div>
        </div>

        {/* ── Side panel ── */}
        <div className="w-[280px] border-l border-concrete-200 bg-concrete-50 flex flex-col shrink-0">
          {/* Tab bar */}
          <div className="flex border-b border-concrete-200 shrink-0">
            {(['vocab', 'grammar', 'ai'] as const).map((tab) => {
              const badge = tab === 'vocab' ? pendingVocab : tab === 'grammar' ? pendingGrammar : 0
              return (
                <button
                  key={tab}
                  onClick={() => setSidePanelTab(tab)}
                  className={cn(
                    'flex-1 py-2 text-xs font-mono uppercase tracking-[0.05em] transition-colors relative',
                    sidePanelTab === tab
                      ? 'text-concrete-900 border-b-2 border-vermilion-500 -mb-px'
                      : 'text-concrete-400 hover:text-concrete-700'
                  )}
                >
                  {tab === 'ai' ? 'AI' : tab}
                  {badge > 0 && (
                    <span className="absolute top-1.5 right-2 w-1.5 h-1.5 rounded-full bg-vermilion-400" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Panel content — fills remaining height */}
          <div className="flex-1 overflow-hidden flex flex-col">
            {sidePanelTab === 'vocab' && (
              <VocabPanel
                items={vocabItems}
                isScanning={isScanning}
                onConfirm={(id) => setVocabItems((prev) => prev.map((v) => v.id === id ? { ...v, confirmed: true } : v))}
                onDismiss={(id) => setVocabItems((prev) => prev.filter((v) => v.id !== id))}
              />
            )}
            {sidePanelTab === 'grammar' && (
              <GrammarPanel
                items={grammarItems}
                isScanning={isScanning}
                onConfirm={(id) => setGrammarItems((prev) => prev.map((g) => g.id === id ? { ...g, confirmed: true } : g))}
                onDismiss={(id) => setGrammarItems((prev) => prev.filter((g) => g.id !== id))}
              />
            )}
            {sidePanelTab === 'ai' && (
              <AiPanel
                whiteboardContent={whiteboardContent}
                vocabContext={vocabContext}
                grammarContext={grammarContext}
                onInsertToWhiteboard={handleInsertToWhiteboard}
              />
            )}
          </div>
        </div>
      </div>

      {/* Share modal */}
      {shareModalOpen && (
        <ShareModal url={shareUrl} onClose={() => setShareModalOpen(false)} />
      )}
    </div>
  )
}
