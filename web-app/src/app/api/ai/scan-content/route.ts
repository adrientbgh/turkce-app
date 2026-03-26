import { NextRequest } from 'next/server'
import { ChatAnthropic } from '@langchain/anthropic'
import { HumanMessage, SystemMessage } from '@langchain/core/messages'

export const runtime = 'nodejs'

const model = new ChatAnthropic({
  model: 'claude-haiku-4-5-20251001',
  apiKey: process.env.ANTHROPIC_API_KEY,
  maxTokens: 1024,
})

const SCAN_SYSTEM_PROMPT = `You are a Turkish language content analyzer embedded in a live lesson whiteboard.

Analyze the whiteboard text and detect:
1. Vocabulary pairs: Turkish words with English translations
   Look for: "word = translation", "word (translation)", "turkish — english", "turkish → english", or any identifiable vocab
2. Grammar rules being taught: suffixes, cases, tenses, rules
   Look for: suffix patterns like -yor/-iyor/-ecek, case explanations, verb conjugation tables

Respond with valid JSON only. No markdown fences, no preamble, no explanation outside JSON.

{
  "vocabulary": [
    {"turkish": "string", "english": "string", "cefr_level": "A1|A2|B1|B2|C1|C2"}
  ],
  "grammar": [
    {"rule_name": "string", "explanation": "string", "examples": ["string"], "cefr_level": "A1|A2|B1|B2|C1|C2"}
  ]
}

Rules:
- Only include items clearly present in the text, not guesses
- For cefr_level, estimate based on the complexity of the structure
- Keep explanations concise (1-2 sentences)
- If nothing relevant found for a category, return an empty array`

interface ScanResult {
  vocabulary: Array<{ turkish: string; english: string; cefr_level: string }>
  grammar: Array<{ rule_name: string; explanation: string; examples: string[]; cefr_level: string }>
}

export async function POST(req: NextRequest) {
  const { text } = (await req.json()) as { text?: string }

  if (!text?.trim() || text.trim().length < 10) {
    return Response.json({ vocabulary: [], grammar: [] })
  }

  try {
    const response = await model.invoke([
      new SystemMessage(SCAN_SYSTEM_PROMPT),
      new HumanMessage(`Analyze this whiteboard content:\n\n${text}`),
    ])

    const raw = typeof response.content === 'string'
      ? response.content
      : JSON.stringify(response.content)

    // Strip markdown fences and extract JSON
    const cleaned = raw.replace(/```(?:json)?\n?([\s\S]*?)\n?```/g, '$1').trim()
    const start = cleaned.search(/[{[]/)
    if (start === -1) return Response.json({ vocabulary: [], grammar: [] })
    const end = cleaned.lastIndexOf(cleaned[start] === '{' ? '}' : ']')
    if (end === -1) return Response.json({ vocabulary: [], grammar: [] })

    const result = JSON.parse(cleaned.slice(start, end + 1)) as ScanResult
    return Response.json({
      vocabulary: Array.isArray(result.vocabulary) ? result.vocabulary : [],
      grammar: Array.isArray(result.grammar) ? result.grammar : [],
    })
  } catch {
    return Response.json({ vocabulary: [], grammar: [] })
  }
}
