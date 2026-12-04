import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const routes = ['/', '/journey', '/programmes', '/programmes/after-surgery', '/team', '/facilities', '/exercises', '/assessment', '/about', '/privacy', '/nope']
const themes = ['calm', 'energetic', 'outdoor', 'gym', 'contrast', 'night', 'deep-water', 'graphite', 'heat-lamp', 'contrast-dark']

for (const theme of themes) {
  test(`no WCAG A/AA violations in the ${theme} theme`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('mendwell-design', JSON.stringify({ theme: t, motion: 'off' })), theme)
    const problems: string[] = []
    for (const r of routes) {
      await page.goto('./#' + r)
      await page.waitForTimeout(150)
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
      for (const v of res.violations) problems.push(`${r} ${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`)
    }
    expect(problems).toEqual([])
  })
}
