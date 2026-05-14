'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const TABS = [
  { icon: '◈', label: 'บันทึก',      route: '/app/capture' },
  { icon: '▲', label: 'เป้าหมาย',    route: '/app/goals'   },
  { icon: '○', label: 'สรุปสัปดาห์', route: '/app/weekly'  },
  { icon: '✦', label: 'ตกผลึก',      route: '/app/tokpluk' },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '600px',
          display: 'flex',
          justifyContent: 'space-around',
          backgroundColor: 'rgba(15,14,12,0.96)',
          backdropFilter: 'blur(12px)',
          borderTop: '1px solid #1A1A18',
          padding: '10px 0 20px',
        }}
      >
        {TABS.map(({ icon, label, route }) => {
          const active = pathname.startsWith(route)
          return (
            <Link
              key={route}
              href={route}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '4px 22px',
                color: active ? '#E8D5B7' : '#333333',
                textDecoration: 'none',
                transition: 'color 0.2s',
              }}
            >
              <span style={{ fontSize: '15px', lineHeight: 1 }}>{icon}</span>
              <span style={{ fontSize: '9px', fontFamily: 'Georgia, serif', marginTop: '4px' }}>
                {label}
              </span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
