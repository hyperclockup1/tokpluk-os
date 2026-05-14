'use client'

import { useThisWeekEntries } from '@/lib/stores/entries'
import { PILLAR_KEYS, PILLAR_META } from '@/lib/constants/pillars'

export function WeeklyPillarCounter() {
  const weekEntries = useThisWeekEntries()

  const counts = PILLAR_KEYS.reduce<Record<string, number>>((acc, key) => {
    acc[key] = weekEntries.filter((e) => e.pillarKey === key).length
    return acc
  }, {})

  return (
    <div>
      <div style={{ fontSize: '10px', color: '#4A4845', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '10px' }}>
        This Week
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        {PILLAR_KEYS.map((key) => {
          const meta = PILLAR_META[key]
          const count = counts[key]
          const active = count > 0

          return (
            <div
              key={key}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '4px',
                padding: '10px 4px',
                borderRadius: '10px',
                border: `1px solid ${active ? meta.color + '33' : '#181816'}`,
                backgroundColor: active ? meta.color + '0A' : '#0E0D0C',
                transition: 'border-color 0.3s, background-color 0.3s',
              }}
            >
              <span style={{ fontSize: '14px', color: active ? meta.color : '#3A3835' }}>
                {meta.icon}
              </span>
              <span style={{ fontSize: '9px', color: active ? meta.color : '#3A3835', fontFamily: 'Georgia, serif' }}>
                {meta.label}
              </span>
              <span style={{ fontSize: '13px', color: active ? meta.color : '#2A2826', fontFamily: 'Georgia, serif' }}>
                {count}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
