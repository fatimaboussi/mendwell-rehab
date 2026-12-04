import { expect, test, type Page } from '@playwright/test'

const setDesign = (page: Page, d: object) => page.addInitScript((v) => localStorage.setItem('mendwell-design', JSON.stringify(v)), d)
const legPoints = (page: Page, i: number) => page.locator('#hip-marching svg polyline.d2').nth(0).getAttribute('points').then((p) => [i, p])

test('exercise demo moves, and Pause stops it', async ({ page }) => {
  await setDesign(page, { motion: 'full' })
  await page.goto('./#/exercises#hip-marching')
  const a = await legPoints(page, 0); await page.waitForTimeout(500); const b = await legPoints(page, 1)
  expect(a[1]).not.toBe(b[1]) // it is moving
  await page.locator('#hip-marching').getByRole('button', { name: 'Pause' }).click()
  const c = await legPoints(page, 2); await page.waitForTimeout(500); const d = await legPoints(page, 3)
  expect(c[1]).toBe(d[1])
  await expect(page.locator('#hip-marching').getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true')
})

test('exercise demo pauses when scrolled off-screen', async ({ page }) => {
  await setDesign(page, { motion: 'full' })
  await page.goto('./#/exercises#hip-marching')
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await page.waitForTimeout(300)
  const a = await legPoints(page, 0); await page.waitForTimeout(600); const b = await legPoints(page, 1)
  expect(a[1]).toBe(b[1])
})

test('motion off shows still frames with no play control', async ({ page }) => {
  await setDesign(page, { motion: 'off' })
  await page.goto('./#/exercises')
  await expect(page.getByRole('button', { name: /Pause|Play/ })).toHaveCount(0)
  await expect(page.locator('#hip-marching svg[role="img"]')).toHaveCount(2)
})

test('floor plan zooms toward the chosen room and arrow keys move between rooms', async ({ page }) => {
  await setDesign(page, { motion: 'off' })
  await page.goto('./#/facilities')
  const zoom = page.locator('.plan-zoom')
  const before = await zoom.getAttribute('style')
  await page.getByRole('tab', { name: 'Hydrotherapy pool' }).click()
  expect(await zoom.getAttribute('style')).not.toBe(before)
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: 'Treatment rooms' })).toBeFocused()
  await expect(page.getByRole('heading', { level: 2, name: 'Treatment rooms' })).toBeVisible()
})
