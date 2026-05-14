import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'
import { db } from '@/lib/db'
import { pillars, aiUsageLog } from '@/lib/db/schema'
import { and, eq, isNull } from 'drizzle-orm'

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
const MODEL = process.env.ANTHROPIC_MODEL ?? 'claude-sonnet-4-5'

const FALLBACK = { pillarId: null, pillarKey: 'growth', entryType: 'Reflection', insight: null, sentiment: null, tags: [] }

const SYSTEM_PROMPT = `Analyze the journal entry and respond with JSON only, no markdown:
{ pillarKey, entryType, insight, sentiment, tags }
pillarKey: one of work/growth/health/relation/finance
entryType: one of Progress/Reflection/Friction
insight: short observation max 15 words
sentiment: positive/neutral/negative/mixed
tags: array of 2-4 short tags`

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { content } = await req.json()
  if (!content || content.length < 12) {
    return NextResponse.json({ error: 'content must be at least 12 characters' }, { status: 400 })
  }

  const userPillars = await db
    .select()
    .from(pillars)
    .where(and(eq(pillars.userId, userId), isNull(pillars.deletedAt)))

  const start = Date.now()
  let inputTokens = 0
  let outputTokens = 0

  try {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 256,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content }],
    })

    inputTokens = response.usage.input_tokens
    outputTokens = response.usage.output_tokens

    const raw = (response.content[0] as { type: string; text: string }).text
      .replace(/^```(?:json)?\n?/i, '')
      .replace(/\n?```$/i, '')
      .trim()

    const parsed = JSON.parse(raw)
    const { pillarKey, entryType, insight, sentiment, tags } = parsed

    const matchedPillar = userPillars.find((p) => p.key === pillarKey)

    await db.insert(aiUsageLog).values({
      userId,
      feature: 'analyze_entry',
      model: MODEL,
      inputTokens,
      outputTokens,
      durationMs: Date.now() - start,
    })

    return NextResponse.json({
      pillarId: matchedPillar?.id ?? null,
      pillarKey: pillarKey ?? 'growth',
      entryType: entryType ?? 'Reflection',
      insight: insight ?? null,
      sentiment: sentiment ?? null,
      tags: tags ?? [],
    })
  } catch (error) {
    console.error('[api/entries/analyze]', error)

    await db.insert(aiUsageLog).values({
      userId,
      feature: 'analyze_entry',
      model: MODEL,
      inputTokens,
      outputTokens,
      durationMs: Date.now() - start,
    }).catch(() => {})

    return NextResponse.json(FALLBACK)
  }
}
