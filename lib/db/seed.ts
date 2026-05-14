import { db } from '@/lib/db'
import { pillars } from '@/lib/db/schema'
import { and, count, eq, isNull } from 'drizzle-orm'

const DEFAULT_PILLARS = [
  { key: 'work',     name: 'งาน',           icon: '✦', color: '#E8D5B7' },
  { key: 'growth',   name: 'เติบโต',         icon: '◈', color: '#93C5D4' },
  { key: 'health',   name: 'สุขภาพ',         icon: '○', color: '#88C9A0' },
  { key: 'relation', name: 'ความสัมพันธ์',   icon: '◇', color: '#D4849C' },
  { key: 'finance',  name: 'การเงิน',        icon: '▲', color: '#B49DCC' },
] as const

export async function seedDefaultPillars(userId: string): Promise<void> {
  const [{ value: existing }] = await db
    .select({ value: count() })
    .from(pillars)
    .where(and(eq(pillars.userId, userId), isNull(pillars.deletedAt)))

  if (existing > 0) return

  await db
    .insert(pillars)
    .values(DEFAULT_PILLARS.map((p) => ({ ...p, userId })))
    .onConflictDoNothing()
}
