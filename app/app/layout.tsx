import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { seedDefaultPillars } from '@/lib/db/seed'
import { BottomNav } from '@/components/app/bottom-nav'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { userId } = await auth()
  if (!userId) redirect('/sign-in')

  await seedDefaultPillars(userId)

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#0F0E0C',
        color: '#E8E4DC',
        fontFamily: 'Georgia, serif',
      }}
    >
      <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
        {/* Ambient glow */}
        <div
          style={{
            position: 'fixed',
            top: '-150px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(232,213,183,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />

        {/* Main content */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            paddingBottom: '96px',
            position: 'relative',
            zIndex: 10,
          }}
        >
          {children}
        </div>

        <BottomNav />
      </div>
    </div>
  )
}
