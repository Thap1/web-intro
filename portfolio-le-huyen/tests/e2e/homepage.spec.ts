import { test, expect } from '@playwright/test'

test.describe('Portfolio Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('[P0] should load homepage with all main sections visible', async ({ page }) => {
    // GIVEN: User navigates to homepage
    // WHEN: Page loads completely
    // THEN: All portfolio sections should be visible

    // Navbar should be visible
    await expect(page.locator('header nav')).toBeVisible()
    await expect(page.getByText('Lê Huyền')).toBeVisible()

    // Hero section
    await expect(page.locator('main')).toBeVisible()

    // About section
    await expect(page.locator('#about')).toBeVisible()

    // Skills section
    await expect(page.locator('#skills')).toBeVisible()

    // Experience section
    await expect(page.locator('#experience')).toBeVisible()

    // Projects section
    await expect(page.locator('#projects')).toBeVisible()

    // Contact section
    await expect(page.locator('#contact')).toBeVisible()
  })

  test('[P1] should have working navigation links', async ({ page }) => {
    // GIVEN: User is on homepage
    // WHEN: User clicks on navigation links
    // THEN: Page should scroll to corresponding section

    // Click on About link in navigation
    await page.getByRole('link', { name: 'About' }).first().click()

    // Verify the About section is in viewport (scrolled to)
    await expect(page.locator('#about')).toBeInViewport()
  })

  test('[P1] should display Contact Me button in navbar', async ({ page }) => {
    // GIVEN: User is on homepage
    // WHEN: Looking at the navbar
    // THEN: Contact Me button should be visible

    await expect(page.getByRole('link', { name: 'Contact Me' }).first()).toBeVisible()
  })

  test('[P2] should have responsive navbar with mobile menu', async ({ page }) => {
    // GIVEN: User is on mobile viewport
    await page.setViewportSize({ width: 375, height: 667 })

    // WHEN: Page loads
    // THEN: Mobile menu button should be visible
    await expect(page.getByRole('button', { name: 'Toggle menu' })).toBeVisible()
  })
})
