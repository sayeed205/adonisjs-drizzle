import { pgTable, integer, timestamp } from 'drizzle-orm/pg-core'

export const users = pgTable('user', {
  id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1 }),

  updated_at: timestamp(),
  created_at: timestamp().defaultNow().notNull(),
  deleted_at: timestamp(),
})
