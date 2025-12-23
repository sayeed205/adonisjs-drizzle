import { pgTable, integer, timestamp, varchar } from 'drizzle-orm/pg-core'

const Users = pgTable('users', {
  id: integer().primaryKey().generatedAlwaysAsIdentity({ startWith: 1 }),
  name: varchar(),
  email: varchar({ length: 254 }).notNull().unique(),
  password: varchar().notNull(),

  updated_at: timestamp().$onUpdate(() => new Date()),
  created_at: timestamp().defaultNow().notNull(),
  deleted_at: timestamp(),
})

export default Users
