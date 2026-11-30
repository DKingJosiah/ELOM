import { test, expect } from '@playwright/test'

test('homepage renders hero stat', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('h1')).toContainText('ELOM')
})

test('donate page has amount buttons', async ({ page }) => {
  await page.goto('/donate')
  await expect(page.getByText('Choose an amount')).toBeVisible()
  await expect(page.getByRole('button', { name: '$25', exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: '$50', exact: true })).toBeVisible()
})

test('programs page has program cards', async ({ page }) => {
  await page.goto('/programs')
  await expect(page.getByText('Serving body, spirit, and soul')).toBeVisible()
})

test('contact page has form', async ({ page }) => {
  await page.goto('/contact')
  await expect(page.getByText('Full name')).toBeVisible()
  await expect(page.getByText('Send message')).toBeVisible()
})

test('about page has team section', async ({ page }) => {
  await page.goto('/about')
  await expect(page.getByText('The people behind the work')).toBeVisible()
})

test('navigation links work', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: 'Programs' }).first().click()
  await expect(page).toHaveURL('/programs')
  await page.getByRole('link', { name: 'About' }).first().click()
  await expect(page).toHaveURL('/about')
})

test('404 page renders', async ({ page }) => {
  const response = await page.goto('/nonexistent')
  expect(response?.status()).toBe(200)
  await expect(page.getByText('Page not found')).toBeVisible()
})
