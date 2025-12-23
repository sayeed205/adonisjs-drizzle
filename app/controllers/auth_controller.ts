import hash from '@adonisjs/core/services/hash'

import type { HttpContext } from '@adonisjs/core/http'

import { loginValidator, signupValidator } from '#validators/auth'
import db from '#services/db'
import Users from '#schemas/user'
import { eq } from 'drizzle-orm'

export default class AuthController {
  async signupPage({ inertia }: HttpContext) {
    return inertia.render('auth/signup')
  }

  async loginPage({ inertia }: HttpContext) {
    return inertia.render('auth/login')
  }

  async signup({ auth, request, response, session }: HttpContext) {
    const { name, email, password } = await request.validateUsing(signupValidator)

    const userExists = await db.select().from(Users).where(eq(Users.email, email)).limit(1)
    // const userExists = await db.query.users.findFirst()

    if (userExists.length) {
      session.flash('errors.auth', 'Please login!!')
      return response.redirect().back()
    }

    const userCreated = await db
      .insert(Users)
      .values({ name, email, password: await hash.make(password) })
      .returning({ id: Users.id })

    if (!userCreated.length) {
      session.flash('errors.auth', 'Some error occurred!! Please try again!')
      return response.redirect().back()
    }

    await auth.use('web').login(userCreated)

    return response.redirect().toRoute('home')
  }

  async login({ auth, request, response, session }: HttpContext) {
    const { email, password } = await request.validateUsing(loginValidator)

    const users = await db.select().from(Users).where(eq(Users.email, email)).limit(1)
    if (!users.length) {
      session.flash('errors.auth', 'Invalid Credentials!')
      return response.redirect().back()
    }
    const user = users[0]
    const validPassword = await hash.verify(user.password, password)
    if (!validPassword) {
      session.flash('errors.auth', 'Invalid Credentials!')
      return response.redirect().back()
    }
    const next = request.qs().redirect as string
    await auth.use('web').login(user)
    if (next) {
      return response.redirect(next)
    }
    return response.redirect().toRoute('home')
  }

  async logout({ auth, response, session }: HttpContext) {
    await auth.use('web').logout()
    session.forget('session-token')
    return response.redirect().toRoute('auth.login.page')
  }
}
