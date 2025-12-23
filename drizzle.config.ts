import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  dialect: 'postgresql', // 'mysql' | 'sqlite' | 'turso'
  schema: './app/schemas',
  casing: 'snake_case',
  out: './drizzle',
  dbCredentials: {
    url: process.env['DATABASE_URL']!,
  },
})
