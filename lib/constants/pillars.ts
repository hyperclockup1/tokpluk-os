import type { PillarKey, PillarMeta } from '@/lib/types/app'

export const PILLAR_META: Record<PillarKey, PillarMeta> = {
  work:     { key: 'work',     label: 'work',     icon: '✦', color: '#E8D5B7', displayOrder: 1 },
  growth:   { key: 'growth',   label: 'growth',   icon: '◈', color: '#93C5D4', displayOrder: 2 },
  health:   { key: 'health',   label: 'health',   icon: '○', color: '#88C9A0', displayOrder: 3 },
  relation: { key: 'relation', label: 'relation', icon: '◇', color: '#D4849C', displayOrder: 4 },
  finance:  { key: 'finance',  label: 'finance',  icon: '▲', color: '#B49DCC', displayOrder: 5 },
}

export const PILLAR_KEYS = Object.keys(PILLAR_META) as PillarKey[]

export function getPillarMeta(key: PillarKey): PillarMeta {
  return PILLAR_META[key] ?? PILLAR_META.growth
}
