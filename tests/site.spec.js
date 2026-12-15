import { expect, test } from '@playwright/test'
import { AxeBuilder } from '@axe-core/playwright'
import { pages } from '../src/data/metadata.js'

const mobile = { width: 360, height: 800 }

test('every public URL has a working page, unique static metadata and responsive content', async ({ page }) => {
  test.setTimeout(150000)
  const titles = new Set()
  const descriptions = new Set()
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url())
  })
  for (const path of Object.keys(pages)) {
    const response = await page.goto(path)
    expect(response.status(), path).toBe(200)
    const html = await response.text()
    expect(html).toContain('property="og:image"')
    expect(html).toContain('property="og:title"')
    expect(html).toContain(pages[path].ru[1])
    const title = html.match(/<title>(.+?)<\/title>/)[1]
    titles.add(title)
    descriptions.add(pages[path].ru[1])
    await expect(page.locator('main h1')).toHaveCount(1)
    await expect(page).toHaveTitle(title)
    await expect(page.locator('img:not([alt])')).toHaveCount(0)
    await expect(page.locator('main')).not.toContainText('TODO')
    const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id))
    expect(new Set(ids).size).toBe(ids.length)
    for (const viewport of [mobile, { width: 768, height: 1024 }, { width: 1024, height: 768 }, { width: 1440, height: 960 }]) {
      await page.setViewportSize(viewport)
      const overflow = await page.evaluate(async () => {
        await document.fonts.ready
        return document.documentElement.scrollWidth - document.documentElement.clientWidth
      })
      expect(overflow, path + ' at ' + viewport.width).toBe(0)
    }
    await page.locator('button[lang=en]').click()
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', pages[path].en[1])
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title())
    await page.locator('button[lang=ru]').click()
  }
  expect(titles.size).toBe(Object.keys(pages).length)
  expect(descriptions.size).toBe(titles.size)
  expect(errors).toEqual([])
})

test('unknown routes return real 404 pages and a way back', async ({ page }) => {
  for (const [path, back] of [['/missing', '/'], ['/projects/missing', '/projects']]) {
    const response = await page.goto(path)
    expect(response.status()).toBe(404)
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex')
    await page.locator('main .ec-action, main .ec-project-back').click()
    await expect(page).toHaveURL(back)
  }
})

for (const path of ['/', '/join']) {
  test('validate, correct and double-click the demo form on ' + path, async ({ page }) => {
    await page.setViewportSize(mobile)
    const outbound = []
    await page.route('https://**', route => {
      outbound.push(route.request().url())
      return route.abort()
    })
    await page.goto(path)
    const submit = page.locator('.ec-join-submit')
    const name = page.locator('input[name=name]')
    const group = page.locator('input[name=group]')
    const phone = page.locator('input[name=phone]')
    const reason = page.locator('textarea')
    await submit.click()
    await expect(page.locator('.ec-join-error')).toHaveCount(4)
    await expect(name).toBeFocused()
    await name.fill('123')
    await group.fill('???')
    await phone.fill('---------123456789((((')
    await reason.fill('Я'.repeat(19))
    await submit.click()
    await expect(page.locator('.ec-join-error')).toHaveCount(4)
    await name.fill('Абдыева Айгүл')
    await group.fill('A-1')
    await phone.fill('+996 (555) 123-456')
    await reason.fill('Я'.repeat(20))
    await expect(page.locator('.ec-join-error')).toHaveCount(0)
    await submit.dblclick()
    await expect(submit).toBeDisabled()
    await expect(page.locator('.ec-join-success a')).toBeVisible()
    await expect(name).toHaveValue('')
    await expect(page).toHaveURL(path)
    expect(outbound).toEqual([])
    await name.fill('Новый Участник')
    await expect(submit).toBeEnabled()

    await group.fill('A-1')
    await reason.fill('Хочу присоединиться к команде')
    await phone.fill('0555 123 456')
    await phone.press('Enter')
    await expect(submit).toBeDisabled()
    await page.keyboard.press('Tab')
    await expect(page.locator('.ec-join-error')).toHaveCount(0)
    await expect(page.locator('.ec-join-success')).toBeVisible()
  })
}

test('menu closes on Escape, focus exit and pointer outside', async ({ page }) => {
  await page.setViewportSize(mobile)
  await page.goto('/')
  const menu = page.locator('.ec-menu')
  await menu.click()
  const projects = page.locator('[aria-controls=panel-projects]')
  await projects.press('ArrowDown')
  await expect(page.locator('#panel-projects a').first()).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(projects).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await menu.click()
  await page.locator('#theme-preference').focus()
  await page.keyboard.press('Tab')
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
  await expect(page.locator('main :focus')).toHaveCount(1)
  await menu.click()
  await page.mouse.click(15, 680)
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('catalogue filter, modal and repeated footer navigation', async ({ page }) => {
  await page.goto('/projects')
  for (const [topic, count] of [['mobility', 1], ['social', 1], ['ecology', 2], ['all', 4]]) {
    await page.selectOption('#project-direction', topic)
    await expect(page.locator('.story')).toHaveCount(count)
  }
  await page.locator('#ecobrew a').click()
  await expect(page).toHaveTitle(/EcoBrew/)
  for (const photo of await page.locator('.eb-print').all()) {
    await photo.press('Enter')
    await expect(page.locator('dialog[open]')).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(photo).toBeFocused()
  }
  await page.locator('footer a[href="/projects/ecobrew"]').click()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})

test('phrases resume on explicit request even while focused', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/about/phrases')
  const playback = page.locator('.ec-phrase-controls button').last()
  await playback.press('Enter')
  await expect(playback).toHaveAttribute('aria-pressed', 'true')
  const first = await page.locator('blockquote:visible').innerText()
  await playback.press('Enter')
  await expect(page.locator('blockquote:visible')).not.toHaveText(first, { timeout: 9000 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(page.locator('.ec-phrase-controls button')).toHaveCount(1)
})

test('startup offers recovery when JavaScript fails', async ({ page }) => {
  await page.route('**/assets/*.js', route => route.abort())
  await page.goto('/')
  const retry = page.locator('.ec-startup-retry button')
  await expect(retry).toBeVisible()
  await page.unroute('**/assets/*.js')
  await retry.click()
  await expect(page.locator('main h1')).toBeVisible()
  await expect(page.locator('#startup-screen')).toHaveCount(0)
})

test('accessible groups, labels and contrast in both themes', async ({ page }) => {
  test.setTimeout(90000)
  for (const path of ['/join', '/achievements', '/students', '/partners']) {
    await page.goto(path)
    for (const theme of ['light','dark']) {
      await page.selectOption('#theme-preference', theme)
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme)
      const { violations } = await new AxeBuilder({ page }).analyze()
      expect(violations.map(v => [v.id, v.nodes.map(n => n.target)]), path + ' ' + theme).toEqual([])
    }
  }
})
