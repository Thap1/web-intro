import { test, expect } from '@playwright/test'

test.describe('Authentication Flow', () => {
  test('[P0] should display login page with form elements', async ({ page }) => {
    // GIVEN: User navigates to login page
    await page.goto('/login')

    // WHEN: Page loads
    // THEN: Login form elements should be visible

    // Title and description
    await expect(page.getByRole('heading', { name: 'Admin Login' })).toBeVisible()
    await expect(page.getByText('Sign in to manage your portfolio content')).toBeVisible()

    // Email input
    await expect(page.locator('#email')).toBeVisible()
    await expect(page.locator('label[for="email"]')).toHaveText('Email')

    // Password input
    await expect(page.locator('#password')).toBeVisible()
    await expect(page.locator('label[for="password"]')).toHaveText('Password')

    // Submit button
    await expect(page.getByRole('button', { name: 'Sign In' })).toBeVisible()

    // Back to portfolio link
    await expect(page.getByRole('link', { name: /Back to Portfolio/i })).toBeVisible()
  })

  test('[P1] should show validation error for empty fields', async ({ page }) => {
    // GIVEN: User is on login page
    await page.goto('/login')

    // WHEN: User clicks Sign In without entering credentials
    await page.getByRole('button', { name: 'Sign In' }).click()

    // THEN: Validation errors should be displayed
    // Note: The form uses zod validation, errors appear for required fields
    await expect(page.locator('.text-destructive').first()).toBeVisible()
  })

  test('[P1] should show error for invalid credentials', async ({ page }) => {
    // GIVEN: User is on login page
    await page.goto('/login')

    // WHEN: User submits invalid credentials
    await page.locator('#email').fill('invalid@example.com')
    await page.locator('#password').fill('wrongpassword123')
    await page.getByRole('button', { name: 'Sign In' }).click()

    // THEN: Error message should be displayed
    await expect(page.getByText(/Invalid email or password|Something went wrong/i)).toBeVisible({
      timeout: 10000,
    })
  })

  test('[P1] should toggle password visibility', async ({ page }) => {
    // GIVEN: User is on login page with password entered
    await page.goto('/login')
    await page.locator('#password').fill('testpassword')

    // WHEN: User clicks the show password button
    const passwordInput = page.locator('#password')
    await expect(passwordInput).toHaveAttribute('type', 'password')

    // Click the toggle button (eye icon)
    await page.locator('button').filter({ has: page.locator('svg') }).last().click()

    // THEN: Password should be visible
    await expect(passwordInput).toHaveAttribute('type', 'text')
  })

  test('[P1] should navigate back to portfolio from login page', async ({ page }) => {
    // GIVEN: User is on login page
    await page.goto('/login')

    // WHEN: User clicks Back to Portfolio link
    await page.getByRole('link', { name: /Back to Portfolio/i }).click()

    // THEN: User should be redirected to homepage
    await expect(page).toHaveURL('/')
  })

  test('[P2] should show loading state during login attempt', async ({ page }) => {
    // GIVEN: User is on login page with credentials entered
    await page.goto('/login')
    await page.locator('#email').fill('test@example.com')
    await page.locator('#password').fill('testpassword123')

    // WHEN: User clicks Sign In
    // Intercept the login to slow it down so we can see loading state
    await page.route('**/api/auth/**', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 500))
      await route.continue()
    })

    const signInButton = page.getByRole('button', { name: 'Sign In' })
    await signInButton.click()

    // THEN: Button should show loading state
    await expect(page.getByText('Signing in...')).toBeVisible()
  })
})
