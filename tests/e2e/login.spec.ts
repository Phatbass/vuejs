import { test, expect } from '@playwright/test'

test.describe('login', () => {
  test('login as admin', async ({ page }) => {
    await page.goto('/')

    // Open login modal
    await page.getByRole('button', { name: 'Login' }).click()

    // Modal should be visible
    const modal = page.locator('.modal.is-active')
    await expect(modal).toBeVisible()
    await expect(modal.getByText('Login').first()).toBeVisible()

    // Fill credentials (admin / admin123 from userStore)
    await modal.getByPlaceholder('Enter username').fill('admin')
    await modal.getByPlaceholder('Enter password').fill('admin123')

    // Submit login
    await modal.getByRole('button', { name: 'Login' }).click()

    // Modal closes and navbar shows Logout with username
    await expect(modal).not.toBeVisible({ timeout: 5000 })
    await expect(page.getByRole('button', { name: /Logout \(admin\)/ })).toBeVisible()
  })

  test('shows validation errors when fields are empty', async ({ page }) => {
    await page.goto('/')

    await page.getByRole('button', { name: 'Login' }).click()

    const modal = page.locator('.modal.is-active')
    await expect(modal).toBeVisible()

    // Submit without filling username or password
    await modal.getByRole('button', { name: 'Login' }).click()

    // Validation messages are shown
    await expect(modal.getByText('Username is required')).toBeVisible()
    await expect(modal.getByText('Password is required')).toBeVisible()
  })
})
