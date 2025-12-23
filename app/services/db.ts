import { drizzle } from 'drizzle-orm/node-postgres'

import env from '#start/env'

const db = drizzle({ connection: env.get('DATABASE_URL'), casing: 'snake_case' })

export default db
