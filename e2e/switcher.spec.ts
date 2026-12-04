import { expect, test } from '@playwright/test'

test('design switcher works by keyboard and persists', async ({ page }) => {
  await page.goto('./#/')
  const trigger = page.getByRole('button', { name: 'Design' })
  await trigger.focus()
  await page.keyboard.press('Enter')
  // focus lands on the current theme
  await expect(page.locator('input[name="theme"]:focus')).toHaveValue('sage')
  await page.getByRole('radio', { name: /Forest night/ }).check()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'forest-night')
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  await page.reload()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'forest-night')
})

test('motion off is applied to the document', async ({ page }) => {
  await page.goto('./#/')
  await page.getByRole('button', { name: 'Design' }).click()
  await page.getByRole('radio', { name: 'Off' }).check()
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'off')
})
