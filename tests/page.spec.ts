import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { everything, issues, sum } from '../src/components/preview-data'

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

  expect(response?.headers()['content-security-policy']).toContain("frame-ancestors 'none'")
  const policy = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content')
  expect(policy).toContain("default-src 'none'")
  expect(policy).not.toContain('unsafe')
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
  const button = page.getByRole('button', { name: 'Dark theme' })
  for (let i = 0; i < 4; i++) await page.keyboard.press('Tab')
  await expect(button).toBeFocused()
  await expect(button).toHaveCSS('outline-style', 'solid')
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'Light theme' })).toBeFocused()
})

for (const width of [320, 390, 720, 768, 1024, 1440]) {
  test(`fits ${width} px without sideways scrolling`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  })
}

test('choosing an issue changes the side panel', async ({ page }) => {
  await page.goto('/')
  const panel = page.getByRole('region', { name: 'Selected issue' })
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('RequestTimeout')

  const issue = page.getByRole('button', { name: /DateFormatMismatch/ })
  await issue.focus()
  await page.keyboard.press('Enter')
  await expect(issue).toHaveAttribute('aria-pressed', 'true')
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('DateFormatMismatch')
  await expect(panel).toContainText('Fixed, quiet since 09:00')
})

test('the preview numbers agree with each other', () => {
  expect(sum(everything)).toBe(792)
  expect(sum(issues.flatMap((issue) => issue.values)) + 153).toBe(792)
  expect(sum(issues[0].values)).toBe(281)
})

test('every link within the page leads somewhere', async ({ page }) => {
  await page.goto('/')
  for (const link of await page.locator('a[href^="#"]').all()) {
    await expect(page.locator((await link.getAttribute('href'))!)).toHaveCount(1)
  }
})

test('pointing at links, buttons and issues shows it', async ({ page }) => {
  await page.goto('/')
  for (const name of ['Docs', 'Install Keelbolt', 'See the dashboard']) {
    const link = page.getByRole('link', { name }).first()
    await link.hover()
    await expect(link).toHaveCSS('text-decoration-line', 'underline')
    await expect(link).toHaveCSS('text-decoration-thickness', '2px')
  }

  const issue = page.getByRole('button', { name: /DateFormatMismatch/ })
  await issue.hover()
  await expect(page.getByRole('row').filter({ has: issue })).toHaveCSS('background-color', 'rgb(228, 236, 237)')
})

test('shows an image when the link is shared', async ({ page, request }) => {
  await page.goto('/')
  const image = await page.locator('meta[property="og:image"]').getAttribute('content')
  expect(image).toMatch(/^https:\/\/keelbolt\.et\//)
  const response = await request.get(new URL(image!).pathname)
  expect(response.headers()['content-type']).toBe('image/png')
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute('content', /Stay upright/)
})
