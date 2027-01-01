import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of ['/', '/missing']) {
    test(`${path} is accessible in ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme })
      await page.goto(path)
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([])
    })
  }
}

test('loads only its own files, sets no cookies and breaks no security rule', async ({ page, baseURL }) => {
  const outside: string[] = []
  const errors: string[] = []
  page.on('request', (request) => {
    if (!request.url().startsWith(baseURL!)) outside.push(request.url())
  })
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  const response = await page.goto('/')
  await page.waitForLoadState('networkidle')

  expect(response?.headers()['content-security-policy']).toContain("default-src 'none'")
  expect(response?.headers()['content-security-policy']).not.toContain('unsafe')
  expect(outside).toEqual([])
  expect(errors).toEqual([])
  expect(await page.context().cookies()).toEqual([])
})

test('blocks a script that is not ours', async ({ page }) => {
  await page.goto('/')
  const ran = await page.evaluate(() => {
    const script = document.createElement('script')
    script.textContent = 'window.injected = true'
    document.head.append(script)
    return 'injected' in window
  })
  expect(ran).toBe(false)
})

test('follows the device theme, then remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.goto('/')
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(7, 12, 14)')

  await page.getByRole('button', { name: 'Light theme' }).click()
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(243, 247, 247)')

  await page.reload()
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(243, 247, 247)')
  await expect(page.getByRole('button', { name: 'Dark theme' })).toBeVisible()
})

test('works with a keyboard', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  const button = page.getByRole('button', { name: 'Dark theme' })
  await expect(button).toBeFocused()
  await expect(button).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Light theme' })).toBeFocused()
})

test('fits a phone without sideways scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/')
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360)
})
