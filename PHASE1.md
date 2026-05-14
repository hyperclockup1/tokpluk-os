# Phase 1: Setup & Infrastructure - All Prompts

## Checklist
- [x] Prompt 1.1: Next.js project + dependencies
- [x] Prompt 1.2: .env.local setup
- [x] Prompt 1.3: Drizzle schema (lib/db/schema.ts, lib/db/index.ts, drizzle.config.ts)
- [x] Prompt 1.4: Run db:push migration
- [x] Prompt 1.5: Seed function (lib/db/seed.ts)
- [ ] **Prompt 1.6: Clerk middleware (middleware.ts)**
- [ ] Prompt 1.7: Sign-in page (app/sign-in/[[...sign-in]]/page.tsx + app/layout.tsx update)
- [ ] Prompt 1.8: App shell layout (app/app/layout.tsx)
- [ ] Prompt 1.9: Bottom navigation (components/app/bottom-nav.tsx)
- [ ] Prompt 1.10: Placeholder pages + health check API
- [ ] Prompt 1.11: Deploy to Vercel

---

## Prompt 1.6: Clerk Middleware

**File:** middleware.ts (root level)

**Task:** Create Next.js middleware with Clerk auth

```typescript
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isProtectedRoute = createRouteMatcher(['/app(.*)'])

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) {
    await auth.protect()
  }
})

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}
```

**Requirements:**
- Use @clerk/nextjs/server (v6+)
- Protect all /app/* routes
- Allow /sign-in and public routes
- TypeScript

---

## Prompt 1.7: Sign-in Page + ClerkProvider

**Files:**
1. app/layout.tsx (update)
2. app/sign-in/[[...sign-in]]/page.tsx (create)

**Task:**

1. app/layout.tsx:
   - Import ClerkProvider from '@clerk/nextjs'
   - Wrap <html> with <ClerkProvider>
   - Add Noto Serif Thai font from next/font/google
   - Set up CSS variables for font-family

2. app/sign-in/[[...sign-in]]/page.tsx:
   - Full screen dark layout (bg #0F0E0C)
   - Center vertical: logo + tagline + Clerk SignIn component
   - Logo: "ตกผลึก" (32px, Georgia serif, color #E8D5B7)
   - Tagline: "บันทึก. ตกผลึก. เดินต่อ." (14px, color #4A4845)
   - Override Clerk appearance for dark theme:
     - colorBackground: #141210
     - colorInputBackground: #1A1A18
     - colorInputText: #E8E4DC
     - colorPrimary: #E8D5B7
     - borderRadius: 10px
     - fontFamily: Georgia, serif

**Requirements:**
- TypeScript
- No heavy borders/shadows
- Use next/font for Noto Serif Thai
- CSS variables in root layout

---

## Prompt 1.8: App Shell Layout

**File:** app/app/layout.tsx

**Task:**
- Get current user from Clerk (auth, currentUser)
- Redirect if no userId
- Call seedDefaultPillars(userId) on mount
- Layout structure:
  - bg #0F0E0C full screen
  - max-width 600px center
  - Ambient glow: fixed position top center, radial-gradient
  - Main content: flex-1, overflow-y-auto, pb-24, z-10
  - <BottomNav /> fixed bottom (client component)

**Requirements:**
- Server component
- Import seedDefaultPillars from lib/db/seed.ts
- Use @clerk/nextjs/server for auth()
- Render {children} in scrollable container
- BottomNav placeholder for now

---

## Prompt 1.9: Bottom Navigation

**File:** components/app/bottom-nav.tsx ("use client")

**Task:**
- 4 tabs: capture (◈), goals (▲), weekly (○), tokpluk (✦)
- Routes: /app/capture, /app/goals, /app/weekly, /app/tokpluk
- Fixed bottom, position across 600px container
- Active state: gold color #E8D5B7 + top border line
- Inactive: dark gray #333333
- Use usePathname() from next/navigation
- Smooth color transition 0.2s

**Requirements:**
- "use client"
- TypeScript
- Mobile responsive
- Labels in Thai (บันทึก, เป้าหมาย, สรุปสัปดาห์, ตกผลึก)

---

## Prompt 1.10: Placeholder Pages + Health Check API

**Files:**
1. app/app/page.tsx
2. app/app/capture/page.tsx
3. app/app/goals/page.tsx
4. app/app/weekly/page.tsx
5. app/app/tokpluk/page.tsx
6. app/api/health/route.ts

**Task:**

1. app/app/page.tsx:
   - Redirect to /app/capture

2. Four placeholder pages (server component each):
   - capture: eyebrow "ตกผลึก Personal OS", title "บันทึกวันนี้"
   - goals: eyebrow "ไตรมาสนี้", title "เป้าหมาย"
   - weekly: eyebrow "สัปดาห์นี้", title "สรุปสัปดาห์"
   - tokpluk: eyebrow "ความหมายที่ลึกกว่า", title "ตกผลึก"
   - Body: "✦ หน้านี้กำลังพัฒนา" (center, gray text)

3. app/api/health/route.ts (GET):
   - Check Neon: SELECT 1 from db
   - Check Clerk: auth() has userId
   - Check Anthropic: call messages.create simple test
   - Return: { neon: 'ok'|'error', clerk: 'ok'|'error', anthropic: 'ok'|'error', timestamp }
   - Status 200 if all ok, 500 if any fail
   - Don't expose error details

**Requirements:**
- All UI text in Thai
- Server components except API route
- Health check doesn't need auth
- Placeholder layout: padding 32px 22px 0

---

## Prompt 1.11: Deploy to Vercel

**Task:**

1. Git push to GitHub:
   ```powershell
   git add -A
   git commit -m "feat: phase 1 complete - auth + app shell"
   git push
   ```

2. Vercel import:
   - Go to https://vercel.com
   - Import GitHub repo tokpluk-os
   - Add all env vars from .env.local
   - Change NEXT_PUBLIC_APP_URL to https://tokpluk-os.vercel.app
   - Deploy

3. Clerk configuration:
   - Clerk Dashboard → Domains → Add https://tokpluk-os.vercel.app
   - Clerk Dashboard → Redirects:
     - Sign-in: /sign-in
     - After sign-in: /app/capture
     - After sign-up: /app/capture

4. Test:
   - Open https://tokpluk-os.vercel.app
   - Should redirect to /sign-in
   - Login with magic link
   - Should redirect to /app/capture
   - Bottom nav should show 4 tabs
   - /api/health should return all ok

**Requirements:**
- Git commit before deploy
- All env vars set in Vercel
- Clerk domain and redirects configured
- Tag: git tag v0.1-phase1

---

## Next: Phase 2

After Phase 1 complete:
- Test login on production
- Update CLAUDE.md checklist
- Create PHASE2.md with all Phase 2 prompts
- Start Prompt 2.1: Type Definitions
