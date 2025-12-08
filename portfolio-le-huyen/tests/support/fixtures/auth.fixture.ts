import { test as base, expect } from '@playwright/test'

/**
 * Auth fixtures for authenticated testing scenarios
 * Usage: Import 'test' from this file instead of '@playwright/test'
 *
 * Example:
 *   import { test, expect } from '../support/fixtures/auth.fixture'
 *   test('admin feature', async ({ authenticatedPage }) => { ... })
 */

type AuthFixtures = {
  /**
   * A page that has been authenticated via login
   * Use for admin panel tests
   */
  authenticatedPage: ReturnType<typeof base.extend>
}

// Environment variables for test credentials
// Set these in .env.test or CI environment
const TEST_EMAIL = process.env.TEST_ADMIN_EMAIL || 'admin@example.com'
const TEST_PASSWORD = process.env.TEST_ADMIN_PASSWORD || 'password123'

export const test = base.extend<AuthFixtures>({
  authenticatedPage: async ({ page }, use) => {
    // Navigate to login
    await page.goto('/login')

    // Fill credentials
    await page.locator('#email').fill(TEST_EMAIL)
    await page.locator('#password').fill(TEST_PASSWORD)

    // Submit login
    await page.getByRole('button', { name: 'Sign In' }).click()

    // Wait for redirect to admin
    await page.waitForURL(/\/admin/, { timeout: 10000 })

    // Provide authenticated page to test
    await use(page)

    // Cleanup: No explicit logout needed, session will expire
  },
})

export { expect }
