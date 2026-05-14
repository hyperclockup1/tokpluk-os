# Tokpluk Personal OS - CLAUDE.md

## Stack
- Next.js 14 App Router + TypeScript + Tailwind CSS
- Neon (Postgres serverless) + Drizzle ORM
- Clerk (magic link auth)
- Anthropic Claude API (claude-sonnet-4-5)
- Vercel (hosting)
- OS: Windows

## Key Directories
- app/app/* - protected pages (capture, goals, weekly, tokpluk)
- app/api/* - API routes only (AI calls here, never in client)
- components/app/* - shared app components
- components/capture/* - capture screen components
- lib/db/* - Drizzle schema, db instance, seed
- lib/anthropic/* - Anthropic client + logger
- lib/stores/* - Zustand stores
- lib/constants/* - pillar metadata
- lib/utils/* - dates, toast helpers
- lib/hooks/* - keyboard, draft hooks
- lib/types/* - TypeScript types

## Design Tokens
- bg: #0F0E0C, accent: #E8D5B7, surface: #141210
- border: #1E1C1A, text: #E8E4DC, muted: #6A6460
- font: Georgia + Noto Serif Thai (serif only, never Inter)
- Pillar colors: work=#E8D5B7 growth=#93C5D4 health=#88C9A0 relation=#D4849C finance=#B49DCC
- Pillar icons: work=star growth=diamond health=circle relation=square finance=triangle

## Architecture Rules
1. AI calls via /api/* only - never from client components
2. Every table has userId (Clerk userId string)
3. Soft delete only - set deletedAt, never DELETE
4. Server component by default, "use client" only when needed
5. All UI text in Thai language
6. Every API route handles errors gracefully - AI failure = fallback, not crash
7. Log every AI call to aiUsageLog table

## Auth Pattern (Clerk)
```typescript
import { auth } from '@clerk/nextjs/server'
const { userId } = await auth()
if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
```

## Database Pattern (Drizzle)
```typescript
import { db } from '@/lib/db'
import { entries } from '@/lib/db/schema'
import { eq, desc, isNull, and } from 'drizzle-orm'

const rows = await db.select().from(entries)
  .where(and(eq(entries.userId, userId), isNull(entries.deletedAt)))
  .orderBy(desc(entries.createdAt))
  .limit(50)
```

## API Route Pattern
```typescript
import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  const { userId } = await auth()
  if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const body = await req.json()
    return NextResponse.json({ data }, { status: 201 })
  } catch (error) {
    console.error('[api/xxx]', error)
    return NextResponse.json({ error: 'Error' }, { status: 500 })
  }
}
```

## Phase 1 Status - COMPLETE
- [x] project setup
- [x] env vars
- [x] drizzle schema
- [x] db push
- [x] seed function
- [x] clerk middleware
- [x] sign-in page
- [x] app layout
- [x] bottom-nav + placeholder pages
- [x] health check API

## Phase 2 - Capture Core (CURRENT)
- [ ] Type definitions (lib/types/app.ts)
- [ ] Pillar constants (lib/constants/pillars.ts)
- [ ] POST /api/entries
- [ ] GET /api/entries
- [ ] PATCH /api/entries/[id]
- [ ] DELETE /api/entries/[id]
- [ ] POST /api/entries/analyze (AI auto-tag)
- [ ] Entries Zustand store
- [ ] Capture form UI (static)
- [ ] Capture form logic + AI
- [ ] Recent entries list
- [ ] Weekly pillar counter
- [ ] Deploy to Vercel

## Next Steps After Phase 2
- Phase 3: Goals
- Phase 4: Weekly Review + Crystallization
- Phase 5: Polish + Production