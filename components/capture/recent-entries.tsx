'use client'

import { useEffect } from 'react'
import { useEntriesStore } from '@/lib/stores/entries'
import { PILLAR_META } from '@/lib/constants/pillars'
import type { PillarKey } from '@/lib/types/app'

const OPACITIES = [1, 0.8, 0.6, 0.5]

function timeAgo(date: Date | string): string {
  const diffMs = Date.now() - new Date(date).getTime()
  const mins = Math.floor(diffMs / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`
  const days = Math.floor(hours / 24)
  return `${days} day${days === 1 ? '' : 's'} ago`
}

export function RecentEntries() {
  const { entries, isLoading, fetchEntries } = useEntriesStore()

  useEffect(() => {
    fetchEntries()
  }, [fetchEntries])

  const recent = entries.slice(0, 4)

  return (
    <div>
      <div style={{ fontSize: '10px', color: '#4A4845', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '10px' }}>
        Recent
      </div>

      {isLoading && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                height: '58px',
                borderRadius: '10px',
                backgroundColor: '#141210',
                border: '1px solid #181816',
                opacity: 1 - i * 0.2,
              }}
            />
          ))}
        </div>
      )}

      {!isLoading && recent.length === 0 && (
        <div style={{ textAlign: 'center', color: '#3A3835', fontSize: '13px', paddingTop: '24px' }}>
          No entries yet
        </div>
      )}

      {!isLoading && recent.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {recent.map((entry, i) => {
            const meta = PILLAR_META[entry.pillarKey as PillarKey] ?? PILLAR_META.growth
            const aiAnalysis = entry.aiAnalysis as Record<string, unknown> | null
            const entryType = (aiAnalysis?.entryType as string) ?? null

            return (
              <div
                key={entry.id}
                style={{
                  display: 'flex',
                  gap: '12px',
                  alignItems: 'flex-start',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  border: '1px solid #181816',
                  backgroundColor: '#0E0D0C',
                  opacity: OPACITIES[i],
                }}
              >
                {/* Pillar icon circle */}
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    border: `1px solid ${meta.color}33`,
                    backgroundColor: meta.color + '0A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    fontSize: '13px',
                    color: meta.color,
                  }}
                >
                  {meta.icon}
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      color: '#E8E4DC',
                      fontSize: '13px',
                      fontFamily: 'Georgia, serif',
                      lineHeight: '1.5',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {entry.content}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: '4px', alignItems: 'center' }}>
                    <span style={{ fontSize: '10px', color: '#4A4845' }}>
                      {timeAgo(entry.createdAt)}
                    </span>
                    {entryType && (
                      <span style={{ fontSize: '10px', color: meta.color + '99' }}>
                        {entryType}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
