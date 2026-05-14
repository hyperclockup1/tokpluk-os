export type PillarKey = 'work' | 'growth' | 'health' | 'relation' | 'finance'

export type EntryType = 'Progress' | 'Reflection' | 'Friction'

export type Sentiment = 'positive' | 'neutral' | 'negative' | 'mixed'

export type GoalPeriod = 'week' | 'month' | 'quarter' | 'year' | 'lifetime'

export type GoalStatus = 'active' | 'paused' | 'completed' | 'abandoned'

export type PillarMeta = {
  key: PillarKey
  label: string
  icon: string
  color: string
  displayOrder: number
}
