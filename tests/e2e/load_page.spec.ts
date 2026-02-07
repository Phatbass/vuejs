import { test, expect } from '@playwright/test'

test.describe('app', () => {
  test('home page loads', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/./)
    await expect(page.getByRole('navigation')).toBeVisible()
  })

  test('about page loads', async ({ page }) => {
    await page.goto('/about')
    await expect(page.getByRole('heading', { name: 'This is an about page' })).toBeVisible()
  })
})
