/**
 * Content scanner: auto-detects vocabulary and grammar from whiteboard text.
 * Calls /api/ai/scan-content on a 5-second debounce.
 */

export interface DetectedVocab {
  turkish: string
  english: string
  cefr_level: string
}

export interface DetectedGrammar {
  rule_name: string
  explanation: string
  examples: string[]
  cefr_level: string
}

export interface ScanResult {
  vocabulary: DetectedVocab[]
  grammar: DetectedGrammar[]
}

export async function scanWhiteboardContent(text: string): Promise<ScanResult> {
  const res = await fetch('/api/ai/scan-content', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text }),
  })
  if (!res.ok) return { vocabulary: [], grammar: [] }
  return res.json() as Promise<ScanResult>
}
