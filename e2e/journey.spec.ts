import { expect, test } from '@playwright/test'

const setDesign = (page: import('@playwright/test').Page, d: object) =>
  page.addInitScript((v) => localStorage.setItem('mendwell-design', JSON.stringify(v)), d)

test('scroll scene pins, scrubs, and changes chapter as you scroll', async ({ page }) => {
  await setDesign(page, { motion: 'full', story: 'scroll' })
  await page.goto('./#/journey')
  const story = page.locator('.pin-spacer:has(.scene-a)')
  await expect(story).toHaveCount(1)
  const spacer = await story.boundingBox()
  await page.evaluate(([y, h]) => window.scrollTo(0, y + (h - window.innerHeight) * 0.5), [spacer!.y, spacer!.height])
  await expect(page.locator('.scene-a').getByRole('heading', { name: 'Restore movement' })).toBeVisible({ timeout: 4000 })
})

test('leaving the journey removes the pin (no ScrollTrigger left behind)', async ({ page }) => {
  await setDesign(page, { motion: 'full', story: 'scroll' })
  await page.goto('./#/journey')
  await expect(page.locator('.pin-spacer:has(.scene-a)')).toHaveCount(1)
  await page.getByRole('link', { name: 'Programmes' }).first().click()
  await expect(page.getByRole('heading', { level: 1, name: 'Programmes' })).toBeVisible()
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
})

test('motion off shows still chapters with no pin and explains why', async ({ page }) => {
  await setDesign(page, { motion: 'off', story: 'scroll' })
  await page.goto('./#/journey')
  await expect(page.getByText('Motion is off, so the story shows as still chapters.')).toBeVisible()
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  await expect(page.locator('li[data-i]').getByRole('heading', { name: 'Back to everyday life' })).toHaveCount(1)
})

test('turning motion off mid-story drops the pin straight away', async ({ page }) => {
  await setDesign(page, { motion: 'full', story: 'scroll' })
  await page.goto('./#/journey')
  await expect(page.locator('.pin-spacer:has(.scene-a)')).toHaveCount(1)
  await page.getByRole('button', { name: 'Design' }).click()
  await page.getByRole('radio', { name: 'Off' }).check()
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
})

test('changing text size mid-story recalculates the pin length', async ({ page }) => {
  await setDesign(page, { motion: 'full', story: 'scroll' })
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('./#/journey')
  const story = await page.locator('.pin-spacer:has(.scene-a)').boundingBox()
  await page.evaluate((y) => window.scrollTo(0, y), story!.y + 900)
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: 'Design' }).click()
  await page.getByRole('radio', { name: 'Larger' }).check()
  await page.keyboard.press('Escape')
  // the pinned scene still fills the viewport and the chapter text sits inside it
  const scene = await page.locator('.scene-a').boundingBox()
  expect(Math.round(scene!.height)).toBe(800)
  const text = await page.locator('.scene-a .swap').boundingBox()
  expect(text!.y + text!.height).toBeLessThanOrEqual(800)
})

test('story style switch shows the native CSS or chapters version', async ({ page }) => {
  await setDesign(page, { motion: 'full', story: 'scroll' })
  await page.goto('./#/journey')
  await page.getByRole('radio', { name: /Native CSS/ }).check()
  await expect(page.locator('.css-scene')).toHaveCount(1)
  await page.getByRole('radio', { name: /Chapters/ }).check()
  await expect(page.locator('.pin-spacer:has(.scene-a)')).toHaveCount(0)
  await expect(page.locator('li[data-i]').getByRole('heading', { name: 'Protect and settle' })).toHaveCount(1)
})
