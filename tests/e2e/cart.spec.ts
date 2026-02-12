import { test, expect } from '@playwright/test'

test.describe('cart', () => {
  test('add product to cart', async ({ page }) => {
    await page.goto('/')

    // Wait for catalog to load (products from API or storage)
    const firstCard = page.locator('.card').first()
    await expect(firstCard).toBeVisible({ timeout: 15000 })

    const productTitle = await firstCard.locator('h4').textContent()
    expect(productTitle?.trim()).toBeTruthy()

    // Add one item: click the + button in the first product card
    await firstCard.getByRole('button', { name: '+' }).click()

    // Go to cart
    await page.getByRole('link', { name: 'Cart' }).click()
    await expect(page).toHaveURL(/\/cart/)

    // Cart should show the product (wait for cart to load product details)
    await expect(page.getByText(productTitle!.trim())).toBeVisible({ timeout: 10000 })

    // Cart page shows exactly one product (one .card per cart item)
    await expect(page.locator('.card')).toHaveCount(1)
  })
})
