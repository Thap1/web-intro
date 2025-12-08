/**
 * User factory for generating test data
 *
 * Usage:
 *   import { createUser, createUsers } from '../support/factories/user.factory'
 *   const user = createUser()
 *   const users = createUsers(5)
 */

// Simple random string generator (no external dependencies)
const randomString = (length: number): string => {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789'
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

const randomEmail = (): string => {
  return `test.${randomString(8)}@example.com`
}

const randomPassword = (): string => {
  return `Pass${randomString(8)}!`
}

const randomName = (): string => {
  const firstNames = ['John', 'Jane', 'Bob', 'Alice', 'Charlie', 'Diana']
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Davis']
  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)]
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)]
  return `${firstName} ${lastName}`
}

export interface User {
  id: number
  email: string
  password: string
  name: string
  role: 'user' | 'admin'
  createdAt: string
}

export interface UserOverrides {
  id?: number
  email?: string
  password?: string
  name?: string
  role?: 'user' | 'admin'
  createdAt?: string
}

/**
 * Create a single user with optional overrides
 */
export const createUser = (overrides: UserOverrides = {}): User => ({
  id: Math.floor(Math.random() * 10000),
  email: randomEmail(),
  password: randomPassword(),
  name: randomName(),
  role: 'user',
  createdAt: new Date().toISOString(),
  ...overrides,
})

/**
 * Create multiple users
 */
export const createUsers = (count: number, overrides: UserOverrides = {}): User[] => {
  return Array.from({ length: count }, () => createUser(overrides))
}

/**
 * Create an admin user
 */
export const createAdminUser = (overrides: UserOverrides = {}): User => {
  return createUser({ role: 'admin', ...overrides })
}
