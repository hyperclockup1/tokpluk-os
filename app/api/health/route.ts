import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { sql } from 'drizzle-orm'
import Anthropic from '@anthropic-ai/sdk'

export async function GET() {
  const results = { neon: 'error', clerk: 'error', anthropic: 'error' }

  try {
    await db.execute(sql`SELECT 1`)
    results.neon = 'ok'
  } catch {}

  try {
    await import('@clerk/nextjs/server')
    results.clerk = 'ok'
  } catch {}

  try {
    const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
    await client.messages.create({
      model: process.env.ANTHROPIC_MODEL ?? 'claude-sonnet-4-5',
      max_tokens: 10,
      messages: [{ role: 'user', content: 'ping' }],
    })
    results.anthropic = 'ok'
  } catch {}

  const allOk = Object.values(results).every((v) => v === 'ok')

  return NextResponse.json(
    { ...results, timestamp: new Date().toISOString() },
    { status: allOk ? 200 : 500 }
  )
}
