import {chromium} from 'playwright'
import {existsSync, readdirSync} from 'node:fs'
import {resolve} from 'node:path'

const base = process.argv[2] ?? 'http://127.0.0.1:5174/'

// Reuse an already cached Chromium when the package's pinned build is absent.
function cachedChromium() {
  if (process.env.PLAYWRIGHT_CHROMIUM) return process.env.PLAYWRIGHT_CHROMIUM
  const root = resolve(process.env.LOCALAPPDATA ?? '', 'ms-playwright')
  if (!existsSync(root)) return undefined
  for (const build of readdirSync(root).filter(name => /^chromium-\d+$/.test(name)).sort().reverse()) {
    const executable = resolve(root, build, 'chrome-win64', 'chrome.exe')
    if (existsSync(executable)) return executable
  }
  return undefined
}

const browser = await chromium.launch({headless: true, executablePath: cachedChromium()})
const page = await browser.newPage({viewport: {width: 1440, height: 1000}, deviceScaleFactor: 1})
const errors = []
const warnings = []
page.on('pageerror', error => errors.push(String(error)))
page.on('console', message => {
  if (message.type() === 'error') errors.push(message.text())
  if (message.type() === 'warning') warnings.push(message.text())
})

try {
  await page.goto(base, {waitUntil: 'networkidle'})
  await page.waitForTimeout(800)
  const home = await page.evaluate(() => ({
    cards: document.querySelectorAll('.component-card-link').length,
    components: Array.from(document.querySelectorAll('*')).filter(node => node.tagName.startsWith('ANTDWC-')).length,
    styles: document.querySelectorAll('#root [style]').length,
    title: document.title,
  }))
  console.log('home', JSON.stringify(home))
  await page.screenshot({path: 'docs/build/site-home.png', fullPage: false})

  await page.goto(`${base}#/components/button`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const button = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    headings: document.querySelectorAll('antdwc-typography-title').length,
    styles: document.querySelectorAll('#root [style]').length,
    title: document.title,
  }))
  console.log('button', JSON.stringify(button))
  await page.locator('#examples').scrollIntoViewIfNeeded()
  await page.screenshot({path: 'docs/build/site-button.png', fullPage: false})

  await page.getByText('Input · 输入框').click()
  await page.waitForTimeout(600)
  const input = await page.evaluate(() => ({
    hash: location.hash,
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    title: document.title,
  }))
  console.log('input', JSON.stringify(input))
  await page.screenshot({path: 'docs/build/site-input.png', fullPage: false})

  await page.locator('antdwc-input-search input').first().fill('table')
  await page.waitForTimeout(300)
  const filtered = await page.evaluate(() => document.querySelectorAll('.docs-sidebar antdwc-menu').length
    && document.querySelector('antdwc-menu')?.items?.length)
  console.log('filtered menu', filtered)
  await page.locator('antdwc-input-search input').first().fill('')
  await page.waitForTimeout(300)

  await page.locator('.docs-header antdwc-switch').click()
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(500)
  const dark = await page.evaluate(() => ({
    dark: document.body.classList.contains('docs-dark'),
    background: getComputedStyle(document.body).backgroundColor,
  }))
  console.log('dark', JSON.stringify(dark))
  await page.screenshot({path: 'docs/build/site-dark.png', fullPage: false})
  await page.getByText('Input · 输入框').click()

  if (home.cards < 72) throw new Error(`expected 72 component cards, got ${home.cards}`)
  if (button.demos !== 4) throw new Error(`expected 4 button demos, got ${button.demos}`)
  if (input.demos !== 4) throw new Error(`expected 4 input demos, got ${input.demos}`)
  if (!input.hash.includes('/components/input')) throw new Error(`menu navigation failed: ${input.hash}`)
  if (filtered !== 1) throw new Error(`expected one Table menu item, got ${filtered}`)
  if (!dark.dark) throw new Error('dark theme did not apply')
  if (errors.length) throw new Error(`console errors:\n${errors.join('\n')}`)
  console.log(`ok; warnings=${warnings.length}`)
} finally {
  await browser.close()
}
