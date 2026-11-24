import '@config/env.js'

import Groq from 'groq-sdk'
import CreateError from 'http-errors'

import logger from '@utils/logger.js'

/**
 * Best first. Each model has its own rate limit, so the next one also helps
 * when the first is busy. GROQ_MODEL (optional) is tried before these.
 */
const PREFERRED_MODELS = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
  'qwen/qwen3.8-27b'
]

// Clients wait 30 seconds
const TOTAL_TIMEOUT_MS = 25_000
const ATTEMPT_TIMEOUT_MS = 12_000
const MIN_ATTEMPT_MS = 2_000
const MODEL_LIST_TTL_MS = 60 * 60 * 1000

const MAX_ANSWER_TOKENS = 1200

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

export const unavailable = () =>
  CreateError(503, 'The assistant is currently unavailable', { expose: true })

let groqClient: Groq | null = null

const getGroqClient = (): Groq => {
  if (!groqClient) {
    const apiKey = process.env.GROQ_API_KEY
    if (!apiKey) {
      logger.error('GROQ_API_KEY environment variable is missing')
      throw unavailable()
    }
    groqClient = new Groq({ apiKey, maxRetries: 0 })
  }
  return groqClient
}

/** Reasoning is switched off or kept low: answers should be quick and short */
const modelOptions = (model: string): Record<string, unknown> => {
  if (model.startsWith('openai/gpt-oss')) {
    return { reasoning_effort: 'low', include_reasoning: false }
  }
  if (model.startsWith('qwen/')) {
    return { reasoning_effort: 'none', reasoning_format: 'hidden' }
  }
  return {}
}

// Providers retire models. A missing one is skipped for a while.
const missingUntil = new Map<string, number>()
let discovered: { models: string[]; until: number } | null = null

const isMissing = (model: string): boolean =>
  (missingUntil.get(model) ?? 0) > Date.now()

const NOT_CHAT = /whisper|tts|orpheus|guard|embed|speech|vision|compound/i

/** Asks the provider what this key can use, when every known model is gone */
const discoverModels = async (timeout: number): Promise<string[]> => {
  if (discovered && discovered.until > Date.now()) return discovered.models
  try {
    const list = await getGroqClient().models.list({ timeout })
    const models = list.data
      .filter((m: any) => m.active !== false && !NOT_CHAT.test(m.id))
      .map((m) => m.id)
    discovered = { models, until: Date.now() + MODEL_LIST_TTL_MS }
    logger.warn(`Configured chat models are gone; available: ${models}`)
    return models
  } catch (error: any) {
    logger.error(`Cannot list Groq models: ${error?.message}`)
    return []
  }
}

const isModelGone = (error: any): boolean => {
  const code = error?.error?.error?.code ?? error?.code
  return (
    error?.status === 404 ||
    code === 'model_not_found' ||
    code === 'model_decommissioned'
  )
}

const cleanAnswer = (text: string | null | undefined): string =>
  (text ?? '').replace(/<think>[\s\S]*?(<\/think>|$)/g, '').trim()

/** Returns the first answer any available model gives */
export const complete = async (messages: ChatMessage[]): Promise<string> => {
  const client = getGroqClient()
  const deadline = Date.now() + TOTAL_TIMEOUT_MS
  const custom = process.env.GROQ_MODEL?.trim()
  const queue = [...new Set([...(custom ? [custom] : []), ...PREFERRED_MODELS])]
  const tried = new Set<string>()
  let onlyMissing = true

  for (;;) {
    let model = queue.find((m) => !tried.has(m) && !isMissing(m))
    const timeLeft = deadline - Date.now()
    if (timeLeft < MIN_ATTEMPT_MS) break

    if (!model && onlyMissing) {
      const extra = await discoverModels(Math.min(timeLeft, 5_000))
      model = extra.find((m) => !tried.has(m) && !isMissing(m))
      queue.push(...extra)
    }
    if (!model) break
    tried.add(model)

    try {
      const res: any = await client.chat.completions.create(
        {
          model,
          messages,
          temperature: 0.5,
          max_completion_tokens: MAX_ANSWER_TOKENS,
          ...modelOptions(model)
        } as any,
        {
          timeout: Math.max(
            MIN_ATTEMPT_MS,
            Math.min(ATTEMPT_TIMEOUT_MS, deadline - Date.now())
          )
        }
      )
      const answer = cleanAnswer(res.choices?.[0]?.message?.content)
      if (answer) return answer
      onlyMissing = false
      logger.error(`Groq model ${model} returned an empty answer`)
    } catch (error: any) {
      logger.error(`Groq API error (${model}): ${error?.message}`)
      if (isModelGone(error)) {
        missingUntil.set(model, Date.now() + MODEL_LIST_TTL_MS)
        continue
      }
      onlyMissing = false
      // A rejected key fails for every model
      if (error?.status === 401) break
    }
  }
  throw unavailable()
}
