import {
  pgTable,
  uuid,
  text,
  integer,
  real,
  boolean,
  timestamp,
  date,
  jsonb,
  unique,
  index,
} from 'drizzle-orm/pg-core'

export const pillars = pgTable(
  'pillars',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    key: text('key').notNull(), // work | growth | health | relation | finance
    name: text('name').notNull(),
    color: text('color'),
    icon: text('icon'),
    isActive: boolean('is_active').notNull().default(true),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
  },
  (t) => [
    unique('pillars_user_key_unique').on(t.userId, t.key),
    index('pillars_user_id_idx').on(t.userId),
  ]
)

export const entries = pgTable(
  'entries',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    content: text('content').notNull(),
    pillarKey: text('pillar_key').notNull(),
    mood: integer('mood'), // 1–5
    tags: jsonb('tags').$type<string[]>().default([]),
    aiAnalysis: jsonb('ai_analysis').$type<Record<string, unknown>>(),
    entryDate: date('entry_date').notNull(),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
  },
  (t) => [
    index('entries_user_id_idx').on(t.userId),
    index('entries_entry_date_idx').on(t.entryDate),
    index('entries_pillar_key_idx').on(t.pillarKey),
  ]
)

export const goals = pgTable(
  'goals',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    pillarKey: text('pillar_key').notNull(),
    title: text('title').notNull(),
    description: text('description'),
    quarter: text('quarter').notNull(), // e.g. "2024-Q1"
    year: integer('year').notNull(),
    progress: real('progress').notNull().default(0),
    isCompleted: boolean('is_completed').notNull().default(false),
    targetDate: date('target_date'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
  },
  (t) => [
    index('goals_user_id_idx').on(t.userId),
    index('goals_pillar_key_idx').on(t.pillarKey),
    index('goals_quarter_idx').on(t.quarter),
  ]
)

export const weeklyReviews = pgTable(
  'weekly_reviews',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    weekStart: date('week_start').notNull(),
    weekEnd: date('week_end').notNull(),
    highlights: text('highlights'),
    challenges: text('challenges'),
    insights: text('insights'),
    aiSummary: text('ai_summary'),
    aiAnalysis: jsonb('ai_analysis').$type<Record<string, unknown>>(),
    mood: integer('mood'),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
  },
  (t) => [
    index('weekly_reviews_user_id_idx').on(t.userId),
    unique('weekly_reviews_user_week_unique').on(t.userId, t.weekStart),
  ]
)

export const crystallizations = pgTable(
  'crystallizations',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    title: text('title').notNull(),
    insight: text('insight').notNull(),
    sourceEntryIds: jsonb('source_entry_ids').$type<string[]>().default([]),
    pillarKey: text('pillar_key'),
    aiGenerated: boolean('ai_generated').notNull().default(false),
    createdAt: timestamp('created_at').notNull().defaultNow(),
    updatedAt: timestamp('updated_at').notNull().defaultNow(),
    deletedAt: timestamp('deleted_at'),
  },
  (t) => [
    index('crystallizations_user_id_idx').on(t.userId),
  ]
)

export const aiUsageLog = pgTable(
  'ai_usage_log',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: text('user_id').notNull(),
    feature: text('feature').notNull(),
    model: text('model').notNull(),
    inputTokens: integer('input_tokens').notNull().default(0),
    outputTokens: integer('output_tokens').notNull().default(0),
    durationMs: integer('duration_ms').notNull().default(0),
    createdAt: timestamp('created_at').notNull().defaultNow(),
  },
  (t) => [
    index('ai_usage_log_user_id_idx').on(t.userId),
    index('ai_usage_log_feature_idx').on(t.feature),
  ]
)

export type Pillar = typeof pillars.$inferSelect
export type Entry = typeof entries.$inferSelect
export type Goal = typeof goals.$inferSelect
export type WeeklyReview = typeof weeklyReviews.$inferSelect
export type Crystallization = typeof crystallizations.$inferSelect
export type AiUsageLog = typeof aiUsageLog.$inferSelect
