import { symbols } from '@adonisjs/auth'
import { SessionGuardUser, SessionUserProviderContract } from '@adonisjs/auth/types/session'
import { eq } from 'drizzle-orm'

import Users from '#schemas/user'
import db from '#services/db'

export class SessionDrizzleUserProvider implements SessionUserProviderContract<
  typeof Users.$inferSelect
> {
  declare [symbols.PROVIDER_REAL_USER]: typeof Users.$inferSelect

  async createUserForGuard(
    user: typeof Users.$inferSelect
  ): Promise<SessionGuardUser<typeof Users.$inferSelect>> {
    return {
      getId() {
        return user.id
      },
      getOriginal() {
        return user
      },
    }
  }

  async findById(identifier: number): Promise<SessionGuardUser<typeof Users.$inferSelect> | null> {
    const users = await db.select().from(Users).where(eq(Users.id, identifier)).limit(1)
    if (!users.length) return null

    return this.createUserForGuard(users[0])
  }
}
