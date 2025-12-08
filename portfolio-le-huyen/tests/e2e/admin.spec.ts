import { test, expect } from '@playwright/test'

test.describe('Admin Dashboard (Unauthenticated)', () => {
  test('[P0] should redirect to login when accessing admin without auth', async ({ page }) => {
    // GIVEN: User is not authenticated
    // WHEN: User tries to access admin dashboard
    await page.goto('/admin')

    // THEN: User should be redirected to login page
    await expect(page).toHaveURL(/\/login/)
  })

  test('[P1] should redirect to login when accessing admin sub-pages without auth', async ({
    page,
  }) => {
    // GIVEN: User is not authenticated
    // WHEN: User tries to access admin about page
    await page.goto('/admin/about')

    // THEN: User should be redirected to login page
    await expect(page).toHaveURL(/\/login/)
  })
})

test.describe('Admin API Routes (Unauthenticated)', () => {
  test('[P1] should return 401 for unauthenticated API requests to /api/admin/about', async ({
    request,
  }) => {
    // GIVEN: User is not authenticated
    // WHEN: Making API request to admin endpoint
    const response = await request.get('/api/admin/about')

    // THEN: Should return unauthorized status
    expect(response.status()).toBe(401)
  })

  test('[P1] should return 401 for unauthenticated API requests to /api/admin/skills', async ({
    request,
  }) => {
    // GIVEN: User is not authenticated
    // WHEN: Making API request to admin skills endpoint
    const response = await request.get('/api/admin/skills')

    // THEN: Should return unauthorized status
    expect(response.status()).toBe(401)
  })

  test('[P2] should return 401 for unauthenticated POST to /api/admin/skills', async ({
    request,
  }) => {
    // GIVEN: User is not authenticated
    // WHEN: Making POST request to create skill
    const response = await request.post('/api/admin/skills', {
      data: {
        name: 'Test Skill',
        level: 80,
        category: 'Frontend',
      },
    })

    // THEN: Should return unauthorized status
    expect(response.status()).toBe(401)
  })
})
