import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { entries } from '@/lib/db/schema'
import { and, desc, eq, isNull } from 'drizzle-orm'

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const body = await req.json()
    const {
      content,
      pillarId,
      entryType = 'Reflection',
      aiInsight,
      aiTags,
      aiSentiment,
      aiRawResponse,
      mood,
    } = body

    if (!content || content.length < 3 || content.length > 5000) {
      return NextResponse.json({ error: 'content must be 3–5000 characters' }, { status: 400 })
    }

    const aiAnalysis =
      aiInsight || aiSentiment || aiRawResponse || entryType
        ? { entryType, insight: aiInsight, sentiment: aiSentiment, raw: aiRawResponse }
        : undefined

    const [entry] = await db
      .insert(entries)
      .values({
        userId,
        content,
        pillarKey: pillarId ?? 'growth',
        mood: mood ?? null,
        tags: aiTags ?? [],
        aiAnalysis,
        entryDate: new Date().toISOString().slice(0, 10),
      })
      .returning()

    return NextResponse.json({ entry }, { status: 201 })
  } catch (error) {
    console.error('[api/entries POST]', error)
    return NextResponse.json({ error: 'Failed to create entry' }, { status: 500 })
  }
}

export async function GET(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { searchParams } = new URL(req.url)
    const limit = Math.min(Number(searchParams.get('limit') ?? 50), 100)
    const pillarId = searchParams.get('pillarId')

    const conditions = [eq(entries.userId, userId), isNull(entries.deletedAt)]
    if (pillarId) conditions.push(eq(entries.pillarKey, pillarId))

    const rows = await db
      .select()
      .from(entries)
      .where(and(...conditions))
      .orderBy(desc(entries.createdAt))
      .limit(limit)

    return NextResponse.json({ entries: rows })
  } catch (error) {
    console.error('[api/entries GET]', error)
    return NextResponse.json({ error: 'Failed to fetch entries' }, { status: 500 })
  }
}
