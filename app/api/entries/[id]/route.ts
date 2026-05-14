import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { entries } from '@/lib/db/schema'
import { and, eq } from 'drizzle-orm'

type Params = { params: Promise<{ id: string }> }

export async function PATCH(req: Request, { params }: Params) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params
    const body = await req.json()
    const { content, pillarId, entryType, mood, aiInsight, aiTags } = body

    const updates: Record<string, unknown> = { updatedAt: new Date() }
    if (content !== undefined) updates.content = content
    if (pillarId !== undefined) updates.pillarKey = pillarId
    if (mood !== undefined) updates.mood = mood
    if (aiTags !== undefined) updates.tags = aiTags
    if (entryType !== undefined || aiInsight !== undefined) {
      updates.aiAnalysis = { entryType, insight: aiInsight }
    }

    const [entry] = await db
      .update(entries)
      .set(updates)
      .where(and(eq(entries.id, id), eq(entries.userId, userId)))
      .returning()

    if (!entry) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json({ entry })
  } catch (error) {
    console.error('[api/entries/[id] PATCH]', error)
    return NextResponse.json({ error: 'Failed to update entry' }, { status: 500 })
  }
}

export async function DELETE(_req: Request, { params }: Params) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  try {
    const { id } = await params

    const [entry] = await db
      .update(entries)
      .set({ deletedAt: new Date() })
      .where(and(eq(entries.id, id), eq(entries.userId, userId)))
      .returning()

    if (!entry) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    return NextResponse.json({ ok: true })
  } catch (error) {
    console.error('[api/entries/[id] DELETE]', error)
    return NextResponse.json({ error: 'Failed to delete entry' }, { status: 500 })
  }
}
