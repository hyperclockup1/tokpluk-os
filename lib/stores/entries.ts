import { useMemo } from 'react'
import { create } from 'zustand'
import type { Entry } from '@/lib/db/schema'

type AnalyzeResult = {
  pillarId: string | null
  pillarKey: string
  entryType: string
  insight: string | null
  sentiment: string | null
  tags: string[]
}

type EntriesState = {
  entries: Entry[]
  isLoading: boolean
  hasMore: boolean

  fetchEntries: () => Promise<void>
  addEntry: (data: Record<string, unknown>) => Promise<Entry>
  updateEntry: (id: string, patch: Record<string, unknown>) => Promise<void>
  deleteEntry: (id: string) => Promise<void>
  analyzeContent: (content: string) => Promise<AnalyzeResult>
}

export const useEntriesStore = create<EntriesState>((set, get) => ({
  entries: [],
  isLoading: false,
  hasMore: true,

  fetchEntries: async () => {
    set({ isLoading: true })
    try {
      const res = await fetch('/api/entries')
      if (!res.ok) return
      const data = await res.json()
      const entries: Entry[] = data.entries ?? []
      set({ entries, hasMore: entries.length === 50 })
    } finally {
      set({ isLoading: false })
    }
  },

  addEntry: async (data) => {
    const res = await fetch('/api/entries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const { entry } = await res.json()
    set((s) => ({ entries: [entry, ...s.entries] }))
    return entry
  },

  updateEntry: async (id, patch) => {
    const res = await fetch(`/api/entries/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patch),
    })
    const { entry } = await res.json()
    set((s) => ({
      entries: s.entries.map((e) => (e.id === id ? entry : e)),
    }))
  },

  deleteEntry: async (id) => {
    set((s) => ({ entries: s.entries.filter((e) => e.id !== id) }))
    await fetch(`/api/entries/${id}`, { method: 'DELETE' })
  },

  analyzeContent: async (content) => {
    const res = await fetch('/api/entries/analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    })
    return res.json()
  },
}))

export const useThisWeekEntries = (): Entry[] => {
  const entries = useEntriesStore((s) => s.entries)
  return useMemo(() => {
    const since = Date.now() - 7 * 24 * 60 * 60 * 1000
    return entries.filter((e) => new Date(e.createdAt).getTime() >= since)
  }, [entries])
}
