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
const origin = new URL(base).origin
page.on('pageerror', error => errors.push(String(error)))
page.on('requestfailed', request => {
  const failure = request.failure()?.errorText ?? 'unknown'
  if (request.url().startsWith(origin) && !request.url().includes('favicon.ico')) {
    errors.push(`request failed: ${failure} @ ${request.url()}`)
  }
})
page.on('console', message => {
  // Resource failures are checked through requestfailed, where the URL is known.
  // A generic browser line only tells the current page and produces false positives
  // when an external image socket resets after the page has changed.
  if (message.type() === 'error' && !message.text().startsWith('Failed to load resource:')) {
    errors.push(`${message.text()} @ ${page.url()}`)
  }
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
    headings: document.querySelectorAll('.markdown-heading').length,
    headingIds: document.querySelectorAll('.markdown-heading[id]').length,
    toc: document.querySelectorAll('.docs-toc-link').length,
    tocHidden: document.querySelector('.docs-toc')?.hidden,
    styles: document.querySelectorAll('#root [style]').length,
    title: document.title,
  }))
  console.log('button', JSON.stringify(button))
  const buttonCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (buttonCodeErrors.length) throw new Error(`button demos do not parse:\n${buttonCodeErrors.join('\n')}`)
  const buttonRunErrors = []
  for (let index = 0; index < button.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) buttonRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('button run', JSON.stringify({errors: buttonRunErrors}))
  if (buttonRunErrors.length) throw new Error(`button playground failed:\n${buttonRunErrors.join('\n')}`)
  const sizePanel = page.locator('antdwc-card.demo-panel').nth(7)
  await sizePanel.evaluate(panel => {
    const group = panel.querySelector('antdwc-radio-group')
    group.shadowRoot.querySelector('input[value="small"]').click()
  })
  await page.waitForTimeout(120)
  const buttonSizes = await sizePanel.evaluate(panel => {
    const preview = panel.querySelector('antdwc-flex').querySelector('antdwc-flex')
    return [...preview.querySelectorAll('antdwc-button')].map(host => host.size)
  })
  console.log('button size radio', JSON.stringify(buttonSizes))
  if (!buttonSizes.length || buttonSizes.some(size => size !== 'small')) {
    throw new Error(`button size demo did not follow RadioGroup: ${JSON.stringify(buttonSizes)}`)
  }
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForTimeout(500)
  await page.locator('.demo-group').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(400)
  await page.screenshot({path: 'docs/build/site-button.png', fullPage: false})

  await page.locator('.demo-toolbar-button').first().click()
  await page.locator('.demo-toolbar-button').nth(1).click()
  const editor = page.locator('.demo-code-editor').first()
  await editor.fill(
    "return create('antdwc-button', button => { button.type = 'primary'; button.append('Edited preview') })",
  )
  await page.locator('.demo-toolbar-button').nth(2).click()
  await page.waitForTimeout(300)
  const playground = await page.evaluate(() => ({
    tokens: document.querySelectorAll('.demo-code-view .token').length,
    edited: document.querySelector('.demo-panel-preview')?.textContent?.includes('Edited preview'),
    error: document.querySelector('.demo-code-error')?.textContent ?? '',
  }))
  console.log('playground', JSON.stringify(playground))
  await page.screenshot({path: 'docs/build/site-playground.png', fullPage: false})

  await page.getByText('Input 输入框').click()
  await page.waitForTimeout(600)
  const input = await page.evaluate(() => ({
    hash: location.hash,
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
    title: document.title,
  }))
  console.log('input', JSON.stringify(input))
  await page.screenshot({path: 'docs/build/site-input.png', fullPage: false})

  const inputRunErrors = []
  for (let index = 0; index < input.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) inputRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('input run', JSON.stringify({errors: inputRunErrors}))
  if (inputRunErrors.length) throw new Error(`input playground failed:\n${inputRunErrors.join('\n')}`)

  await page.goto(`${base}#/components/divider`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const divider = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('divider', JSON.stringify(divider))
  if (divider.demos !== 9) throw new Error(`expected 9 divider demos, got ${divider.demos}`)
  if (divider.errors.length) throw new Error(`divider demos do not parse:\n${divider.errors.join('\n')}`)

  await page.goto(`${base}#/components/flex`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const flex = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('flex', JSON.stringify(flex))
  if (flex.demos !== 5) throw new Error(`expected 5 flex demos, got ${flex.demos}`)
  if (flex.errors.length) throw new Error(`flex demos do not parse:\n${flex.errors.join('\n')}`)

  await page.goto(`${base}#/components/alert`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const alert = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('alert', JSON.stringify(alert))
  await page.screenshot({path: 'docs/build/site-alert-top.png', fullPage: false})
  const alertRunErrors = []
  for (let index = 0; index < alert.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) alertRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('alert run', JSON.stringify({errors: alertRunErrors}))
  if (alertRunErrors.length) throw new Error(`alert playground failed:\n${alertRunErrors.join('\n')}`)
  await page.locator('.demo-group').first().scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  await page.screenshot({path: 'docs/build/site-alert.png', fullPage: false})

  await page.goto(`${base}#/components/timeline`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const timeline = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('timeline', JSON.stringify(timeline))
  await page.screenshot({path: 'docs/build/site-timeline-top.png', fullPage: false})
  const timelineRunErrors = []
  for (let index = 0; index < timeline.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) timelineRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('timeline run', JSON.stringify({errors: timelineRunErrors}))
  if (timelineRunErrors.length) throw new Error(`timeline playground failed:\n${timelineRunErrors.join('\n')}`)
  await page.screenshot({path: 'docs/build/site-timeline.png', fullPage: false})

  await page.goto(`${base}#/components/switch`, {waitUntil: 'networkidle'})
  await page.waitForSelector('.demo-panel')
  await page.waitForTimeout(200)
  const switches = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('switch', JSON.stringify(switches))
  await page.screenshot({path: 'docs/build/site-switch.png', fullPage: false})
  const switchRunErrors = []
  for (let index = 0; index < switches.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) switchRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('switch run', JSON.stringify({errors: switchRunErrors}))
  if (switchRunErrors.length) throw new Error(`switch playground failed:\n${switchRunErrors.join('\n')}`)

  await page.goto(`${base}#/components/checkbox`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const checkboxes = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('checkbox', JSON.stringify(checkboxes))
  await page.screenshot({path: 'docs/build/site-checkbox.png', fullPage: false})
  const checkboxRunErrors = []
  for (let index = 0; index < checkboxes.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) checkboxRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('checkbox run', JSON.stringify({errors: checkboxRunErrors}))
  if (checkboxRunErrors.length) throw new Error(`checkbox playground failed:\n${checkboxRunErrors.join('\n')}`)

  await page.goto(`${base}#/components/rate`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const rates = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('rate', JSON.stringify(rates))
  await page.screenshot({path: 'docs/build/site-rate.png', fullPage: false})
  const rateRunErrors = []
  for (let index = 0; index < rates.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) rateRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('rate run', JSON.stringify({errors: rateRunErrors}))
  if (rateRunErrors.length) throw new Error(`rate playground failed:\n${rateRunErrors.join('\n')}`)

  await page.goto(`${base}#/components/empty`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const empties = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('empty', JSON.stringify(empties))
  await page.screenshot({path: 'docs/build/site-empty.png', fullPage: false})
  const emptyRunErrors = []
  for (let index = 0; index < empties.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) emptyRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('empty run', JSON.stringify({errors: emptyRunErrors}))
  if (emptyRunErrors.length) throw new Error(`empty playground failed:\n${emptyRunErrors.join('\n')}`)

  const configEmptyPanel = page.locator('.demo-panel', {hasText: '全局配置'}).first()
  const emptyCountBefore = await page.locator('antdwc-empty').count()
  await configEmptyPanel.locator('antdwc-switch .ant-switch').click()
  await page.waitForTimeout(300)
  const toggledEmpty = await page.locator('antdwc-empty').count()
  console.log('empty toggle', JSON.stringify({before: emptyCountBefore, after: toggledEmpty}))
  if (toggledEmpty <= emptyCountBefore) throw new Error('empty config demo did not swap back to the default empty state')

  await page.goto(`${base}#/components/breadcrumb`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const breadcrumbs = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('breadcrumb', JSON.stringify(breadcrumbs))
  await page.screenshot({path: 'docs/build/site-breadcrumb.png', fullPage: false})
  const breadcrumbRunErrors = []
  for (let index = 0; index < breadcrumbs.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) breadcrumbRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('breadcrumb run', JSON.stringify({errors: breadcrumbRunErrors}))
  if (breadcrumbRunErrors.length) throw new Error(`breadcrumb playground failed:\n${breadcrumbRunErrors.join('\n')}`)

  const overlayPanel = page.locator('.demo-panel', {hasText: '带下拉菜单'}).first()
  await overlayPanel.locator('.ant-breadcrumb span', {hasText: 'General'}).first().hover()
  await page.waitForTimeout(300)
  const overlayMenu = await page.locator('.ant-dropdown:visible').first().innerText()
  console.log('breadcrumb overlay', JSON.stringify(overlayMenu))
  if (!overlayMenu.includes('General') || !overlayMenu.includes('Layout')) {
    throw new Error(`breadcrumb overlay menu did not render: ${overlayMenu}`)
  }

  await page.goto(`${base}#/components/popover`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const popovers = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('popover', JSON.stringify(popovers))
  await page.screenshot({path: 'docs/build/site-popover.png', fullPage: false})
  const popoverRunErrors = []
  for (let index = 0; index < popovers.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) popoverRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('popover run', JSON.stringify({errors: popoverRunErrors}))
  if (popoverRunErrors.length) throw new Error(`popover playground failed:\n${popoverRunErrors.join('\n')}`)

  const basicPopoverPanel = page.locator('.demo-panel', {hasText: '基本'}).first()
  await basicPopoverPanel.locator('.demo-panel-preview antdwc-button').first().hover()
  await page.waitForTimeout(400)
  const basicPopoverOpen = await basicPopoverPanel.locator('antdwc-popover').evaluate((host) =>
    Boolean(host.shadowRoot?.querySelector('.ant-popover')),
  )
  console.log('popover hover', JSON.stringify({open: basicPopoverOpen}))
  if (!basicPopoverOpen) throw new Error('basic popover did not open on hover')

  const controlPopoverPanel = page.locator('.demo-panel', {hasText: '受控'}).first()
  const controlPopover = controlPopoverPanel.locator('antdwc-popover').first()
  await controlPopoverPanel.locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(300)
  const controlledOpen = await controlPopover.evaluate((host) => Boolean(host.open))
  await controlPopover.evaluate((host) => host.querySelector('a')?.click())
  await page.waitForTimeout(300)
  const controlledClosed = await controlPopover.evaluate((host) => !host.open)
  console.log('popover control', JSON.stringify({opened: controlledOpen, closed: controlledClosed}))
  if (!controlledOpen || !controlledClosed) throw new Error('controlled popover did not open/close through its Close link')

  await page.goto(`${base}#/components/affix`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const affixes = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('affix', JSON.stringify(affixes))
  await page.screenshot({path: 'docs/build/site-affix.png', fullPage: false})
  const affixRunErrors = []
  for (let index = 0; index < affixes.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) affixRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('affix run', JSON.stringify({errors: affixRunErrors}))
  if (affixRunErrors.length) throw new Error(`affix playground failed:\n${affixRunErrors.join('\n')}`)

  const affixStatusPanel = page.locator('.demo-panel', {hasText: '固定状态回调'}).first()
  await affixStatusPanel.scrollIntoViewIfNeeded()
  await page.evaluate(() => window.scrollBy(0, 1600))
  await page.waitForTimeout(500)
  const affixStatus = await affixStatusPanel.locator('.affix-demo-status').textContent()
  console.log('affix change', JSON.stringify(affixStatus))
  if (!affixStatus?.includes('true')) throw new Error(`affix change event did not report affixed: ${affixStatus}`)
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)

  await page.goto(`${base}#/components/descriptions`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const descriptionSets = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('descriptions', JSON.stringify(descriptionSets))
  await page.screenshot({path: 'docs/build/site-descriptions.png', fullPage: false})
  const descriptionRunErrors = []
  for (let index = 0; index < descriptionSets.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) descriptionRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('descriptions run', JSON.stringify({errors: descriptionRunErrors}))
  if (descriptionRunErrors.length) throw new Error(`descriptions playground failed:\n${descriptionRunErrors.join('\n')}`)

  const sizeDescriptionPanel = page.locator('.demo-panel', {hasText: '尺寸'}).first()
  await sizeDescriptionPanel.getByText('medium', {exact: true}).click()
  await page.waitForTimeout(300)
  const sizes = await sizeDescriptionPanel.locator('antdwc-descriptions').evaluateAll((hosts) => hosts.map((host) => host.size))
  console.log('descriptions size', JSON.stringify(sizes))
  if (!sizes.every((size) => size === 'medium')) throw new Error(`segmented did not drive descriptions size: ${JSON.stringify(sizes)}`)

  const semanticDescriptionPanel = page.locator('.demo-panel', {hasText: '语义 DOM'}).first()
  await semanticDescriptionPanel.locator('antdwc-switch .ant-switch').click()
  await page.waitForTimeout(300)
  const borderedOn = await semanticDescriptionPanel.locator('antdwc-descriptions').evaluate((host) => Boolean(host.bordered))
  console.log('descriptions border toggle', JSON.stringify({bordered: borderedOn}))
  if (!borderedOn) throw new Error('semantic descriptions switch did not toggle bordered')

  await page.goto(`${base}#/components/tag`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const tags = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('tag', JSON.stringify(tags))
  await page.screenshot({path: 'docs/build/site-tag.png', fullPage: false})
  const tagRunErrors = []
  for (let index = 0; index < tags.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) tagRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('tag run', JSON.stringify({errors: tagRunErrors}))
  if (tagRunErrors.length) throw new Error(`tag playground failed:\n${tagRunErrors.join('\n')}`)

  const basicTagPanel = page.locator('antdwc-card.demo-panel', {hasText: '基本'}).first()
  const tagsBeforeBasic = await basicTagPanel.locator('antdwc-tag').count()
  await basicTagPanel.locator('antdwc-tag', {hasText: 'Prevent Default'}).locator('.ant-tag-close-icon').click()
  await page.waitForTimeout(200)
  const tagsAfterPrevent = await basicTagPanel.locator('antdwc-tag').count()
  const preventStatus = await basicTagPanel.locator('.tag-demo-status').textContent()
  await basicTagPanel.locator('antdwc-tag', {hasText: 'Tag 2'}).locator('span[slot="closeIcon"]').click()
  await page.waitForTimeout(250)
  const tagsAfterClose = await basicTagPanel.locator('antdwc-tag').count()
  const closeStatus = await basicTagPanel.locator('.tag-demo-status').textContent()
  console.log('tag close', JSON.stringify({before: tagsBeforeBasic, prevented: tagsAfterPrevent, closed: tagsAfterClose, closeStatus}))
  if (tagsBeforeBasic !== 5 || tagsAfterPrevent !== 5 || tagsAfterClose !== 4 || !closeStatus?.includes('Tag 2')) {
    throw new Error(`tag close events did not behave: ${JSON.stringify({tagsBeforeBasic, tagsAfterPrevent, tagsAfterClose, preventStatus, closeStatus})}`)
  }

  const checkablePanel = page.locator('antdwc-card.demo-panel', {hasText: '可选择标签'}).first()
  await checkablePanel.locator('antdwc-checkable-tag').first().click()
  await page.waitForTimeout(200)
  const checkableChecked = await checkablePanel.locator('antdwc-checkable-tag').first().evaluate((host) => host.checked)
  const singleGroup = checkablePanel.locator('antdwc-checkable-tag-group').first()
  await singleGroup.evaluate((host) => {
    host.shadowRoot?.querySelectorAll('.ant-tag')[2]?.dispatchEvent(new MouseEvent('click', {bubbles: true}))
  })
  await page.waitForTimeout(300)
  const singleValue = await singleGroup.evaluate((host) => host.value)
  const singleLabel = await checkablePanel.locator('.tag-demo-value').first().textContent()
  console.log('tag checkable', JSON.stringify({checked: checkableChecked, singleValue, singleLabel}))
  if (checkableChecked !== false || singleValue !== 'Music' || !singleLabel?.includes('Music')) {
    throw new Error(`checkable tag did not toggle: ${JSON.stringify({checkableChecked, singleValue, singleLabel})}`)
  }

  const controlTagPanel = page.locator('antdwc-card.demo-panel', {hasText: '动态编辑标签'}).first()
  await controlTagPanel.locator('.tag-demo-new-tag').first().click()
  await page.waitForTimeout(150)
  const controlInput = controlTagPanel.locator('antdwc-input input').first()
  await controlInput.fill('Research')
  await controlInput.press('Enter')
  await page.waitForTimeout(300)
  const controlText = await controlTagPanel.locator('.tag-demo-control').textContent()
  const controlInputs = await controlTagPanel.locator('antdwc-input').count()
  console.log('tag control', JSON.stringify({added: controlText?.includes('Research'), inputs: controlInputs}))
  if (!controlText?.includes('Research') || controlInputs !== 0) {
    throw new Error(`control tag did not add a new tag: ${controlText}`)
  }

  await page.goto(`${base}#/components/avatar`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const avatars = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('avatar', JSON.stringify(avatars))
  await page.screenshot({path: 'docs/build/site-avatar.png', fullPage: false})
  const avatarRunErrors = []
  for (let index = 0; index < avatars.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) avatarRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('avatar run', JSON.stringify({errors: avatarRunErrors}))
  if (avatarRunErrors.length) throw new Error(`avatar playground failed:\n${avatarRunErrors.join('\n')}`)

  const basicAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '基本'}).first()
  const basicAvatarSizes = await basicAvatarPanel.locator('antdwc-avatar').evaluateAll((hosts) => hosts.map((host) => host.size))
  console.log('avatar basic', JSON.stringify({count: basicAvatarSizes.length, sizes: basicAvatarSizes.slice(0, 5)}))
  if (basicAvatarSizes.length !== 10 || basicAvatarSizes[0] !== 64 || basicAvatarSizes[3] !== 'small') {
    throw new Error(`avatar basic sizes are wrong: ${JSON.stringify(basicAvatarSizes)}`)
  }

  const typeAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '类型'}).first()
  const peachAvatar = typeAvatarPanel.locator('antdwc-avatar').nth(5)
  const peachBackground = await peachAvatar.evaluate((host) => host.shadowRoot?.querySelector('.ant-avatar')?.style.backgroundColor)
  console.log('avatar type', JSON.stringify({peachBackground}))
  if (peachBackground !== 'rgb(253, 227, 207)') throw new Error(`avatar styles.root did not reach the root: ${peachBackground}`)

  const dynamicAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '自动调整字符大小'}).first()
  const dynamicAvatar = dynamicAvatarPanel.locator('antdwc-avatar')
  await dynamicAvatarPanel.locator('antdwc-button').first().click()
  await page.waitForTimeout(200)
  await dynamicAvatarPanel.locator('antdwc-button').nth(1).click()
  await page.waitForTimeout(200)
  const dynamicText = await dynamicAvatar.evaluate((host) => host.textContent)
  const dynamicGap = await dynamicAvatar.evaluate((host) => host.gap)
  console.log('avatar dynamic', JSON.stringify({text: dynamicText, gap: dynamicGap}))
  if (!dynamicText?.includes('Lucy') || dynamicGap !== 3) throw new Error(`dynamic avatar did not cycle: ${JSON.stringify({dynamicText, dynamicGap})}`)

  const badgeAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '带徽标'}).first()
  const badgeConfig = await badgeAvatarPanel.locator('antdwc-badge').evaluateAll((hosts) => hosts.map((host) => ({count: host.count, dot: host.dot})))
  console.log('avatar badge', JSON.stringify(badgeConfig))
  if (badgeConfig.length !== 2 || badgeConfig[0]?.count !== 1 || badgeConfig[1]?.dot !== true) {
    throw new Error(`avatar badges are wrong: ${JSON.stringify(badgeConfig)}`)
  }

  const groupAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '头像组合'}).first()
  const groupConfig = await groupAvatarPanel.locator('antdwc-avatar-group').evaluateAll((hosts) => hosts.map((host) => ({
    children: Array.from(host.children).filter((child) => child.localName === 'antdwc-avatar').length,
    max: host.max,
    size: host.size,
  })))
  console.log('avatar group', JSON.stringify(groupConfig))
  if (groupConfig.length !== 5 || groupConfig.some((group) => group.children !== 4)) {
    throw new Error(`avatar group children are wrong: ${JSON.stringify(groupConfig)}`)
  }
  if (groupConfig[1]?.max?.count !== 2 || groupConfig[2]?.size !== 'large') throw new Error('avatar group max/size missing')

  const maxAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '最大数量'}).first()
  const maxGroup = maxAvatarPanel.locator('antdwc-avatar-group')
  const maxBefore = await maxGroup.evaluate((host) => ({max: host.max?.count, children: host.children.length}))
  await maxAvatarPanel.locator('antdwc-switch .ant-switch').click()
  await page.waitForTimeout(200)
  const maxAfter = await maxGroup.evaluate((host) => ({max: host.max?.count, children: host.children.length}))
  await maxAvatarPanel.locator('antdwc-input-number').evaluate((host) => {
    host.value = 6
    host.dispatchEvent(new CustomEvent('antdwc-update-value', {detail: 6, bubbles: true, composed: true}))
  })
  await page.waitForTimeout(250)
  const maxExpanded = await maxGroup.evaluate((host) => ({max: host.max?.count, children: host.children.length}))
  console.log('avatar max', JSON.stringify({maxBefore, maxAfter, maxExpanded}))
  if (maxBefore.max !== 2 || maxAfter.max !== 3 || maxExpanded.children !== 6 || maxExpanded.max !== 3) {
    throw new Error(`avatar max-count did not recompute: ${JSON.stringify({maxBefore, maxAfter, maxExpanded})}`)
  }

  const responsiveAvatarPanel = page.locator('antdwc-card.demo-panel', {hasText: '响应式尺寸'}).first()
  const responsiveSize = await responsiveAvatarPanel.locator('antdwc-avatar').evaluate((host) => host.size)
  console.log('avatar responsive', JSON.stringify(responsiveSize))
  if (responsiveSize?.xxl !== 100) throw new Error(`avatar responsive size is wrong: ${JSON.stringify(responsiveSize)}`)

  await page.goto(`${base}#/components/layout`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const layouts = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('layout', JSON.stringify(layouts))
  await page.screenshot({path: 'docs/build/site-layout.png', fullPage: false})
  const layoutRunErrors = []
  for (let index = 0; index < layouts.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) layoutRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('layout run', JSON.stringify({errors: layoutRunErrors}))
  if (layoutRunErrors.length) throw new Error(`layout playground failed:\n${layoutRunErrors.join('\n')}`)

  const sideLayoutPanel = page.locator('antdwc-card.demo-panel').nth(4)
  const sideLayoutSider = sideLayoutPanel.locator('antdwc-layout-sider').first()
  const sideIconBefore = await sideLayoutSider.locator('[slot="trigger"]').textContent()
  await sideLayoutSider.locator('.ant-layout-sider-trigger').first().click({force: true})
  await page.waitForTimeout(350)
  const sideInteraction = await sideLayoutSider.evaluate((host) => ({
    icon: host.querySelector('[slot="trigger"]')?.textContent,
    width: host.shadowRoot?.querySelector('.ant-layout-sider')?.getBoundingClientRect().width,
  }))
  console.log('layout side', JSON.stringify({before: sideIconBefore, ...sideInteraction}))
  if (sideIconBefore !== '‹' || sideInteraction.icon !== '›' || sideInteraction.width !== 80) {
    throw new Error(`layout side trigger did not collapse: ${JSON.stringify({before: sideIconBefore, ...sideInteraction})}`)
  }

  const customTriggerPanel = page.locator('antdwc-card.demo-panel').nth(5)
  const customTriggerSider = customTriggerPanel.locator('antdwc-layout-sider').first()
  await customTriggerPanel.locator('antdwc-button').first().click({force: true})
  await page.waitForTimeout(350)
  const customInteraction = await customTriggerSider.evaluate((host) => ({
    collapsed: host.collapsed,
    icon: host.ownerDocument.querySelectorAll('antdwc-card.demo-panel')[5].querySelector('antdwc-button [slot="icon"]')?.textContent,
  }))
  console.log('layout custom', JSON.stringify(customInteraction))
  if (customInteraction.collapsed !== true || customInteraction.icon !== '☷') {
    throw new Error(`layout custom trigger did not collapse: ${JSON.stringify(customInteraction)}`)
  }

  const responsiveLayoutPanel = page.locator('antdwc-card.demo-panel').nth(7)
  await page.setViewportSize({width: 800, height: 900})
  await page.waitForTimeout(500)
  const breakpointStatus = await responsiveLayoutPanel.locator('.layout-status').textContent()
  console.log('layout responsive', JSON.stringify({status: breakpointStatus}))
  if (!(breakpointStatus?.includes('已触发') || breakpointStatus?.includes('responsive'))) {
    throw new Error(`responsive breakpoint did not fire: ${breakpointStatus}`)
  }
  await page.setViewportSize({width: 1440, height: 1000})
  await page.waitForTimeout(300)

  const fixedSiderLayoutPanel = page.locator('antdwc-card.demo-panel').nth(9)
  const fixedSiderViewport = await fixedSiderLayoutPanel.locator('antdwc-layout-sider').first().evaluate((host) => {
    const root = host.shadowRoot?.querySelector('.ant-layout-sider')
    return {
      height: root?.getBoundingClientRect().height,
      overflow: root ? getComputedStyle(root).overflow : null,
    }
  })
  console.log('layout fixed-sider', JSON.stringify(fixedSiderViewport))
  if (Math.round(fixedSiderViewport.height) !== 420 || fixedSiderViewport.overflow !== 'auto') {
    throw new Error(`fixed-sider viewport is wrong: ${JSON.stringify(fixedSiderViewport)}`)
  }

  await page.goto(`${base}#/components/grid`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const grids = await page.evaluate(() => {
    const panels = [...document.querySelectorAll('antdwc-card.demo-panel')]
    const first = panels[0]
    return {
      demos: panels.length,
      styles: document.querySelectorAll('#root [style]').length,
      cols: first?.querySelectorAll('antdwc-col').length,
      hostWidths: [...(first?.querySelectorAll('antdwc-col') ?? [])].map(host => host.getBoundingClientRect().width),
      innerWidths: [...(first?.querySelectorAll('antdwc-col') ?? [])].map(host => host.shadowRoot?.querySelector('.ant-col')?.getBoundingClientRect().width),
      errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
        try {
          new Function('create', 'slot', editor.value)
          return []
        } catch (error) {
          return [String(error)]
        }
      }),
    }
  })
  console.log('grid', JSON.stringify(grids))
  await page.screenshot({path: 'docs/build/site-grid.png', fullPage: false})
  if (grids.demos !== 13) throw new Error(`expected 13 grid demos, got ${grids.demos}`)
  if (grids.styles) throw new Error(`grid demos leave light-DOM inline styles: ${grids.styles}`)
  if (grids.errors.length) throw new Error(`grid demos do not parse:\n${grids.errors.join('\n')}`)
  if (grids.cols !== 10) throw new Error(`basic grid should have 10 cols, got ${grids.cols}`)
  if (grids.hostWidths.some(width => width !== 0)) {
    throw new Error(`antdwc-col host should be display:contents, got widths ${JSON.stringify(grids.hostWidths)}`)
  }
  const firstColWidth = grids.innerWidths[0]
  const lastColWidth = grids.innerWidths.at(-1)
  if (!firstColWidth || Math.abs(firstColWidth - lastColWidth * 4) > 2) {
    throw new Error(`grid spans collapsed: ${JSON.stringify({firstColWidth, lastColWidth})}`)
  }

  const gridRunErrors = []
  for (let index = 0; index < grids.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) gridRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('grid run', JSON.stringify({errors: gridRunErrors}))
  if (gridRunErrors.length) throw new Error(`grid playground failed:\n${gridRunErrors.join('\n')}`)

  const gridPlayground = page.locator('antdwc-card.demo-panel').nth(11)
  const gridSliders = gridPlayground.locator('antdwc-slider')
  if (await gridSliders.count() !== 3) throw new Error('grid playground should expose 3 sliders')
  console.log('grid playground before', await gridPlayground.evaluate(element => ({
    cols: element.querySelectorAll('antdwc-col').length,
    colSpan: element.querySelector('antdwc-col')?.span,
    code: element.querySelector('.grid-code')?.textContent?.split('\n')[0],
  })))
  await gridSliders.nth(0).click({position: {x: 20, y: 16}})
  await page.keyboard.press('End')
  await page.waitForTimeout(250)
  await gridSliders.nth(2).click({position: {x: 20, y: 16}})
  await page.keyboard.press('End')
  await page.waitForTimeout(300)
  const gridPlaygroundAfter = await gridPlayground.evaluate(element => ({
    cols: element.querySelectorAll('antdwc-col').length,
    colSpan: element.querySelector('antdwc-col')?.span,
    code: element.querySelector('.grid-code')?.textContent,
    marks: [...(element.querySelectorAll('antdwc-slider')[2]?.shadowRoot?.querySelectorAll('.ant-slider-mark-text') ?? [])].map(node => node.textContent),
  }))
  console.log('grid playground after', JSON.stringify({
    cols: gridPlaygroundAfter.cols,
    colSpan: gridPlaygroundAfter.colSpan,
    code: gridPlaygroundAfter.code?.split('\n')[0],
    marks: gridPlaygroundAfter.marks,
  }))
  if (gridPlaygroundAfter.cols !== 24 || gridPlaygroundAfter.colSpan !== 2) {
    throw new Error(`grid playground did not regenerate 12 columns: ${JSON.stringify(gridPlaygroundAfter)}`)
  }
  if (!gridPlaygroundAfter.code?.includes(':span="2"') || !gridPlaygroundAfter.code?.includes('gutter="[48, 16]"')) {
    throw new Error(`grid playground code did not follow sliders: ${gridPlaygroundAfter.code?.split('\n')[0]}`)
  }
  if (gridPlaygroundAfter.marks.join(',') !== '2,3,4,6,8,12') {
    throw new Error(`grid playground marks are wrong: ${gridPlaygroundAfter.marks.join(',')}`)
  }
  await gridPlayground.screenshot({path: 'docs/build/grid-playground.png'})

  await page.goto(`${base}#/components/upload`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const uploadPage = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    uploads: document.querySelectorAll('antdwc-upload').length,
    draggers: document.querySelectorAll('antdwc-upload-dragger').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('upload', JSON.stringify(uploadPage))
  await page.screenshot({path: 'docs/build/site-upload.png', fullPage: false})
  if (uploadPage.demos !== 24) throw new Error(`expected 24 upload demos, got ${uploadPage.demos}`)
  if (uploadPage.styles) throw new Error(`upload demos leave light-DOM inline styles: ${uploadPage.styles}`)
  if (uploadPage.errors.length) throw new Error(`upload demos do not parse:\n${uploadPage.errors.join('\n')}`)
  if (uploadPage.uploads < 20) throw new Error(`expected at least 20 upload hosts, got ${uploadPage.uploads}`)
  if (uploadPage.draggers !== 1) throw new Error(`expected 1 upload dragger, got ${uploadPage.draggers}`)

  const uploadPanels = page.locator('antdwc-card.demo-panel')
  const uploadPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==',
    'base64',
  )
  const uploadState = panel => panel.locator('.upload-demo-state').first().textContent()
  const uploadItems = panel => panel.locator('antdwc-upload .ant-upload-list-item, antdwc-upload-dragger .ant-upload-list-item').count()

  await uploadPanels.nth(0).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'demo.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(400)
  const uploadBasic = {state: await uploadState(uploadPanels.nth(0)), items: await uploadItems(uploadPanels.nth(0))}
  console.log('upload basic', JSON.stringify(uploadBasic))
  if (!uploadBasic.state.includes('files: 1 (demo.png)') || uploadBasic.items !== 1) {
    throw new Error(`upload basic did not keep the selected file: ${JSON.stringify(uploadBasic)}`)
  }

  await uploadPanels.nth(1).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'avatar.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(400)
  const uploadAvatar = await uploadPanels.nth(1).locator('.upload-demo-avatar').evaluate(image => ({
    hidden: image.classList.contains('upload-demo-avatar-hidden'),
    src: image.src.slice(0, 22),
    state: image.closest('.demo-panel-preview')?.querySelector('.upload-demo-state')?.textContent,
  }))
  console.log('upload avatar', JSON.stringify(uploadAvatar))
  if (uploadAvatar.hidden || !uploadAvatar.src.startsWith('data:image/png')) {
    throw new Error(`upload avatar did not preview the selected image: ${JSON.stringify(uploadAvatar)}`)
  }

  await uploadPanels.nth(6).locator('antdwc-upload-dragger').evaluate(host => {
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(new File([new Uint8Array([1, 2, 3])], 'drop.png', {type: 'image/png'}))
    const target = host.shadowRoot.querySelector('.ant-upload-drag-container')
    for (const type of ['dragenter', 'dragover', 'drop']) {
      target.dispatchEvent(new DragEvent(type, {bubbles: true, cancelable: true, dataTransfer}))
    }
  })
  await page.waitForTimeout(500)
  const uploadDrop = {state: await uploadState(uploadPanels.nth(6)), items: await uploadItems(uploadPanels.nth(6))}
  console.log('upload drop', JSON.stringify(uploadDrop))
  if (uploadDrop.items !== 1) throw new Error(`upload dragger did not accept the dropped file: ${JSON.stringify(uploadDrop)}`)

  await page.evaluate(() => {
    const dataTransfer = new DataTransfer()
    dataTransfer.items.add(new File([new Uint8Array([1, 2, 3])], 'pasted.png', {type: 'image/png'}))
    const event = new Event('paste', {bubbles: true, cancelable: true})
    Object.defineProperty(event, 'clipboardData', {value: dataTransfer})
    document.body.dispatchEvent(event)
  })
  await page.waitForTimeout(500)
  const uploadPaste = {state: await uploadState(uploadPanels.nth(7)), items: await uploadItems(uploadPanels.nth(7))}
  console.log('upload paste', JSON.stringify(uploadPaste))
  if (!uploadPaste.state.includes('pasted.png') || uploadPaste.items !== 1) {
    throw new Error(`upload paste did not add the clipboard file: ${JSON.stringify(uploadPaste)}`)
  }

  await uploadPanels.nth(10).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'note.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('hello'),
  })
  await page.waitForTimeout(300)
  const uploadPngReject = {state: await uploadState(uploadPanels.nth(10)), items: await uploadItems(uploadPanels.nth(10))}
  console.log('upload png reject', JSON.stringify(uploadPngReject))
  if (uploadPngReject.items !== 0 || !uploadPngReject.state.includes('note.txt is not a png file')) {
    throw new Error(`upload png-only kept a non-png file: ${JSON.stringify(uploadPngReject)}`)
  }
  await uploadPanels.nth(10).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'pic.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(300)
  const uploadPngAccept = {state: await uploadState(uploadPanels.nth(10)), items: await uploadItems(uploadPanels.nth(10))}
  console.log('upload png accept', JSON.stringify(uploadPngAccept))
  if (uploadPngAccept.items !== 1) throw new Error(`upload png-only rejected a png: ${JSON.stringify(uploadPngAccept)}`)

  await uploadPanels.nth(9).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'manual.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(300)
  const uploadManualStart = uploadPanels.nth(9).locator('antdwc-button').filter({hasText: 'Start Upload'})
  if (await uploadManualStart.evaluate(button => button.disabled)) {
    throw new Error('upload manual Start Upload stayed disabled after a selection')
  }
  await uploadManualStart.click()
  await page.waitForTimeout(300)
  const uploadManual = await uploadState(uploadPanels.nth(9))
  console.log('upload manual', JSON.stringify({state: uploadManual}))
  if (!uploadManual.includes('uploaded: 1 file(s)')) {
    throw new Error(`upload manual did not finish locally: ${uploadManual}`)
  }

  await uploadPanels.nth(13).locator('antdwc-upload').nth(0).locator('input[type=file]').setInputFiles({
    name: 'one.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(250)
  await uploadPanels.nth(13).locator('antdwc-upload').nth(0).locator('input[type=file]').setInputFiles({
    name: 'two.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(350)
  const uploadMax = {
    one: await uploadState(uploadPanels.nth(13)),
    items: await uploadItems(uploadPanels.nth(13)),
  }
  console.log('upload max', JSON.stringify(uploadMax))
  if (!uploadMax.one.includes('files: 1 (two.png)')) {
    throw new Error(`upload maxCount=1 did not replace the file: ${uploadMax.one}`)
  }

  await uploadPanels.nth(14).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'water.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(700)
  const uploadTransform = await uploadState(uploadPanels.nth(14))
  const uploadTransformSrc = await uploadPanels.nth(14).locator('antdwc-image').evaluate(image => image.src.slice(0, 22))
  console.log('upload transform', JSON.stringify({state: uploadTransform, src: uploadTransformSrc}))
  if (!uploadTransform.includes('transformed: water.png') || !uploadTransformSrc.startsWith('data:image/png')) {
    throw new Error(`upload transform did not run beforeUpload: ${uploadTransform}`)
  }

  await uploadPanels.nth(19).locator('antdwc-upload input[type=file]').setInputFiles({
    name: 'crop.png',
    mimeType: 'image/png',
    buffer: uploadPng,
  })
  await page.waitForTimeout(600)
  const uploadCrop = {
    state: await uploadState(uploadPanels.nth(19)),
    src: await uploadPanels.nth(19).locator('antdwc-image').evaluate(image => image.src.slice(0, 22)),
  }
  console.log('upload crop', JSON.stringify(uploadCrop))
  if (!uploadCrop.state.includes('cropped: crop.png') || !uploadCrop.src.startsWith('data:image/png')) {
    throw new Error(`upload crop did not produce a cropped image: ${JSON.stringify(uploadCrop)}`)
  }

  const uploadOrderBefore = await uploadState(uploadPanels.nth(18))
  await uploadPanels.nth(18).locator('antdwc-button').filter({hasText: 'Move first down'}).click()
  await page.waitForTimeout(300)
  const uploadOrderAfter = await uploadState(uploadPanels.nth(18))
  console.log('upload sorting', JSON.stringify({before: uploadOrderBefore, after: uploadOrderAfter}))
  if (!uploadOrderAfter.startsWith('order: image2.png / image1.png')) {
    throw new Error(`upload sorting did not reorder fileList: ${uploadOrderAfter}`)
  }

  const uploadStyle = await uploadPanels.nth(21).locator('antdwc-upload').first().evaluate(host => {
    const item = host.shadowRoot.querySelector('.ant-upload-list-item')
    return {backgroundColor: item ? getComputedStyle(item).backgroundColor : null}
  })
  const uploadSemantic = await uploadPanels.nth(23).locator('antdwc-upload').evaluate(host => {
    const names = [...host.shadowRoot.querySelectorAll('.upload-semantic-root, .upload-semantic-list, .upload-semantic-item')]
    return names.map(node => String(node.className))
  })
  console.log('upload style', JSON.stringify({style: uploadStyle, semantic: uploadSemantic.length}))
  if (uploadStyle.backgroundColor !== 'rgba(5, 5, 5, 0.06)') {
    throw new Error(`upload styles.item did not reach the row: ${JSON.stringify(uploadStyle)}`)
  }
  if (uploadSemantic.length < 5) throw new Error(`upload semantic classes missing: ${uploadSemantic.join(' | ')}`)

  const uploadProgressText = await uploadPanels.nth(20).locator('.ant-upload-list-item').first().evaluate(host => host.textContent)
  if (!uploadProgressText?.includes('62%')) throw new Error(`upload progress format missing: ${uploadProgressText}`)
  await uploadPanels.nth(0).screenshot({path: 'docs/build/upload-basic.png'})

  await page.goto(`${base}#/components/form`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(800)
  const formPage = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    forms: document.querySelectorAll('antdwc-form').length,
    items: document.querySelectorAll('antdwc-form-item').length,
    controllers: [...document.querySelectorAll('antdwc-form')].filter(form => form.controller).length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
      const value = editor.value ?? ''
      try {
        new Function(value)
        return []
      } catch (error) {
        return [`${editor.closest('.demo-panel')?.querySelector('.demo-panel-title')?.textContent}: ${error.message}`]
      }
    }),
  }))
  console.log('form', JSON.stringify(formPage))
  if (formPage.demos !== 45) throw new Error(`expected 45 form demos, got ${formPage.demos}`)
  if (formPage.errors.length) throw new Error(`form demos do not parse:\n${formPage.errors.join('\n')}`)
  if (formPage.forms < 45) throw new Error(`expected at least 45 form hosts, got ${formPage.forms}`)
  if (formPage.items < 150) throw new Error(`expected at least 150 form items, got ${formPage.items}`)
  if (formPage.controllers < 40) throw new Error(`form controllers missing: ${formPage.controllers}`)

  const formPanels = page.locator('antdwc-card.demo-panel')
  const formOutput = panel => panel.locator('pre.form-demo-output').last().textContent()
  const requiredMark = await formPanels
    .nth(0)
    .locator('antdwc-form-item')
    .first()
    .evaluate(item => ({
      required: item.required,
      label: Boolean(item.shadowRoot?.querySelector('.ant-form-item-required')),
    }))
  console.log('form required', JSON.stringify(requiredMark))
  if (!requiredMark.required || !requiredMark.label) {
    throw new Error(`required rule did not mark the label: ${JSON.stringify(requiredMark)}`)
  }

  const formBasic = formPanels.nth(0)
  await formBasic.getByText('Submit', {exact: true}).click()
  await page.waitForTimeout(300)
  const formBasicInvalid = await formOutput(formBasic)
  if (!formBasicInvalid.includes('invalid') || !formBasicInvalid.includes('Please input your username!')) {
    throw new Error(`form basic did not reject empty fields: ${formBasicInvalid}`)
  }
  await formBasic.locator('antdwc-input input').first().fill('demo')
  await formBasic.locator('antdwc-input-password input').fill('secret')
  await page.waitForTimeout(200)
  await formBasic.getByText('Submit', {exact: true}).click()
  await page.waitForTimeout(300)
  const formBasicValid = await formOutput(formBasic)
  console.log('form basic', JSON.stringify({invalid: formBasicInvalid.includes('Please input'), valid: formBasicValid.includes('"username": "demo"')}))
  if (!formBasicValid.includes('"username": "demo"') || !formBasicValid.includes('"password": "secret"')) {
    throw new Error(`form basic did not submit values: ${formBasicValid}`)
  }

  const formHooks = formPanels.nth(1)
  await formHooks.getByText('Fill form', {exact: true}).click()
  await page.waitForTimeout(200)
  const formHooksNote = await formHooks.locator('antdwc-input input').first().inputValue()
  await formHooks.getByText('Submit', {exact: true}).click()
  await page.waitForTimeout(300)
  const formHooksOutput = await formOutput(formHooks)
  console.log('form hooks', JSON.stringify({note: formHooksNote, values: formHooksOutput.includes('"gender": "male"')}))
  if (formHooksNote !== 'Hi, man!') throw new Error(`fill form did not update note: ${formHooksNote}`)
  if (!formHooksOutput.includes('"gender": "male"')) throw new Error(`fill form did not submit gender: ${formHooksOutput}`)

  const formValidateOnly = formPanels.nth(15)
  await formValidateOnly.getByText('Validate Only', {exact: true}).click()
  await page.waitForTimeout(300)
  const formValidateOnlyOutput = await formOutput(formValidateOnly)
  const formValidateOnlyError = await formValidateOnly
    .locator('antdwc-form-item')
    .first()
    .evaluate(item => Boolean(item.shadowRoot?.querySelector('.ant-form-item-has-error, .ant-form-item-explain-error')))
  console.log('form validate-only', JSON.stringify({output: formValidateOnlyOutput, painted: formValidateOnlyError}))
  if (!formValidateOnlyOutput.includes('Validate only failed') || formValidateOnlyError) {
    throw new Error(`validateOnly painted errors or missed failure: ${formValidateOnlyOutput}`)
  }

  const formDynamic = formPanels.nth(19)
  const formDynamicBefore = await formDynamic.locator('antdwc-form-item').count()
  await formDynamic.getByText('+ Add field', {exact: true}).click()
  await page.waitForTimeout(300)
  const formDynamicAfter = await formDynamic.locator('antdwc-form-item').count()
  console.log('form dynamic', JSON.stringify({before: formDynamicBefore, after: formDynamicAfter}))
  if (formDynamicAfter !== formDynamicBefore + 1) throw new Error('dynamic form item did not add a field')

  const formSearch = formPanels.nth(30)
  const searchBefore = await formSearch.locator('antdwc-form-item').count()
  await formSearch.getByText('Expand', {exact: true}).click()
  await page.waitForTimeout(300)
  const searchExpanded = await formSearch.locator('antdwc-form-item').count()
  await formSearch.getByText('Collapse', {exact: true}).click()
  await page.waitForTimeout(300)
  const searchCollapsed = await formSearch.locator('antdwc-form-item').count()
  await formSearch.getByText('Search', {exact: true}).click()
  await page.waitForTimeout(300)
  const searchOutput = await formOutput(formSearch)
  console.log('form search', JSON.stringify({before: searchBefore, expanded: searchExpanded, collapsed: searchCollapsed, invalid: searchOutput.includes('invalid')}))
  if (searchBefore !== 6 || searchExpanded !== 10 || searchCollapsed !== 6) {
    throw new Error(`advanced search field counts drifted: ${searchBefore}/${searchExpanded}/${searchCollapsed}`)
  }
  if (!searchOutput.includes('invalid')) throw new Error(`advanced search accepted empty fields: ${searchOutput}`)

  const formContext = formPanels.nth(26)
  await formContext.getByText('Add User', {exact: true}).click()
  await page.waitForTimeout(300)
  const contextModal = formContext.locator('antdwc-modal')
  await contextModal.locator('antdwc-input input').fill('Alice')
  await contextModal.locator('antdwc-input-number input').fill('30')
  await page.waitForTimeout(200)
  await contextModal.getByText('Create', {exact: true}).click()
  await page.waitForTimeout(400)
  const contextState = {
    open: await contextModal.evaluate(modal => Boolean(modal.open)),
    hasUser: (await formContext.innerText()).includes('Alice - 30'),
  }
  console.log('form context', JSON.stringify(contextState))
  if (contextState.open || !contextState.hasUser) {
    throw new Error(`modal form did not append the user: ${JSON.stringify(contextState)}`)
  }

  const formDynamicRule = formPanels.nth(35)
  await formDynamicRule.locator('antdwc-checkbox').click()
  await page.waitForTimeout(200)
  await formDynamicRule.getByText('Check', {exact: true}).click()
  await page.waitForTimeout(300)
  const formDynamicRuleOutput = await formOutput(formDynamicRule)
  console.log('form dynamic rule', JSON.stringify({output: formDynamicRuleOutput.slice(0, 80)}))
  if (!formDynamicRuleOutput.includes('Please input your nickname')) {
    throw new Error(`dynamic rule did not pick up nickname: ${formDynamicRuleOutput}`)
  }

  await formPanels.nth(39).getByText('Submit', {exact: true}).click()
  await page.waitForTimeout(300)
  const formOtherOutput = await formOutput(formPanels.nth(39))
  console.log('form other controls', JSON.stringify({invalid: formOtherOutput.includes('Please select your country!')}))
  if (!formOtherOutput.includes('invalid') || !formOtherOutput.includes('Please select your country!')) {
    throw new Error(`validate-other did not reject empty select: ${formOtherOutput}`)
  }

  const formStyleHost = await formPanels.nth(40).locator('antdwc-form').first().evaluate(host => ({
    className: host.className,
    border: getComputedStyle(host).borderTopWidth,
  }))
  const formSemantic = await formPanels.nth(44).locator('antdwc-form').evaluate(host => ({
    className: host.className,
    items: [...host.querySelectorAll('antdwc-form-item')].map(item => item.className),
  }))
  console.log('form style', JSON.stringify({style: formStyleHost, semantic: formSemantic.items.length}))
  if (!formStyleHost.className.includes('form-demo-root')) throw new Error('style-class form host class missing')
  if (!formSemantic.className.includes('form-semantic-root') || formSemantic.items.length !== 2) {
    throw new Error(`semantic form classes missing: ${JSON.stringify(formSemantic)}`)
  }

  await formPanels.nth(0).screenshot({path: 'docs/build/form-basic.png'})
  await formPanels.nth(9).screenshot({path: 'docs/build/form-required.png'})
  await formPanels.nth(21).screenshot({path: 'docs/build/form-complex.png'})
  await formPanels.nth(44).screenshot({path: 'docs/build/form-semantic.png'})

  await page.goto(`${base}#/components/table`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const tablePage = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    hosts: document.querySelectorAll('antdwc-table').length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
      try {
        new Function(editor.value ?? '')
        return []
      } catch (error) {
        return [`${editor.closest('.demo-panel')?.querySelector('.demo-panel-title')?.textContent}: ${error.message}`]
      }
    }),
  }))
  console.log('table', JSON.stringify(tablePage))
  if (tablePage.demos !== 47) throw new Error(`expected 47 table demos, got ${tablePage.demos}`)
  if (tablePage.errors.length) throw new Error(`table demos do not parse:\n${tablePage.errors.join('\n')}`)
  if (tablePage.hosts < 47) throw new Error(`expected at least 47 table hosts, got ${tablePage.hosts}`)

  const tablePanels = page.locator('antdwc-card.demo-panel')
  const tableOutput = panel => panel.locator('pre.table-demo-output').last().textContent()
  const tableRows = (panel, index = 0) =>
    panel.locator('antdwc-table').nth(index).evaluate(host =>
      host.shadowRoot?.querySelectorAll('.ant-table-tbody .ant-table-row').length ?? -1,
    )

  const tableBasic = {
    rows: await tableRows(tablePanels.nth(0)),
    headers: await tablePanels.nth(0).locator('antdwc-table').evaluate(host =>
      host.shadowRoot?.querySelectorAll('.ant-table-thead th').length ?? -1,
    ),
  }
  console.log('table basic', JSON.stringify(tableBasic))
  if (tableBasic.rows !== 3 || tableBasic.headers !== 5) {
    throw new Error(`table basic layout mismatch: ${JSON.stringify(tableBasic)}`)
  }

  const fixedHeader = await tablePanels.nth(6).locator('antdwc-table').evaluate(host => {
    const box = selector => host.shadowRoot?.querySelector(selector)?.getBoundingClientRect()
    return {
      header: box('.ant-table-header')?.height ?? 0,
      body: box('.ant-table-body')?.height ?? 0,
      pagination: box('.ant-pagination')?.height ?? 0,
    }
  })
  console.log('table fixed header', JSON.stringify(fixedHeader))
  if (!fixedHeader.header || !fixedHeader.body || !fixedHeader.pagination || fixedHeader.body <= fixedHeader.header) {
    throw new Error(`fixed header did not split the table: ${JSON.stringify(fixedHeader)}`)
  }

  const autoHeight = await tablePanels.nth(7).locator('antdwc-table').evaluate(host => {
    const box = selector => host.shadowRoot?.querySelector(selector)?.getBoundingClientRect()
    const header = box('.ant-table-header')?.height ?? 0
    const body = box('.ant-table-body')?.height ?? 0
    const pagination = box('.ant-pagination')?.height ?? 0
    return {header, body, pagination, host: host.getBoundingClientRect().height}
  })
  console.log('table auto height', JSON.stringify(autoHeight))
  if (autoHeight.body < 250 || Math.abs(autoHeight.host - autoHeight.header - autoHeight.body - autoHeight.pagination) > 3) {
    throw new Error(`auto height did not fit the stage: ${JSON.stringify(autoHeight)}`)
  }

  const tableSummary = await tablePanels.nth(15).locator('antdwc-table').first().evaluate(host => ({
    summaries: host.shadowRoot?.querySelectorAll('.ant-table-summary').length ?? 0,
    text: host.shadowRoot?.querySelector('.ant-table-summary')?.textContent ?? '',
  }))
  console.log('table summary', JSON.stringify(tableSummary))
  if (tableSummary.summaries !== 1 || !tableSummary.text.includes('Total') || !tableSummary.text.includes('Balance')) {
    throw new Error(`summary footer missing: ${JSON.stringify(tableSummary)}`)
  }

  const tableExpandPanel = tablePanels.nth(32)
  await tableExpandPanel.locator('antdwc-table .ant-table-row-expand-icon').first().click()
  await page.waitForTimeout(300)
  const tableExpanded = await tableExpandPanel.locator('antdwc-table').evaluate(host => ({
    rows: host.shadowRoot?.querySelectorAll('.ant-table-expanded-row').length ?? 0,
    text: host.shadowRoot?.querySelector('.ant-table-expanded-row')?.textContent ?? '',
  }))
  console.log('table expand', JSON.stringify(tableExpanded))
  if (tableExpanded.rows !== 1 || !tableExpanded.text.includes('My name is John Brown')) {
    throw new Error(`expandable did not open the row: ${JSON.stringify(tableExpanded)}`)
  }

  const tableSelectionPanel = tablePanels.nth(37)
  await tableSelectionPanel.locator('antdwc-table .ant-table-tbody .ant-checkbox-input').first().click({force: true})
  await page.waitForTimeout(300)
  const tableSelection = await tableOutput(tableSelectionPanel)
  console.log('table selection', JSON.stringify({state: tableSelection}))
  if (!tableSelection.includes('selected: 1')) throw new Error(`row selection did not register: ${tableSelection}`)

  const tableFilterPanel = tablePanels.nth(17)
  const tableFilterHost = tableFilterPanel.locator('antdwc-table')
  const tableFilterBefore = await tableRows(tableFilterPanel)
  await tableFilterHost.locator('.ant-table-filter-trigger').first().click()
  await page.waitForTimeout(250)
  const tableFilterInput = tableFilterHost.locator('.table-demo-filter-panel input').first()
  await tableFilterInput.fill('Jim')
  await tableFilterHost.locator('.table-demo-filter-button').filter({hasText: 'Search'}).click()
  await page.waitForTimeout(350)
  const tableFilterAfter = await tableRows(tableFilterPanel)
  console.log('table filter', JSON.stringify({before: tableFilterBefore, after: tableFilterAfter}))
  if (!(tableFilterAfter < tableFilterBefore) || tableFilterAfter < 1) {
    throw new Error(`custom filter did not narrow the rows: ${tableFilterBefore} -> ${tableFilterAfter}`)
  }

  const tableVirtualPanel = tablePanels.nth(42)
  await tableVirtualPanel.getByText('Scroll To index 999', {exact: true}).click()
  await page.waitForTimeout(400)
  const tableVirtualScroll = await tableVirtualPanel.locator('antdwc-table').evaluate(host =>
    host.shadowRoot?.querySelector('.ant-table-tbody-virtual-holder')?.scrollTop ?? 0,
  )
  if (!(tableVirtualScroll > 0)) throw new Error(`virtual scrollTo did not scroll the body: ${tableVirtualScroll}`)
  await tableVirtualPanel.getByText('Less', {exact: true}).click()
  await page.waitForTimeout(350)
  const tableVirtual = await tableOutput(tableVirtualPanel)
  console.log('table virtual', JSON.stringify({scrollTop: tableVirtualScroll, state: tableVirtual}))
  if (!tableVirtual.includes('rows: 4')) throw new Error(`virtual list count did not update: ${tableVirtual}`)

  const tableDynamicPanel = tablePanels.nth(44)
  await tableDynamicPanel
    .locator('.table-demo-control')
    .filter({hasText: 'Title'})
    .first()
    .locator('antdwc-switch')
    .click()
  await page.waitForTimeout(300)
  const tableDynamicTitle = await tableDynamicPanel.locator('antdwc-table').evaluate(host => {
    const wrapper = host.shadowRoot?.querySelector('.ant-table-title')
    return {
      light: host.querySelector('[slot=title]')?.textContent ?? '',
      hidden: host.querySelector('[slot=title]')?.hidden ?? true,
      display: wrapper ? getComputedStyle(wrapper).display : null,
    }
  })
  console.log('table dynamic', JSON.stringify(tableDynamicTitle))
  if (tableDynamicTitle.light !== 'Here is title' || tableDynamicTitle.hidden || tableDynamicTitle.display === 'none') {
    throw new Error(`dynamic title did not mount: ${JSON.stringify(tableDynamicTitle)}`)
  }

  const tableEditPanel = tablePanels.nth(28)
  const tableEditHost = tableEditPanel.locator('antdwc-table')
  await tableEditHost.getByText('Edit', {exact: true}).first().click()
  await page.waitForTimeout(300)
  const tableEditInput = tableEditHost.locator('antdwc-input input').first()
  await tableEditInput.fill('Changed 0')
  await tableEditHost.getByText('Save', {exact: true}).click()
  await page.waitForTimeout(350)
  const tableEdited = {
    state: await tableOutput(tableEditPanel),
    first: await tableEditHost.evaluate(host => host.shadowRoot?.querySelector('.ant-table-tbody .ant-table-row td')?.textContent),
  }
  console.log('table edit row', JSON.stringify(tableEdited))
  if (!tableEdited.state.includes('saved row') || tableEdited.first !== 'Changed 0') {
    throw new Error(`edit row did not save: ${JSON.stringify(tableEdited)}`)
  }

  const tableRowClickPanel = tablePanels.nth(38)
  await tableRowClickPanel.locator('antdwc-table .ant-table-tbody .ant-table-row').first().locator('td').nth(1).click()
  await page.waitForTimeout(300)
  const tableRowClick = await tableOutput(tableRowClickPanel)
  console.log('table row click', JSON.stringify({state: tableRowClick}))
  if (!tableRowClick.includes('selected: 1')) throw new Error(`row click did not select: ${tableRowClick}`)

  const tableDragPanel = tablePanels.nth(25)
  const tableDragRows = tableDragPanel.locator('antdwc-table .ant-table-tbody .ant-table-row')
  await tableDragRows.nth(0).dragTo(tableDragRows.nth(2))
  await page.waitForTimeout(350)
  const tableDrag = await tableOutput(tableDragPanel)
  console.log('table drag', JSON.stringify({state: tableDrag.slice(0, 80)}))
  if (!tableDrag.includes('order: Jim Green')) throw new Error(`drag sorting did not reorder: ${tableDrag}`)

  const tableResizePanel = tablePanels.nth(27)
  const tableResizeHost = tableResizePanel.locator('antdwc-table')
  const tableResizeHandle = tableResizeHost.locator('.ant-table-resize-handle').first()
  await tableResizeHandle.scrollIntoViewIfNeeded()
  await page.waitForTimeout(200)
  const tableResizeBox = await tableResizeHandle.boundingBox()
  const tableWidthBefore = await tableResizeHost.evaluate(host =>
    host.shadowRoot?.querySelector('.ant-table-thead th')?.getBoundingClientRect().width ?? 0,
  )
  await page.mouse.move(tableResizeBox.x + tableResizeBox.width / 2, tableResizeBox.y + tableResizeBox.height / 2)
  await page.mouse.down()
  await page.mouse.move(tableResizeBox.x + 100, tableResizeBox.y + tableResizeBox.height / 2, {steps: 10})
  await page.mouse.up()
  await page.waitForTimeout(350)
  const tableResize = {
    state: await tableOutput(tableResizePanel),
    width: await tableResizeHost.evaluate(host =>
      host.shadowRoot?.querySelector('.ant-table-thead th')?.getBoundingClientRect().width ?? 0,
    ),
  }
  console.log('table resize', JSON.stringify({before: tableWidthBefore, ...tableResize}))
  if (!tableResize.state.includes('resized: date') || !(tableResize.width > tableWidthBefore)) {
    throw new Error(`column resize did not apply: ${JSON.stringify(tableResize)}`)
  }

  const tableSemantic = await tablePanels.nth(46).locator('antdwc-table').first().evaluate(host => ({
    root: host.shadowRoot?.querySelector('.ant-table-wrapper')?.className ?? '',
    header: host.shadowRoot?.querySelector('.ant-table-thead th')?.className ?? '',
    body: host.shadowRoot?.querySelector('.ant-table-tbody td')?.className ?? '',
  }))
  console.log('table semantic', JSON.stringify({root: tableSemantic.root.includes('table-demo-semantic-root'), header: tableSemantic.header, body: tableSemantic.body}))
  if (
    !tableSemantic.root.includes('table-demo-semantic-root') ||
    !tableSemantic.header.includes('table-demo-semantic-header-cell') ||
    !tableSemantic.body.includes('table-demo-semantic-body-cell')
  ) {
    throw new Error(`semantic classes missing: ${JSON.stringify(tableSemantic)}`)
  }

  await tablePanels.nth(0).screenshot({path: 'docs/build/table-basic.png'})
  await tablePanels.nth(7).screenshot({path: 'docs/build/table-auto-height.png'})
  await tablePanels.nth(46).screenshot({path: 'docs/build/table-semantic.png'})

  const docSlugs = [
    'awesome', 'cli', 'common-props', 'compatible-style', 'contributing', 'customize-theme',
    'design-md', 'faq', 'for-agents', 'getting-started', 'i18n', 'introduce', 'llms', 'mcp',
    'migration-antdv-next', 'nuxt', 'secondary-development', 'skills', 'tailwindcss', 'unocss',
  ]
  const docFailures = []
  for (const slug of docSlugs) {
    await page.goto(`${base}#/docs/vue/${slug}`, {waitUntil: 'domcontentloaded'})
    await page.waitForTimeout(500)
    const docPage = await page.evaluate(() => ({
      h1: document.querySelector('.component-title')?.textContent?.trim() ?? '',
      markdown: document.querySelectorAll('.markdown-view').length,
      unsupported: document.querySelectorAll('.markdown-unsupported').length,
      demos: document.querySelectorAll('.demo-panel').length,
    }))
    if (!docPage.h1 || docPage.markdown !== 1 || docPage.unsupported || docPage.demos) {
      docFailures.push(`${slug}: ${JSON.stringify(docPage)}`)
    }
  }
  console.log('docs pages', JSON.stringify({pages: docSlugs.length, failures: docFailures}))
  if (docFailures.length) throw new Error(`docs pages failed:\n${docFailures.join('\n')}`)

  await page.goto(`${base}#/docs/vue/introduce`, {waitUntil: 'domcontentloaded'})
  await page.waitForTimeout(600)
  const docsIntroduce = await page.evaluate(() => ({
    title: document.title,
    h1: document.querySelector('.component-title')?.textContent?.trim() ?? '',
    headings: document.querySelectorAll('.markdown-heading[id]').length,
    images: Array.from(document.querySelectorAll('.pic-plus img')).map(image => ({
      src: image.getAttribute('src') ?? '',
      loaded: image.naturalWidth > 0,
    })),
    rootLink: document.querySelector('.markdown-view antdwc-typography-link[href="#/"]')?.getAttribute('href') ?? '',
  }))
  console.log('docs introduce', JSON.stringify(docsIntroduce))
  if (docsIntroduce.title !== 'Ant Design of Vue · antdv-next-wc' || docsIntroduce.headings < 8) {
    throw new Error(`docs introduce did not render: ${JSON.stringify(docsIntroduce)}`)
  }
  if (docsIntroduce.images.length !== 3 || docsIntroduce.images.some(image => !image.loaded)) {
    throw new Error(`docs introduce assets missing: ${JSON.stringify(docsIntroduce.images)}`)
  }
  if (!docsIntroduce.rootLink) throw new Error('docs root link was not rewritten to #/')

  await page.goto(`${base}#/docs/vue/getting-started`, {waitUntil: 'domcontentloaded'})
  await page.waitForTimeout(600)
  const docsGettingStarted = await page.evaluate(() => {
    const tabs = document.querySelector('antdwc-tabs')
    const iframe = document.querySelector('.doc-iframe')
    return {
      h1: document.querySelector('.component-title')?.textContent?.trim() ?? '',
      tabs: document.querySelectorAll('antdwc-tabs').length,
      tabLabels: Array.from(tabs?.shadowRoot?.querySelectorAll('.ant-tabs-tab') ?? []).map(tab => tab.textContent?.trim() ?? ''),
      iframe: iframe?.getAttribute('src') ?? '',
      code: document.querySelectorAll('.markdown-code').length,
    }
  })
  console.log('docs getting-started', JSON.stringify(docsGettingStarted))
  if (docsGettingStarted.tabs !== 2 || docsGettingStarted.tabLabels.join(',') !== 'npm,yarn,pnpm,Bun') {
    throw new Error(`install tabs missing: ${JSON.stringify(docsGettingStarted)}`)
  }
  if (!docsGettingStarted.iframe.includes('stackblitz.com') || docsGettingStarted.code < 2) {
    throw new Error(`getting-started blocks missing: ${JSON.stringify(docsGettingStarted)}`)
  }

  await page.goto(`${base}#/docs/vue/customize-theme`, {waitUntil: 'domcontentloaded'})
  await page.waitForTimeout(900)
  const docsTheme = await page.evaluate(() => {
    const tables = [...document.querySelectorAll('antdwc-table')]
    return {
      alerts: document.querySelectorAll('antdwc-alert').length,
      literal: (document.querySelector('.markdown-view')?.textContent ?? '').includes(':::'),
      tables: tables.length,
      rows: tables.map(table => table.shadowRoot?.querySelectorAll('.ant-table-row').length ?? -1),
      firstRow: tables[0]?.shadowRoot?.querySelector('.ant-table-row')?.textContent?.slice(0, 80) ?? '',
      headings: document.querySelectorAll('.markdown-heading[id]').length,
    }
  })
  console.log('docs theme', JSON.stringify(docsTheme))
  if (docsTheme.alerts !== 3 || docsTheme.literal || docsTheme.tables !== 3) {
    throw new Error(`docs theme containers or token tables missing: ${JSON.stringify(docsTheme)}`)
  }
  if (JSON.stringify(docsTheme.rows) !== '[47,112,90]' || !docsTheme.firstRow.includes('borderRadius')) {
    throw new Error(`docs token tables have wrong rows: ${JSON.stringify(docsTheme)}`)
  }
  await page.locator('antdwc-table').first().screenshot({path: 'docs/build/docs-token-table.png'})

  await page.goto(`${base}#/docs/vue/secondary-development`, {waitUntil: 'domcontentloaded'})
  await page.waitForTimeout(500)
  const docsSecondary = await page.evaluate(() => ({
    demoPanels: document.querySelectorAll('.demo-panel').length,
    demoCode: Array.from(document.querySelectorAll('.markdown-code')).some(code =>
      (code.textContent ?? '').includes('<demo-group>'),
    ),
  }))
  console.log('docs secondary', JSON.stringify(docsSecondary))
  if (docsSecondary.demoPanels || !docsSecondary.demoCode) {
    throw new Error(`demo tags inside code fences were executed: ${JSON.stringify(docsSecondary)}`)
  }

  await page.goto(`${base}#/docs/vue/faq`, {waitUntil: 'domcontentloaded'})
  await page.waitForTimeout(500)
  const docsLinks = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.markdown-view antdwc-typography-link'))
      .map(link => link.getAttribute('href') ?? '')
      .filter(href => !/^https?:/.test(href)),
  )
  console.log('docs links', JSON.stringify(docsLinks.slice(0, 6)))
  if (!docsLinks.includes('#/components/config-provider#config-provider-demo-locale')) {
    throw new Error(`docs internal component link was not rewritten: ${JSON.stringify(docsLinks)}`)
  }

  await page.goto(`${base}#/components/typography`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const typographies = await page.evaluate(() => {
    const panels = [...document.querySelectorAll('antdwc-card.demo-panel')]
    const inline = panels[0]?.querySelector('antdwc-typography-text')
    return {
      demos: panels.length,
      styles: document.querySelectorAll('#root [style]').length,
      inlineDisplay: inline ? getComputedStyle(inline).display : null,
      errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
        try {
          new Function('create', 'slot', editor.value)
          return []
        } catch (error) {
          return [String(error)]
        }
      }),
    }
  })
  console.log('typography', JSON.stringify(typographies))
  await page.screenshot({path: 'docs/build/site-typography.png', fullPage: false})
  if (typographies.demos !== 11) throw new Error(`expected 11 typography demos, got ${typographies.demos}`)
  if (typographies.styles) throw new Error(`typography demos leave light-DOM inline styles: ${typographies.styles}`)
  if (typographies.errors.length) throw new Error(`typography demos do not parse:\n${typographies.errors.join('\n')}`)
  if (typographies.inlineDisplay !== 'inline') {
    throw new Error(`typography text host should be inline, got ${typographies.inlineDisplay}`)
  }

  const typographyRunErrors = []
  for (let index = 0; index < typographies.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) typographyRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('typography run', JSON.stringify({errors: typographyRunErrors}))
  if (typographyRunErrors.length) throw new Error(`typography playground failed:\n${typographyRunErrors.join('\n')}`)

  const typographyEditablePanel = page.locator('antdwc-card.demo-panel').nth(4)
  const typographyFirstParagraph = typographyEditablePanel.locator('antdwc-typography-paragraph').first()
  await typographyFirstParagraph.locator('.ant-typography-edit').first().click({force: true})
  await page.waitForTimeout(200)
  const typographyTextarea = typographyFirstParagraph.locator('textarea').first()
  await typographyTextarea.fill('Edited typography')
  await typographyTextarea.press('Enter')
  await page.waitForTimeout(300)
  const typographyEditedText = await typographyFirstParagraph.evaluate(host => host.textContent)
  console.log('typography edit', JSON.stringify({text: typographyEditedText}))
  if (typographyEditedText !== 'Edited typography') {
    throw new Error(`typography editable.onChange did not write back: ${typographyEditedText}`)
  }
  await typographyEditablePanel.screenshot({path: 'docs/build/typography-editable.png'})

  const typographyControlledPanel = page.locator('antdwc-card.demo-panel').nth(7)
  const typographyControlledParagraph = typographyControlledPanel.locator('antdwc-typography-paragraph')
  const typographyControlledSlider = typographyControlledPanel.locator('antdwc-slider')
  const typographySliderWidth = (await typographyControlledSlider.boundingBox())?.width ?? 0
  await typographyControlledPanel.locator('antdwc-switch').click({force: true})
  await page.waitForTimeout(250)
  await typographyControlledSlider.click({position: {x: 20, y: 16}})
  await page.keyboard.press('End')
  await page.waitForTimeout(250)
  const typographyControlled = await typographyControlledParagraph.evaluate(host => host.ellipsis)
  console.log('typography controlled', JSON.stringify({width: typographySliderWidth, ...typographyControlled}))
  if (typographySliderWidth < 300) {
    throw new Error(`typography toolbar slider collapsed to ${typographySliderWidth}px`)
  }
  if (typographyControlled?.expanded !== true || typographyControlled?.rows !== 20) {
    throw new Error(`typography controlled ellipsis is wrong: ${JSON.stringify(typographyControlled)}`)
  }

  await page.goto(`${base}#/components/badge`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const badges = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    ribbons: document.querySelectorAll('antdwc-badge-ribbon').length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('badge', JSON.stringify(badges))
  await page.screenshot({path: 'docs/build/site-badge.png', fullPage: false})
  if (badges.demos !== 15) throw new Error(`expected 15 badge demos, got ${badges.demos}`)
  if (badges.styles) throw new Error(`badge demos leave light-DOM inline styles: ${badges.styles}`)
  if (badges.errors.length) throw new Error(`badge demos do not parse:\n${badges.errors.join('\n')}`)
  if (badges.ribbons < 11) throw new Error(`expected at least 11 badge ribbons, got ${badges.ribbons}`)
  await page.locator('antdwc-card.demo-panel').nth(10).screenshot({path: 'docs/build/badge-ribbon.png'})

  const badgeRunErrors = []
  for (let index = 0; index < badges.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) badgeRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('badge run', JSON.stringify({errors: badgeRunErrors}))
  if (badgeRunErrors.length) throw new Error(`badge playground failed:\n${badgeRunErrors.join('\n')}`)

  const badgeChangePanel = page.locator('antdwc-card.demo-panel').nth(4)
  const badgeChangeTarget = badgeChangePanel.locator('antdwc-badge').first()
  const badgeCountBefore = await badgeChangeTarget.evaluate(host => host.count)
  await badgeChangePanel.locator('antdwc-button').nth(1).click({force: true})
  await page.waitForTimeout(200)
  const badgeCountAfter = await badgeChangeTarget.evaluate(host => host.count)
  console.log('badge change', JSON.stringify({before: badgeCountBefore, after: badgeCountAfter}))
  if (badgeCountAfter !== badgeCountBefore + 1) {
    throw new Error(`badge change button did not increment count: ${JSON.stringify({before: badgeCountBefore, after: badgeCountAfter})}`)
  }
  await badgeChangePanel.screenshot({path: 'docs/build/badge-change.png'})
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/badge-basic.png'})

  await page.goto(`${base}#/components/anchor`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const anchors = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('anchor', JSON.stringify(anchors))
  await page.screenshot({path: 'docs/build/site-anchor.png', fullPage: false})
  if (anchors.demos !== 10) throw new Error(`expected 10 anchor demos, got ${anchors.demos}`)
  if (anchors.styles) throw new Error(`anchor demos leave light-DOM inline styles: ${anchors.styles}`)
  if (anchors.errors.length) throw new Error(`anchor demos do not parse:\n${anchors.errors.join('\n')}`)

  const anchorRunErrors = []
  for (let index = 0; index < anchors.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) anchorRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('anchor run', JSON.stringify({errors: anchorRunErrors}))
  if (anchorRunErrors.length) throw new Error(`anchor playground failed:\n${anchorRunErrors.join('\n')}`)

  const basicAnchor = page.locator('antdwc-card.demo-panel').first()
  const basicAnchorHost = basicAnchor.locator('antdwc-anchor')
  const basicAnchorScroll = basicAnchor.locator('.anchor-scroll')
  const basicAnchorDims = await basicAnchor.evaluate(host => {
    const scroll = host.querySelector('.anchor-scroll')
    const anchor = host.querySelector('antdwc-anchor')
    return {
      scrollHeight: scroll?.scrollHeight,
      scrollWidth: scroll?.clientWidth,
      anchorWidth: anchor?.getBoundingClientRect().width,
      anchorHeight: anchor?.getBoundingClientRect().height,
    }
  })
  console.log('anchor dims', JSON.stringify(basicAnchorDims))
  await basicAnchorScroll.evaluate(element => { element.scrollTop = 0 })
  await basicAnchorHost.getByText('Part 2', {exact: true}).click()
  await page.waitForTimeout(1200)
  const basicAnchorAfter = {
    hash: await page.evaluate(() => location.hash),
    scrollTop: await basicAnchorScroll.evaluate(element => element.scrollTop),
    active: await basicAnchorHost.evaluate(host => host.shadowRoot?.querySelector('.ant-anchor-link-active')?.textContent ?? null),
  }
  console.log('anchor basic', JSON.stringify(basicAnchorAfter))
  if (basicAnchorAfter.scrollTop < 200) {
    throw new Error(`anchor click did not scroll local container: ${JSON.stringify(basicAnchorAfter)}`)
  }
  if (basicAnchorAfter.hash !== '#/components/anchor') {
    throw new Error(`anchor click rewrote the site hash route: ${basicAnchorAfter.hash}`)
  }
  if (basicAnchorAfter.active !== 'Part 2') {
    throw new Error(`anchor active link is wrong: ${basicAnchorAfter.active}`)
  }
  await basicAnchor.screenshot({path: 'docs/build/anchor-basic.png'})

  const highlightAnchor = page.locator('antdwc-card.demo-panel').nth(4)
  const highlightActive = await highlightAnchor.locator('antdwc-anchor').evaluate(host =>
    host.shadowRoot?.querySelector('.ant-anchor-link-active')?.textContent ?? null)
  console.log('anchor highlight', JSON.stringify({active: highlightActive}))
  if (highlightActive !== 'Static demo') {
    throw new Error(`getCurrentAnchor did not fix the active link: ${highlightActive}`)
  }
  await highlightAnchor.screenshot({path: 'docs/build/anchor-highlight.png'})

  const changeAnchor = page.locator('antdwc-card.demo-panel').nth(6)
  await changeAnchor.locator('antdwc-anchor').getByText('Static demo', {exact: true}).click()
  await page.waitForTimeout(1200)
  const changeAnchorStatus = await changeAnchor.locator('.anchor-status').textContent()
  const changeAnchorHash = await page.evaluate(() => location.hash)
  console.log('anchor change', JSON.stringify({status: changeAnchorStatus, hash: changeAnchorHash}))
  if (changeAnchorStatus?.trim() !== 'change: #anchor-change-2') {
    throw new Error(`anchor change event did not reach the host: ${changeAnchorStatus}`)
  }
  if (changeAnchorHash !== '#/components/anchor') {
    throw new Error(`anchor change demo rewrote the hash route: ${changeAnchorHash}`)
  }
  await changeAnchor.screenshot({path: 'docs/build/anchor-change.png'})
  await page.locator('antdwc-card.demo-panel').nth(1).screenshot({path: 'docs/build/anchor-horizontal.png'})
  await page.locator('antdwc-card.demo-panel').nth(5).screenshot({path: 'docs/build/anchor-target.png'})
  await page.locator('antdwc-card.demo-panel').nth(8).screenshot({path: 'docs/build/anchor-style.png'})
  await page.locator('antdwc-card.demo-panel').nth(9).screenshot({path: 'docs/build/anchor-semantic.png'})

  await page.goto(`${base}#/components/progress`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const progresses = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('progress', JSON.stringify(progresses))
  await page.screenshot({path: 'docs/build/site-progress.png', fullPage: false})
  if (progresses.demos !== 17) throw new Error(`expected 17 progress demos, got ${progresses.demos}`)
  if (progresses.styles) throw new Error(`progress demos leave light-DOM inline styles: ${progresses.styles}`)
  if (progresses.errors.length) throw new Error(`progress demos do not parse:\n${progresses.errors.join('\n')}`)

  const progressRunErrors = []
  for (let index = 0; index < progresses.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(60)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) progressRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('progress run', JSON.stringify({errors: progressRunErrors}))
  if (progressRunErrors.length) throw new Error(`progress playground failed:\n${progressRunErrors.join('\n')}`)

  const dynamicProgress = page.locator('antdwc-card.demo-panel').nth(5)
  const dynamicProgressBars = dynamicProgress.locator('antdwc-progress')
  const dynamicBefore = await dynamicProgressBars.evaluateAll(nodes => nodes.map(node => node.percent))
  await dynamicProgress.locator('antdwc-button').nth(1).click({force: true})
  await page.waitForTimeout(200)
  const dynamicAfter = await dynamicProgressBars.evaluateAll(nodes => nodes.map(node => node.percent))
  console.log('progress dynamic', JSON.stringify({before: dynamicBefore, after: dynamicAfter}))
  if (dynamicBefore.some(value => value !== 0) || dynamicAfter.some(value => value !== 10)) {
    throw new Error(`progress dynamic did not update both bars: ${JSON.stringify({before: dynamicBefore, after: dynamicAfter})}`)
  }
  await dynamicProgress.screenshot({path: 'docs/build/progress-dynamic.png'})

  const dashboardProgress = page.locator('antdwc-card.demo-panel').nth(7)
  await dashboardProgress.locator('antdwc-segmented').first().getByText('100', {exact: true}).click({force: true})
  await page.waitForTimeout(200)
  await dashboardProgress.locator('antdwc-segmented').nth(1).getByText('top', {exact: true}).click({force: true})
  await page.waitForTimeout(200)
  const dashboardState = await dashboardProgress.locator('antdwc-progress').evaluate(host => ({
    degree: host.gapDegree,
    placement: host.gapPlacement,
  }))
  console.log('progress dashboard', JSON.stringify(dashboardState))
  if (dashboardState.degree !== 100 || dashboardState.placement !== 'top') {
    throw new Error(`progress dashboard controls did not write back: ${JSON.stringify(dashboardState)}`)
  }
  await dashboardProgress.screenshot({path: 'docs/build/progress-dashboard.png'})

  const circleStepsProgress = page.locator('antdwc-card.demo-panel').nth(12)
  const circleStepsBar = circleStepsProgress.locator('antdwc-progress').last()
  const circleStepsSliders = circleStepsProgress.locator('antdwc-slider')
  await circleStepsSliders.nth(0).click({position: {x: 20, y: 16}})
  await page.keyboard.press('End')
  await page.waitForTimeout(200)
  await circleStepsSliders.nth(1).click({position: {x: 20, y: 16}})
  await page.keyboard.press('End')
  await page.waitForTimeout(200)
  const circleStepsState = await circleStepsBar.evaluate(host => host.steps)
  console.log('progress circle steps', JSON.stringify(circleStepsState))
  if (circleStepsState?.count !== 10 || circleStepsState?.gap !== 40) {
    throw new Error(`progress circle steps did not follow sliders: ${JSON.stringify(circleStepsState)}`)
  }
  await circleStepsProgress.screenshot({path: 'docs/build/progress-circle-steps.png'})

  const semanticProgress = page.locator('antdwc-card.demo-panel').nth(16)
  const semanticProgressBar = semanticProgress.locator('antdwc-progress')
  await semanticProgress.locator('antdwc-switch').click({force: true})
  await page.waitForTimeout(200)
  const semanticProgressTrack = await semanticProgressBar.evaluate(host => host.styles?.track)
  console.log('progress semantic', JSON.stringify(semanticProgressTrack))
  if (!String(semanticProgressTrack?.backgroundImage ?? '').includes('linear-gradient')) {
    throw new Error(`progress semantic switch did not apply gradient styles: ${JSON.stringify(semanticProgressTrack)}`)
  }
  await semanticProgress.screenshot({path: 'docs/build/progress-semantic.png'})
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/progress-line.png'})
  await page.locator('antdwc-card.demo-panel').nth(8).screenshot({path: 'docs/build/progress-segment.png'})
  await page.locator('antdwc-card.demo-panel').nth(10).screenshot({path: 'docs/build/progress-gradient.png'})
  await page.locator('antdwc-card.demo-panel').nth(13).screenshot({path: 'docs/build/progress-size.png'})
  await page.locator('antdwc-card.demo-panel').nth(14).screenshot({path: 'docs/build/progress-info.png'})

  await page.goto(`${base}#/components/spin`, {waitUntil: 'networkidle'})
  await page.waitForFunction(() => location.hash.includes('/components/spin')
    && document.querySelectorAll('antdwc-card.demo-panel').length === 11)
  const spins = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    indicators: document.querySelectorAll('.spin-custom-indicator').length,
    fullscreen: document.querySelectorAll('antdwc-spin[fullscreen]').length,
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap((editor) => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('spin', JSON.stringify(spins))
  await page.screenshot({path: 'docs/build/site-spin.png', fullPage: false})
  if (spins.demos !== 11) throw new Error(`expected 11 spin demos, got ${spins.demos}`)
  if (spins.styles) throw new Error(`spin demos leave light-DOM inline styles: ${spins.styles}`)
  if (spins.errors.length) throw new Error(`spin demos do not parse:\n${spins.errors.join('\n')}`)
  if (spins.indicators !== 4) throw new Error(`expected 4 custom spin indicators, got ${spins.indicators}`)

  const spinRunErrors = []
  for (let index = 0; index < spins.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) spinRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('spin run', JSON.stringify({errors: spinRunErrors}))
  if (spinRunErrors.length) throw new Error(`spin playground failed:\n${spinRunErrors.join('\n')}`)

  const nestedSpinPanel = page.locator('antdwc-card.demo-panel').nth(2)
  const nestedSpinHost = nestedSpinPanel.locator('antdwc-spin').first()
  const nestedBefore = await nestedSpinHost.evaluate(host => host.spinning)
  await nestedSpinPanel.locator('antdwc-switch').click({force: true})
  await page.waitForTimeout(150)
  const nestedAfter = await nestedSpinHost.evaluate(host => host.spinning)
  console.log('spin nested', JSON.stringify({before: nestedBefore, after: nestedAfter}))
  if (nestedAfter !== true) throw new Error(`nested spin did not start: ${JSON.stringify({before: nestedBefore, after: nestedAfter})}`)
  await nestedSpinPanel.screenshot({path: 'docs/build/spin-nested.png'})

  const delaySpinPanel = page.locator('antdwc-card.demo-panel').nth(4)
  const delaySpinHost = delaySpinPanel.locator('antdwc-spin').first()
  await delaySpinPanel.locator('antdwc-switch').click({force: true})
  await page.waitForTimeout(650)
  const delayState = await delaySpinPanel.evaluate(host => ({
    spinning: host.querySelector('antdwc-spin')?.spinning,
    status: host.querySelector('.spin-caption')?.textContent,
  }))
  console.log('spin delay', JSON.stringify(delayState))
  if (delayState.spinning !== true) throw new Error(`delay spin did not start after 500ms: ${JSON.stringify(delayState)}`)
  if (delayState.status?.trim() !== 'Loading state: on (delay 500ms)') {
    throw new Error(`delay spin status is wrong: ${delayState.status}`)
  }
  await delaySpinPanel.screenshot({path: 'docs/build/spin-delay.png'})

  const listSpinPanel = page.locator('antdwc-card.demo-panel').nth(9)
  const listSpinHost = listSpinPanel.locator('antdwc-spin').first()
  const listBefore = await listSpinHost.evaluate(host => host.spinning)
  await listSpinPanel.locator('antdwc-switch').click({force: true})
  await page.waitForTimeout(150)
  const listAfter = await listSpinPanel.evaluate(host => ({
    spinning: host.querySelector('antdwc-spin')?.spinning,
    status: [...(host.querySelectorAll('.spin-caption') ?? [])].at(-1)?.textContent,
  }))
  console.log('spin list', JSON.stringify({before: listBefore, after: listAfter}))
  if (listBefore !== true || listAfter.spinning !== false) {
    throw new Error(`list spin toggle is wrong: ${JSON.stringify({before: listBefore, after: listAfter})}`)
  }
  if (listAfter.status?.trim() !== 'Outer loading state: off') {
    throw new Error(`list spin status is wrong: ${listAfter.status}`)
  }
  await listSpinPanel.screenshot({path: 'docs/build/spin-list.png'})

  const fullscreenSpinPanel = page.locator('antdwc-card.demo-panel').nth(8)
  const fullscreenStage = fullscreenSpinPanel.locator('.spin-fullscreen-stage')
  await fullscreenStage.locator('antdwc-button').click({force: true})
  await page.waitForTimeout(150)
  const fullscreenState = await fullscreenStage.evaluate(host => {
    const stage = host.getBoundingClientRect()
    const root = host.querySelector('antdwc-spin')?.shadowRoot?.querySelector('.ant-spin-fullscreen')
    const rect = root?.getBoundingClientRect()
    return {
      stage: {width: stage.width, height: stage.height},
      root: rect ? {width: rect.width, height: rect.height, top: rect.top - stage.top} : null,
      spinning: host.querySelector('antdwc-spin')?.spinning,
    }
  })
  console.log('spin fullscreen', JSON.stringify(fullscreenState))
  if (!fullscreenState.root) throw new Error('fullscreen spin did not render its overlay')
  if (fullscreenState.root.width > fullscreenState.stage.width + 4
    || fullscreenState.root.height > fullscreenState.stage.height + 4
    || fullscreenState.root.top < -4) {
    throw new Error(`fullscreen overlay escaped its stage: ${JSON.stringify(fullscreenState)}`)
  }
  await fullscreenSpinPanel.screenshot({path: 'docs/build/spin-fullscreen.png'})
  await page.waitForTimeout(2600)
  const fullscreenDone = await fullscreenStage.locator('antdwc-spin').evaluate(host => host.spinning)
  console.log('spin fullscreen done', fullscreenDone)
  if (fullscreenDone !== false) throw new Error('fullscreen spin did not hide after its percent animation')
  await fullscreenSpinPanel.screenshot({path: 'docs/build/spin-fullscreen.png'})

  const percentSpinPanel = page.locator('antdwc-card.demo-panel').nth(6)
  const percentSpinValue = percentSpinPanel.locator('antdwc-spin').first()
  await percentSpinPanel.locator('antdwc-switch').click({force: true})
  await page.waitForTimeout(150)
  const percentAuto = await percentSpinValue.evaluate(host => host.percent)
  console.log('spin percent auto', percentAuto)
  if (percentAuto !== 'auto') throw new Error(`percent spin did not switch to auto: ${percentAuto}`)
  await percentSpinPanel.screenshot({path: 'docs/build/spin-percent.png'})

  const semanticSpinPanel = page.locator('antdwc-card.demo-panel').nth(10)
  const semanticSpinState = await semanticSpinPanel.evaluate(host => {
    const spins = [...host.querySelectorAll('antdwc-spin')]
    const roots = spins.filter(element => element.shadowRoot?.querySelector('.demo-spin-root')).length
    const indicators = spins.filter(element => element.shadowRoot?.querySelector('.demo-spin-indicator')).length
    const descriptions = spins.filter(element => element.shadowRoot?.querySelector('.demo-spin-description')).length
    const containers = spins.filter(element => element.shadowRoot?.querySelector('.demo-spin-container')).length
    const overlay = host.querySelector('antdwc-spin[fullscreen]')
    const stage = overlay?.parentElement
    const stageRect = stage?.getBoundingClientRect()
    const overlayRect = overlay?.getBoundingClientRect()
    return {
      roots,
      indicators,
      descriptions,
      containers,
      innerWidth: overlay?.shadowRoot?.querySelector('.ant-spin-fullscreen')?.getBoundingClientRect().width,
      stageWidth: stageRect?.width,
      bounded: Boolean(stageRect && overlayRect
        && overlayRect.width <= stageRect.width + 4
        && overlayRect.height <= stageRect.height + 4),
    }
  })
  console.log('spin semantic', JSON.stringify(semanticSpinState))
  if (semanticSpinState.roots !== 3 || semanticSpinState.indicators !== 3
    || semanticSpinState.descriptions < 2 || semanticSpinState.containers !== 1) {
    throw new Error(`spin semantic classes are missing: ${JSON.stringify(semanticSpinState)}`)
  }
  if (!semanticSpinState.bounded
    || (semanticSpinState.innerWidth ?? 0) > (semanticSpinState.stageWidth ?? 0) + 4) {
    throw new Error(`semantic fullscreen spin escaped its cell: ${JSON.stringify(semanticSpinState)}`)
  }
  await semanticSpinPanel.screenshot({path: 'docs/build/spin-semantic.png'})
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/spin-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(5).screenshot({path: 'docs/build/spin-custom.png'})
  await page.locator('antdwc-card.demo-panel').nth(3).screenshot({path: 'docs/build/spin-tip.png'})
  const styleSpinPanel = page.locator('antdwc-card.demo-panel').nth(7)
  const styleSpinColors = await styleSpinPanel.locator('antdwc-spin').evaluateAll(hosts => hosts.map(host => {
    const indicator = host.shadowRoot?.querySelector('.ant-spin-dot-holder')
    return indicator ? getComputedStyle(indicator).color : null
  }))
  console.log('spin styles', JSON.stringify(styleSpinColors))
  if (styleSpinColors[0] !== 'rgb(0, 212, 255)' || styleSpinColors[1] !== 'rgb(114, 46, 209)') {
    throw new Error(`spin object/function styles did not apply: ${JSON.stringify(styleSpinColors)}`)
  }
  await styleSpinPanel.screenshot({path: 'docs/build/spin-style.png'})

  await page.goto(`${base}#/components/watermark`, {waitUntil: 'networkidle'})
  await page.waitForFunction(() => location.hash.includes('/components/watermark')
    && document.querySelectorAll('antdwc-card.demo-panel').length === 5)
  await page.waitForTimeout(500)
  const watermarks = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    overlays: [...document.querySelectorAll('antdwc-watermark')].map((host) => {
      const overlay = [...(host.shadowRoot?.querySelectorAll('div') ?? [])]
        .find(element => element.getAttribute('style')?.includes('background-image'))
      return Boolean(overlay?.getAttribute('style')?.includes('background-image'))
    }),
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap((editor) => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('watermark', JSON.stringify(watermarks))
  await page.screenshot({path: 'docs/build/site-watermark.png', fullPage: false})
  if (watermarks.demos !== 5) throw new Error(`expected 5 watermark demos, got ${watermarks.demos}`)
  if (watermarks.styles) throw new Error(`watermark demos leave light-DOM inline styles: ${watermarks.styles}`)
  if (watermarks.errors.length) throw new Error(`watermark demos do not parse:\n${watermarks.errors.join('\n')}`)
  if (watermarks.overlays.length !== 6 || watermarks.overlays.some(value => !value)) {
    throw new Error(`watermark overlays did not render: ${JSON.stringify(watermarks.overlays)}`)
  }

  const watermarkRunErrors = []
  for (let index = 0; index < watermarks.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) watermarkRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('watermark run', JSON.stringify({errors: watermarkRunErrors}))
  if (watermarkRunErrors.length) throw new Error(`watermark playground failed:\n${watermarkRunErrors.join('\n')}`)

  const customWatermarkPanel = page.locator('antdwc-card.demo-panel').nth(3)
  const customWatermarkHost = customWatermarkPanel.locator('antdwc-watermark').first()
  const customWatermarkInput = customWatermarkPanel.locator('antdwc-input').first()
  await customWatermarkInput.locator('input').fill('WC Watermark')
  await customWatermarkInput.locator('input').dispatchEvent('input')
  await page.waitForTimeout(200)
  const customContent = await customWatermarkHost.evaluate(host => host.content)
  console.log('watermark content', customContent)
  if (customContent !== 'WC Watermark') throw new Error(`watermark content did not update: ${customContent}`)
  const customWatermarkSliders = customWatermarkPanel.locator('antdwc-slider')
  await customWatermarkSliders.first().click({force: true})
  await page.keyboard.press('End')
  await page.waitForTimeout(200)
  const customFont = await customWatermarkHost.evaluate(host => host.font)
  console.log('watermark font', JSON.stringify(customFont))
  if (customFont?.fontSize !== 100) throw new Error(`watermark fontSize slider did not apply: ${JSON.stringify(customFont)}`)
  await customWatermarkPanel.screenshot({path: 'docs/build/watermark-custom.png'})

  const portalWatermarkPanel = page.locator('antdwc-card.demo-panel').nth(4)
  await portalWatermarkPanel.scrollIntoViewIfNeeded()
  const portalModal = portalWatermarkPanel.locator('antdwc-modal').first()
  await portalWatermarkPanel.locator('antdwc-button').first().click({force: true})
  await page.waitForTimeout(400)
  const portalModalState = await portalModal.evaluate(host => ({
    open: host.open,
    modal: Boolean(host.shadowRoot?.querySelector('.ant-modal')),
    watermarks: host.querySelectorAll('antdwc-watermark').length,
  }))
  console.log('watermark modal', JSON.stringify(portalModalState))
  if (!portalModalState.open || !portalModalState.modal || portalModalState.watermarks !== 1) {
    throw new Error(`watermark modal did not render: ${JSON.stringify(portalModalState)}`)
  }
  await page.screenshot({path: 'docs/build/watermark-modal.png'})
  await portalModal.evaluate(host => { host.open = false })
  await page.waitForTimeout(800)

  const portalDrawer = portalWatermarkPanel.locator('antdwc-drawer').first()
  await portalWatermarkPanel.locator('antdwc-button').nth(1).click({force: true})
  await page.waitForTimeout(400)
  const portalDrawerState = await portalDrawer.evaluate(host => ({
    open: host.open,
    drawer: Boolean(host.shadowRoot?.querySelector('.ant-drawer')),
    watermarks: host.querySelectorAll('antdwc-watermark').length,
  }))
  console.log('watermark drawer', JSON.stringify(portalDrawerState))
  if (!portalDrawerState.open || !portalDrawerState.drawer || portalDrawerState.watermarks !== 1) {
    throw new Error(`watermark drawer did not render: ${JSON.stringify(portalDrawerState)}`)
  }
  await page.screenshot({path: 'docs/build/watermark-drawer.png'})
  await portalDrawer.evaluate(host => { host.open = false })
  await page.waitForTimeout(800)

  const plainDrawer = portalWatermarkPanel.locator('antdwc-drawer').nth(1)
  await portalWatermarkPanel.locator('antdwc-button').nth(2).click({force: true})
  await page.waitForTimeout(400)
  const plainDrawerState = await plainDrawer.evaluate(host => ({
    open: host.open,
    watermarks: host.querySelectorAll('antdwc-watermark').length,
  }))
  console.log('watermark plain drawer', JSON.stringify(plainDrawerState))
  if (!plainDrawerState.open || plainDrawerState.watermarks !== 0) {
    throw new Error(`plain watermark drawer is wrong: ${JSON.stringify(plainDrawerState)}`)
  }
  await page.screenshot({path: 'docs/build/watermark-no-drawer.png'})
  await plainDrawer.evaluate(host => { host.open = false })
  await page.waitForTimeout(300)

  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/watermark-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(1).screenshot({path: 'docs/build/watermark-multi.png'})
  await page.locator('antdwc-card.demo-panel').nth(2).screenshot({path: 'docs/build/watermark-image.png'})

  await page.goto(`${base}#/components/carousel`, {waitUntil: 'networkidle'})
  await page.waitForFunction(() => location.hash.includes('/components/carousel')
    && document.querySelectorAll('antdwc-card.demo-panel').length === 6)
  const carousels = await page.evaluate(() => ({
    demos: document.querySelectorAll('antdwc-card.demo-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
    instances: document.querySelectorAll('antdwc-carousel').length,
    arrows: [...document.querySelectorAll('antdwc-carousel')]
      .filter(host => host.shadowRoot?.querySelectorAll('.slick-arrow').length).length,
    dots: [...document.querySelectorAll('antdwc-carousel')]
      .map(host => host.shadowRoot?.querySelectorAll('.slick-dots li').length),
    errors: [...document.querySelectorAll('.demo-code-editor')].flatMap((editor) => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('carousel', JSON.stringify(carousels))
  await page.screenshot({path: 'docs/build/site-carousel.png', fullPage: false})
  if (carousels.demos !== 6) throw new Error(`expected 6 carousel demos, got ${carousels.demos}`)
  if (carousels.styles) throw new Error(`carousel demos leave light-DOM inline styles: ${carousels.styles}`)
  if (carousels.errors.length) throw new Error(`carousel demos do not parse:\n${carousels.errors.join('\n')}`)
  if (carousels.instances !== 7 || carousels.arrows !== 2) {
    throw new Error(`carousel instances/arrows are wrong: ${JSON.stringify(carousels)}`)
  }
  if (carousels.dots.some(count => count !== 4)) {
    throw new Error(`carousel dots are wrong: ${JSON.stringify(carousels.dots)}`)
  }

  const carouselRunErrors = []
  for (let index = 0; index < carousels.demos; index += 1) {
    const panel = page.locator('antdwc-card.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) carouselRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('carousel run', JSON.stringify({errors: carouselRunErrors}))
  if (carouselRunErrors.length) throw new Error(`carousel playground failed:\n${carouselRunErrors.join('\n')}`)

  const placementCarouselPanel = page.locator('antdwc-card.demo-panel').nth(1)
  const placementCarouselHost = placementCarouselPanel.locator('antdwc-carousel')
  await placementCarouselPanel.locator('antdwc-radio-group').getByText('End', {exact: true}).click({force: true})
  await page.waitForTimeout(200)
  const placementValue = await placementCarouselHost.evaluate(host => host.dotPlacement)
  console.log('carousel placement', placementValue)
  if (placementValue !== 'end') throw new Error(`carousel dotPlacement did not update: ${placementValue}`)
  await placementCarouselPanel.screenshot({path: 'docs/build/carousel-placement.png'})

  const autoplayCarouselPanel = page.locator('antdwc-card.demo-panel').nth(2)
  const autoplayCarouselHost = autoplayCarouselPanel.locator('antdwc-carousel')
  const autoplayBefore = await autoplayCarouselHost.evaluate(host =>
    host.shadowRoot?.querySelector('.slick-slide.slick-active')?.getAttribute('data-index'))
  await page.waitForTimeout(3300)
  const autoplayAfter = await autoplayCarouselHost.evaluate(host =>
    host.shadowRoot?.querySelector('.slick-slide.slick-active')?.getAttribute('data-index'))
  console.log('carousel autoplay', JSON.stringify({before: autoplayBefore, after: autoplayAfter}))
  if (autoplayAfter === autoplayBefore) {
    throw new Error(`carousel autoplay did not advance: ${JSON.stringify({before: autoplayBefore, after: autoplayAfter})}`)
  }
  await autoplayCarouselPanel.screenshot({path: 'docs/build/carousel-autoplay.png'})

  const fadeCarouselPanel = page.locator('antdwc-card.demo-panel').nth(3)
  const fadeEffect = await fadeCarouselPanel.locator('antdwc-carousel').evaluate(host => host.effect)
  console.log('carousel fade', fadeEffect)
  if (fadeEffect !== 'fade') throw new Error(`carousel fade effect is wrong: ${fadeEffect}`)
  await fadeCarouselPanel.screenshot({path: 'docs/build/carousel-fade.png'})

  const arrowsCarouselPanel = page.locator('antdwc-card.demo-panel').nth(4)
  const firstArrowCarousel = arrowsCarouselPanel.locator('antdwc-carousel').first()
  const arrowBefore = await firstArrowCarousel.evaluate(host =>
    host.shadowRoot?.querySelector('.slick-slide.slick-active')?.getAttribute('data-index'))
  await firstArrowCarousel.evaluate(host => {
    const arrow = host.shadowRoot?.querySelector('.slick-next')
    arrow?.dispatchEvent(new MouseEvent('click', {bubbles: true}))
  })
  await page.waitForTimeout(300)
  const arrowAfter = await firstArrowCarousel.evaluate(host =>
    host.shadowRoot?.querySelector('.slick-slide.slick-active')?.getAttribute('data-index'))
  console.log('carousel arrows', JSON.stringify({before: arrowBefore, after: arrowAfter}))
  if (arrowAfter === arrowBefore) throw new Error(`carousel next arrow did not advance: ${JSON.stringify({before: arrowBefore, after: arrowAfter})}`)
  await arrowsCarouselPanel.screenshot({path: 'docs/build/carousel-arrows.png'})

  const dotDurationCarouselPanel = page.locator('antdwc-card.demo-panel').nth(5)
  const dotDurationState = await dotDurationCarouselPanel.locator('antdwc-carousel').evaluate(host => ({
    autoplay: host.autoplay,
    speed: host.autoplaySpeed,
  }))
  console.log('carousel dot duration', JSON.stringify(dotDurationState))
  if (!dotDurationState.autoplay?.dotDuration || dotDurationState.speed !== 5000) {
    throw new Error(`carousel dotDuration autoplay is wrong: ${JSON.stringify(dotDurationState)}`)
  }
  await dotDurationCarouselPanel.screenshot({path: 'docs/build/carousel-dot-duration.png'})
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/carousel-basic.png'})

  await page.goto(`${base}#/components/statistic`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const statistic = await page.evaluate(() => {
    const panels = [...document.querySelectorAll('antdwc-card.demo-panel')]
    const stats = panels.map(panel => panel.querySelectorAll('antdwc-statistic').length)
    const timers = panels.map(panel => panel.querySelectorAll('antdwc-statistic-timer').length)
    const basicHosts = [...panels[0].querySelectorAll('antdwc-statistic')]
    const basic = basicHosts.map(host => ({
      title: host.shadowRoot?.querySelector('.ant-statistic-title')?.textContent,
      value: host.shadowRoot?.querySelector('.ant-statistic-content')?.textContent.trim(),
      loading: Boolean(host.shadowRoot?.querySelector('.ant-skeleton')),
    }))
    const unit = panels[1].querySelector('antdwc-statistic').shadowRoot
    const prefix = unit?.querySelector('.ant-statistic-content-prefix slot')?.assignedNodes()[0]?.textContent
    const suffix = panels[1].querySelectorAll('antdwc-statistic')[1].shadowRoot
      ?.querySelector('.ant-statistic-content-suffix')?.textContent
    const cardColors = [...panels[2].querySelectorAll('antdwc-statistic')].map(host =>
      getComputedStyle(host.shadowRoot.querySelector('.ant-statistic-content')).color)
    const timerTypes = [...panels[3].querySelectorAll('antdwc-statistic-timer')].map(host => host.type)
    const timerFormats = [...panels[3].querySelectorAll('antdwc-statistic-timer')].map(host => ({
      type: host.type,
      format: host.format ?? '',
      title: host.title ?? '',
    }))
    const styleHosts = [...panels[4].querySelectorAll('antdwc-statistic')].map(host => host.shadowRoot)
    const styleBorders = styleHosts.map(root => getComputedStyle(root.querySelector('.ant-statistic')).borderTopStyle)
    const styleTitle = getComputedStyle(styleHosts[1].querySelector('.ant-statistic-title')).color
    const semanticRoot = panels[5].querySelector('antdwc-statistic').shadowRoot
    return {
      demos: panels.length,
      styles: document.querySelectorAll('#root [style]').length,
      stats,
      timers,
      basic,
      prefix,
      suffix,
      cardColors,
      timerTypes,
      timerFormats,
      styleBorders,
      styleTitle,
      semanticColor: getComputedStyle(semanticRoot.querySelector('.ant-statistic-content')).color,
      semanticClasses: semanticRoot.querySelector('.ant-statistic').className,
    }
  })
  console.log('statistic', JSON.stringify({
    demos: statistic.demos,
    styles: statistic.styles,
    stats: statistic.stats,
    timers: statistic.timers,
    prefix: statistic.prefix,
    suffix: statistic.suffix,
    cardColors: statistic.cardColors,
    timerTypes: statistic.timerTypes,
    styleBorders: statistic.styleBorders,
    semanticColor: statistic.semanticColor,
  }))
  if (statistic.demos !== 6) throw new Error(`expected 6 statistic demos, got ${statistic.demos}`)
  if (statistic.styles !== 0) throw new Error(`statistic demos use host styles: ${statistic.styles}`)
  if (JSON.stringify(statistic.stats) !== JSON.stringify([3, 2, 2, 0, 2, 1])) {
    throw new Error(`unexpected statistic counts: ${JSON.stringify(statistic.stats)}`)
  }
  if (JSON.stringify(statistic.timers) !== JSON.stringify([0, 0, 0, 6, 0, 0])) {
    throw new Error(`unexpected statistic timers: ${JSON.stringify(statistic.timers)}`)
  }
  if (statistic.basic[1].value !== '112,893.00') throw new Error(`statistic precision is wrong: ${statistic.basic[1].value}`)
  if (!statistic.basic[2].loading) throw new Error('statistic loading demo does not render a skeleton')
  if (statistic.prefix !== '👍' || statistic.suffix !== '/ 100') {
    throw new Error(`statistic prefix/suffix is wrong: ${JSON.stringify({prefix: statistic.prefix, suffix: statistic.suffix})}`)
  }
  if (JSON.stringify(statistic.cardColors) !== JSON.stringify(['rgb(63, 134, 0)', 'rgb(207, 19, 34)'])) {
    throw new Error(`statistic card colors are wrong: ${JSON.stringify(statistic.cardColors)}`)
  }
  if (JSON.stringify(statistic.timerTypes) !== JSON.stringify(['countdown', 'countdown', 'countdown', 'countup', 'countdown', 'countup'])) {
    throw new Error(`statistic timer types are wrong: ${JSON.stringify(statistic.timerTypes)}`)
  }
  if (!statistic.timerFormats[1].format.includes('SSS') || !statistic.timerFormats[4].format.includes('天')) {
    throw new Error(`statistic timer formats are wrong: ${JSON.stringify(statistic.timerFormats)}`)
  }
  if (JSON.stringify(statistic.styleBorders) !== JSON.stringify(['dashed', 'dashed']) || statistic.styleTitle !== 'rgb(255, 77, 79)') {
    throw new Error(`statistic style function is wrong: ${JSON.stringify({borders: statistic.styleBorders, title: statistic.styleTitle})}`)
  }
  if (statistic.semanticColor !== 'rgb(63, 134, 0)' || !statistic.semanticClasses.includes('demo-statistic-root')) {
    throw new Error(`statistic semantic styles/classes are wrong: ${JSON.stringify({color: statistic.semanticColor, classes: statistic.semanticClasses})}`)
  }
  await page.waitForTimeout(1300)
  const timerLive = await page.evaluate(() => {
    const panel = document.querySelectorAll('antdwc-card.demo-panel')[3]
    return {
      status: panel.querySelector('.statistic-timer-status').textContent,
      first: panel.querySelector('antdwc-statistic-timer').shadowRoot.querySelector('.ant-statistic-content-value').textContent,
    }
  })
  console.log('statistic timer live', JSON.stringify(timerLive))
  if (!timerLive.status.startsWith('change:') || !/\d{2}:\d{2}:\d{2}/.test(timerLive.first)) {
    throw new Error(`statistic timer is not live: ${JSON.stringify(timerLive)}`)
  }
  const statisticCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (statisticCodeErrors.length) throw new Error(`statistic demos do not parse:\n${statisticCodeErrors.join('\n')}`)
  const statisticRunErrors = []
  for (let index = 0; index < statistic.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) statisticRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('statistic run', JSON.stringify({errors: statisticRunErrors}))
  if (statisticRunErrors.length) throw new Error(`statistic playground failed:\n${statisticRunErrors.join('\n')}`)
  await page.screenshot({path: 'docs/build/site-statistic.png', fullPage: true})

  await page.goto(`${base}#/components/masonry`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const masonry = await page.evaluate(() => {
    const panels = [...document.querySelectorAll('antdwc-card.demo-panel')]
    const hosts = panels.map(panel => panel.querySelector('antdwc-masonry'))
    const items = host => [...(host?.shadowRoot?.querySelectorAll('.ant-masonry-item') ?? [])]
    const root = host => host?.shadowRoot?.querySelector('.ant-masonry')
    return {
      demos: panels.length,
      styles: document.querySelectorAll('#root [style]').length,
      counts: hosts.map(host => items(host).length),
      texts: items(hosts[0]).slice(0, 5).map(node => node.textContent),
      basicLefts: [...new Set(items(hosts[0]).map(node => getComputedStyle(node).insetInlineStart))],
      basicHeight: getComputedStyle(root(hosts[0])).height,
      responsiveLefts: [...new Set(items(hosts[1]).map(node => getComputedStyle(node).insetInlineStart))],
      imageBackgrounds: items(hosts[2]).slice(0, 3).map(node => getComputedStyle(node).backgroundImage.slice(0, 30)),
      dynamicStatus: panels[3].querySelector('.masonry-status')?.textContent,
      styleRoots: [...panels[4].querySelectorAll('antdwc-masonry')].map(host => {
        const element = root(host)
        return {
          height: getComputedStyle(element).height,
          padding: getComputedStyle(element).padding,
          radius: getComputedStyle(element).borderRadius,
          border: `${getComputedStyle(element).borderTopWidth} ${getComputedStyle(element).borderTopColor}`,
          items: items(host).length,
        }
      }),
      semanticClasses: root(hosts[6])?.className,
    }
  })
  console.log('masonry', JSON.stringify({
    demos: masonry.demos,
    styles: masonry.styles,
    counts: masonry.counts,
    basicLefts: masonry.basicLefts.length,
    basicHeight: masonry.basicHeight,
    responsiveLefts: masonry.responsiveLefts.length,
    dynamicStatus: masonry.dynamicStatus,
    styleRoots: masonry.styleRoots,
  }))
  if (masonry.demos !== 7) throw new Error(`expected 7 masonry demos, got ${masonry.demos}`)
  if (masonry.styles !== 0) throw new Error(`masonry demos use host styles: ${masonry.styles}`)
  if (JSON.stringify(masonry.counts) !== JSON.stringify([15, 15, 16, 12, 8, 15, 7])) {
    throw new Error(`unexpected masonry counts: ${JSON.stringify(masonry.counts)}`)
  }
  if (masonry.texts[4] !== "I'm Special\nLet's have a meal") throw new Error(`masonry item children are wrong: ${JSON.stringify(masonry.texts)}`)
  if (masonry.basicLefts.length !== 4 || masonry.responsiveLefts.length !== 4) {
    throw new Error(`masonry did not lay out four columns: ${JSON.stringify({basic: masonry.basicLefts, responsive: masonry.responsiveLefts})}`)
  }
  if (parseFloat(masonry.basicHeight) < 400) throw new Error(`masonry root height is wrong: ${masonry.basicHeight}`)
  if (masonry.imageBackgrounds.some(value => !value.includes('data:image/svg+xml'))) {
    throw new Error(`masonry image backgrounds are wrong: ${JSON.stringify(masonry.imageBackgrounds)}`)
  }
  if (!masonry.dynamicStatus?.startsWith('layoutChange: 0, 1, 2, 3')) {
    throw new Error(`masonry layoutChange is wrong: ${masonry.dynamicStatus}`)
  }
  if (JSON.stringify(masonry.styleRoots.map(item => [item.height, item.padding, item.items])) !== JSON.stringify([['260px', '20px', 8], ['280px', '20px', 6]])) {
    throw new Error(`masonry root styles are wrong: ${JSON.stringify(masonry.styleRoots)}`)
  }
  if (!masonry.styleRoots[1].border.startsWith('2px')) throw new Error(`masonry function styles are wrong: ${JSON.stringify(masonry.styleRoots[1])}`)
  if (!masonry.semanticClasses.includes('demo-masonry-root')) {
    throw new Error(`masonry semantic classes are wrong: ${masonry.semanticClasses}`)
  }

  const dynamicPanel = page.locator('antdwc-card.demo-panel').nth(3)
  await dynamicPanel.locator('antdwc-button').first().click()
  await page.waitForTimeout(300)
  const expanded = await dynamicPanel.locator('antdwc-masonry').evaluate(host => ({
    items: host.items.length,
    nodes: host.shadowRoot.querySelectorAll('.ant-masonry-item').length,
  }))
  await dynamicPanel.locator('antdwc-button').nth(1).click()
  await page.waitForTimeout(300)
  const shrunk = await dynamicPanel.locator('antdwc-masonry').evaluate(host => ({
    items: host.items.length,
    nodes: host.shadowRoot.querySelectorAll('.ant-masonry-item').length,
  }))
  console.log('masonry dynamic', JSON.stringify({expanded, shrunk}))
  if (expanded.items !== 13 || expanded.nodes !== 13 || shrunk.items !== 12 || shrunk.nodes !== 12) {
    throw new Error(`masonry add/remove failed: ${JSON.stringify({expanded, shrunk})}`)
  }
  await dynamicPanel.screenshot({path: 'docs/build/masonry-dynamic.png'})

  const freshPanel = page.locator('antdwc-card.demo-panel').nth(5)
  const freshBefore = await freshPanel.evaluate(panel => {
    const host = panel.querySelector('antdwc-masonry')
    return {
      height: getComputedStyle(host.shadowRoot.querySelectorAll('.ant-masonry-item')[0]).height,
      status: panel.querySelector('.masonry-status').textContent,
    }
  })
  await freshPanel.evaluate(panel => {
    const host = panel.querySelector('antdwc-masonry')
    host.shadowRoot.querySelectorAll('.ant-masonry-item')[0]
      .dispatchEvent(new MouseEvent('click', {bubbles: true, composed: true}))
  })
  await page.waitForTimeout(600)
  const freshAfter = await freshPanel.evaluate(panel => {
    const host = panel.querySelector('antdwc-masonry')
    return {
      height: getComputedStyle(host.shadowRoot.querySelectorAll('.ant-masonry-item')[0]).height,
      status: panel.querySelector('.masonry-status').textContent,
      items: host.items.length,
    }
  })
  console.log('masonry fresh', JSON.stringify({before: freshBefore, after: freshAfter}))
  if (freshAfter.height === freshBefore.height || !freshAfter.status.includes('item 1 height') || freshAfter.items !== 15) {
    throw new Error(`masonry fresh demo did not resize: ${JSON.stringify({before: freshBefore, after: freshAfter})}`)
  }
  await freshPanel.screenshot({path: 'docs/build/masonry-fresh.png'})

  const masonryCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (masonryCodeErrors.length) throw new Error(`masonry demos do not parse:\n${masonryCodeErrors.join('\n')}`)
  const masonryRunErrors = []
  for (let index = 0; index < masonry.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) masonryRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('masonry run', JSON.stringify({errors: masonryRunErrors}))
  if (masonryRunErrors.length) throw new Error(`masonry playground failed:\n${masonryRunErrors.join('\n')}`)
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/masonry-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(4).screenshot({path: 'docs/build/masonry-style-class.png'})

  await page.goto(`${base}#/components/skeleton`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const skeleton = await page.evaluate(() => {
    const panels = [...document.querySelectorAll('antdwc-card.demo-panel')]
    const tags = [
      'antdwc-skeleton',
      'antdwc-skeleton-avatar',
      'antdwc-skeleton-button',
      'antdwc-skeleton-input',
      'antdwc-skeleton-image',
      'antdwc-skeleton-node',
    ]
    const counts = panels.map(panel => tags.reduce((sum, tag) => sum + panel.querySelectorAll(tag).length, 0))
    const types = panels.map(panel =>
      tags.filter(tag => panel.querySelectorAll(tag).length).map(tag => tag.replace('antdwc-skeleton', 'skeleton')))
    const activeHost = panels[2].querySelector('antdwc-skeleton')
    const elementHosts = [...panels[3].querySelectorAll(tags.slice(1).join(','))]
    const styleHosts = [...panels[5].querySelectorAll('antdwc-skeleton')]
    return {
      demos: panels.length,
      styles: document.querySelectorAll('#root [style]').length,
      counts,
      types,
      active: activeHost.shadowRoot.querySelector('.ant-skeleton-active') !== null,
      childrenText: panels[4].querySelector('antdwc-skeleton').textContent,
      elementClasses: elementHosts.map(host => host.className),
      elementActive: elementHosts.map(host => Boolean(host.active)),
      styleRoots: styleHosts.map(host => ({
        style: host.shadowRoot.querySelector('.ant-skeleton')?.getAttribute('style'),
        classes: host.shadowRoot.querySelector('.ant-skeleton')?.className,
      })),
      semanticClasses: panels[6].querySelector('antdwc-skeleton').shadowRoot.querySelector('.ant-skeleton')?.className,
    }
  })
  console.log('skeleton', JSON.stringify({
    demos: skeleton.demos,
    styles: skeleton.styles,
    counts: skeleton.counts,
    types: skeleton.types,
    active: skeleton.active,
    elementClasses: skeleton.elementClasses,
    styleRoots: skeleton.styleRoots,
    semanticClasses: skeleton.semanticClasses,
  }))
  if (skeleton.demos !== 8) throw new Error(`expected 8 skeleton demos, got ${skeleton.demos}`)
  if (skeleton.styles !== 0) throw new Error(`skeleton demos use host styles: ${skeleton.styles}`)
  if (JSON.stringify(skeleton.counts) !== JSON.stringify([1, 1, 1, 8, 1, 2, 1, 1])) {
    throw new Error(`unexpected skeleton counts: ${JSON.stringify(skeleton.counts)}`)
  }
  if (JSON.stringify(skeleton.types[3]) !== JSON.stringify(['skeleton-avatar', 'skeleton-button', 'skeleton-input', 'skeleton-image', 'skeleton-node'])) {
    throw new Error(`skeleton element tags are wrong: ${JSON.stringify(skeleton.types[3])}`)
  }
  if (!skeleton.active) throw new Error('skeleton active demo is not animated')
  if (!skeleton.childrenText.includes('Antdv Next, a design language')) {
    throw new Error('skeleton children demo does not render default slot content')
  }
  if (skeleton.elementActive.some(Boolean)) throw new Error('skeleton element demo should start inactive')
  if (!skeleton.styleRoots[0].classes.includes('skeleton-root') || !skeleton.styleRoots[0].style.includes('padding: 12px')) {
    throw new Error(`skeleton style-class classes are wrong: ${JSON.stringify(skeleton.styleRoots[0])}`)
  }
  if (!skeleton.styleRoots[1].style.includes('border-radius: 10px') || !skeleton.semanticClasses.includes('demo-skeleton-root')) {
    throw new Error(`skeleton function styles are wrong: ${JSON.stringify({roots: skeleton.styleRoots, semantic: skeleton.semanticClasses})}`)
  }

  const elementPanel = page.locator('antdwc-card.demo-panel').nth(3)
  await elementPanel.evaluate(panel => {
    panel.querySelectorAll('antdwc-switch')[0].shadowRoot.querySelector('button').click()
  })
  await page.waitForTimeout(200)
  const skeletonActive = await elementPanel.evaluate(panel => {
    const hosts = [...panel.querySelectorAll('antdwc-skeleton-button,antdwc-skeleton-avatar,antdwc-skeleton-input,antdwc-skeleton-image,antdwc-skeleton-node')]
    return {
      active: hosts.map(host => Boolean(host.active)),
      classes: hosts.map(host => host.shadowRoot.querySelector('.ant-skeleton-element')?.className),
    }
  })
  console.log('skeleton element active', JSON.stringify(skeletonActive))
  if (skeletonActive.active.some(value => !value) || skeletonActive.classes.some(value => !value.includes('ant-skeleton-active'))) {
    throw new Error(`skeleton element active switch failed: ${JSON.stringify(skeletonActive)}`)
  }
  await elementPanel.evaluate(panel => {
    const group = panel.querySelectorAll('antdwc-radio-group')[0]
    group.shadowRoot.querySelector('input[value="large"]').click()
    const shape = panel.querySelectorAll('antdwc-radio-group')[1]
    shape.shadowRoot.querySelector('input[value="circle"]').click()
    const avatar = panel.querySelectorAll('antdwc-radio-group')[2]
    avatar.shadowRoot.querySelector('input[value="square"]').click()
  })
  await page.waitForTimeout(200)
  const skeletonControls = await elementPanel.evaluate(panel => ({
    sizes: [...panel.querySelectorAll('antdwc-skeleton-button,antdwc-skeleton-avatar,antdwc-skeleton-input')].map(host => host.size),
    button: panel.querySelector('.skeleton-button').shape,
    avatar: panel.querySelector('.skeleton-avatar').shape,
    block: panel.querySelector('.skeleton-button-block').block,
  }))
  console.log('skeleton element controls', JSON.stringify(skeletonControls))
  if (skeletonControls.sizes.some(size => size !== 'large') || skeletonControls.button !== 'circle' || skeletonControls.avatar !== 'square') {
    throw new Error(`skeleton element controls failed: ${JSON.stringify(skeletonControls)}`)
  }
  await elementPanel.screenshot({path: 'docs/build/skeleton-element.png'})

  const childrenPanel = page.locator('antdwc-card.demo-panel').nth(4)
  await childrenPanel.getByText('Show Skeleton', {exact: true}).click()
  await page.waitForTimeout(200)
  const childrenLoading = await childrenPanel.evaluate(panel => ({
    loading: panel.querySelector('antdwc-skeleton').loading,
    disabled: panel.querySelector('antdwc-button').disabled,
    skeleton: panel.querySelector('antdwc-skeleton').shadowRoot.querySelector('.ant-skeleton')?.className,
  }))
  console.log('skeleton children loading', JSON.stringify(childrenLoading))
  if (!childrenLoading.loading || !childrenLoading.disabled || !childrenLoading.skeleton.includes('ant-skeleton')) {
    throw new Error(`skeleton children demo did not switch to skeleton: ${JSON.stringify(childrenLoading)}`)
  }
  await page.waitForTimeout(3000)
  const childrenDone = await childrenPanel.evaluate(panel => ({
    loading: panel.querySelector('antdwc-skeleton').loading,
    disabled: panel.querySelector('antdwc-button').disabled,
    text: panel.querySelector('antdwc-skeleton').textContent,
  }))
  console.log('skeleton children done', JSON.stringify({loading: childrenDone.loading, disabled: childrenDone.disabled}))
  if (childrenDone.loading || childrenDone.disabled || !childrenDone.text.includes('Antdv Next, a design language')) {
    throw new Error(`skeleton children demo did not restore: ${JSON.stringify(childrenDone)}`)
  }
  await childrenPanel.screenshot({path: 'docs/build/skeleton-children.png'})

  const semanticElementPanel = page.locator('antdwc-card.demo-panel').nth(7)
  await semanticElementPanel.evaluate(panel => {
    const segmented = panel.querySelector('antdwc-segmented')
    segmented.shadowRoot.querySelectorAll('.ant-segmented-item')[1].click()
  })
  await page.waitForTimeout(300)
  const semanticElement = await semanticElementPanel.evaluate(panel => {
    const button = panel.querySelector('antdwc-skeleton-button')
    return {
      buttons: panel.querySelectorAll('antdwc-skeleton-button').length,
      avatars: panel.querySelectorAll('antdwc-skeleton-avatar').length,
      rootClass: button?.shadowRoot.querySelector('.ant-skeleton-element')?.className,
      contentStyle: button?.shadowRoot.querySelector('.ant-skeleton-element-content')?.getAttribute('style'),
    }
  })
  console.log('skeleton semantic element', JSON.stringify(semanticElement))
  if (semanticElement.buttons !== 1 || semanticElement.avatars !== 0 || !semanticElement.rootClass.includes('demo-element-root')) {
    throw new Error(`skeleton semantic element switch failed: ${JSON.stringify(semanticElement)}`)
  }

  const skeletonCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (skeletonCodeErrors.length) throw new Error(`skeleton demos do not parse:\n${skeletonCodeErrors.join('\n')}`)
  const skeletonRunErrors = []
  for (let index = 0; index < skeleton.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) skeletonRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('skeleton run', JSON.stringify({errors: skeletonRunErrors}))
  if (skeletonRunErrors.length) throw new Error(`skeleton playground failed:\n${skeletonRunErrors.join('\n')}`)
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/skeleton-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(5).screenshot({path: 'docs/build/skeleton-style-class.png'})

  await page.goto(`${base}#/components/result`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const resultPanels = await page.locator('antdwc-card.demo-panel').count()
  const resultHosts = await page.locator('antdwc-result').evaluateAll(elements => elements.map(element => {
    const shadow = element.shadowRoot
    return {
      status: shadow?.querySelector('.ant-result')?.className.match(/ant-result-(\w+)/)?.[1],
      title: shadow?.querySelector('.ant-result-title')?.textContent,
      buttons: element.querySelectorAll('antdwc-button').length,
      text: element.textContent,
      extraBackground: getComputedStyle(shadow?.querySelector('.ant-result-extra')).backgroundColor,
    }
  }))
  const resultStyleRoots = await page.locator('antdwc-result').evaluateAll(elements => elements.slice(8).map(element => {
    const root = element.shadowRoot?.querySelector('.ant-result')
    const title = root?.querySelector('.ant-result-title')
    if (!root) return null
    const style = getComputedStyle(root)
    return {
      border: style.border,
      background: style.backgroundColor,
      padding: style.padding,
      titleColor: getComputedStyle(title).color,
      titleStyle: getComputedStyle(title).fontStyle,
    }
  }))
  console.log('result', JSON.stringify({panels: resultPanels, hosts: resultHosts.length, styles: resultStyleRoots}))
  if (resultPanels !== 10) throw new Error(`expected 10 result demos, got ${resultPanels}`)
  if (resultHosts.length !== 11) throw new Error(`expected 11 result instances, got ${resultHosts.length}`)
  const expectedStatuses = ['success', 'info', 'warning', '403', '404', '500', 'error', 'info', 'info', 'success', 'info']
  if (JSON.stringify(resultHosts.map(host => host.status)) !== JSON.stringify(expectedStatuses)) {
    throw new Error(`unexpected result statuses: ${JSON.stringify(resultHosts.map(host => host.status))}`)
  }
  if (JSON.stringify(resultHosts.map(host => host.buttons)) !== JSON.stringify([2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1])) {
    throw new Error(`unexpected result extra buttons: ${JSON.stringify(resultHosts.map(host => host.buttons))}`)
  }
  if (!resultHosts[7].text.includes('🙂') || !resultHosts[6].text.includes('Apply Unlock')) {
    throw new Error('result custom icon or error body is missing')
  }
  if (!resultHosts[10].text.includes('The Content of Result')) throw new Error('result semantic body is missing')
  if (!resultStyleRoots[0].border.includes('2px dashed') || resultStyleRoots[0].titleStyle !== 'italic') {
    throw new Error(`result object styles are wrong: ${JSON.stringify(resultStyleRoots[0])}`)
  }
  if (!resultStyleRoots[1].background.includes('246, 255, 237') || !resultStyleRoots[2].border.includes('1px dashed')) {
    throw new Error(`result function or semantic styles are wrong: ${JSON.stringify(resultStyleRoots)}`)
  }
  if (resultStyleRoots[0].extraBackground === 'rgba(0, 0, 0, 0)') {
    throw new Error('result extra style did not apply')
  }
  const resultCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (resultCodeErrors.length) throw new Error(`result demos do not parse:\n${resultCodeErrors.join('\n')}`)
  const resultRunErrors = []
  for (let index = 0; index < resultPanels; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) resultRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('result run', JSON.stringify({errors: resultRunErrors}))
  if (resultRunErrors.length) throw new Error(`result playground failed:\n${resultRunErrors.join('\n')}`)
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/result-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(6).screenshot({path: 'docs/build/result-error.png'})
  await page.locator('antdwc-card.demo-panel').nth(8).screenshot({path: 'docs/build/result-style-class.png'})

  await page.goto(`${base}#/components/popconfirm`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(700)
  const popconfirmPanels = await page.locator('antdwc-card.demo-panel').count()
  const popconfirmHosts = await page.locator('antdwc-popconfirm').count()
  const placements = await page.locator('antdwc-popconfirm').evaluateAll(elements => elements.slice(2, 14).map(element => element.placement))
  console.log('popconfirm', JSON.stringify({panels: popconfirmPanels, hosts: popconfirmHosts, placements}))
  if (popconfirmPanels !== 10 || popconfirmHosts !== 22) throw new Error(`unexpected popconfirm counts: ${popconfirmPanels}/${popconfirmHosts}`)
  if (placements.length !== 12 || !placements.includes('topLeft') || !placements.includes('bottomRight')) {
    throw new Error(`popconfirm placements are wrong: ${JSON.stringify(placements)}`)
  }

  const basicConfirm = page.locator('antdwc-popconfirm').nth(0)
  await basicConfirm.locator('antdwc-button').click()
  await page.waitForTimeout(400)
  const basicPopupVisible = await basicConfirm.locator('.ant-popconfirm').isVisible()
  await basicConfirm.locator('button').filter({hasText: 'Yes'}).click()
  await page.waitForTimeout(300)
  const basicStatus = await page.locator('antdwc-card.demo-panel').nth(0).locator('.popconfirm-status').textContent()
  console.log('popconfirm basic', JSON.stringify({visible: basicPopupVisible, status: basicStatus}))
  if (!basicPopupVisible || !basicStatus.includes('Confirm clicked')) throw new Error('popconfirm basic confirm failed')

  const localeConfirm = page.locator('antdwc-popconfirm').nth(1)
  await localeConfirm.locator('antdwc-button').click()
  await page.waitForTimeout(300)
  const localeLabels = await localeConfirm.locator('.ant-popconfirm-buttons button').allTextContents()
  await localeConfirm.locator('button').filter({hasText: 'No'}).click()
  await page.waitForTimeout(300)
  console.log('popconfirm locale', JSON.stringify(localeLabels))
  if (!localeLabels.includes('Yes') || !localeLabels.includes('No')) throw new Error('popconfirm locale labels are wrong')

  const dynamicConfirm = page.locator('antdwc-popconfirm').nth(15)
  await dynamicConfirm.locator('antdwc-button').click()
  await page.waitForTimeout(300)
  const dynamicState = await page.locator('antdwc-card.demo-panel').nth(4).evaluate(panel => ({
    status: panel.querySelector('.popconfirm-status')?.textContent,
    open: panel.querySelector('antdwc-popconfirm')?.open,
    popup: panel.querySelector('antdwc-popconfirm')?.shadowRoot?.querySelector('.ant-popconfirm'),
  }))
  const dynamicPopupVisible = await dynamicConfirm.locator('.ant-popconfirm').isVisible().catch(() => false)
  console.log('popconfirm dynamic', JSON.stringify({status: dynamicState.status, open: dynamicState.open, popup: dynamicPopupVisible}))
  if (!dynamicState.status.includes('Next step.') || dynamicState.open || dynamicPopupVisible) {
    throw new Error('popconfirm dynamic trigger failed')
  }

  const iconConfirm = page.locator('antdwc-popconfirm').nth(16)
  await iconConfirm.locator('antdwc-button').click()
  await page.waitForTimeout(300)
  const iconState = await iconConfirm.evaluate(element => ({
    light: element.textContent,
    visible: Boolean(element.shadowRoot?.querySelector('.ant-popconfirm')),
    icon: element.querySelector('.popconfirm-icon')?.textContent,
  }))
  console.log('popconfirm icon', JSON.stringify({visible: iconState.visible, icon: iconState.icon}))
  if (!iconState.visible || iconState.icon !== '?') throw new Error('popconfirm icon slot failed')
  await page.keyboard.press('Escape')

  const asyncConfirm = page.locator('antdwc-popconfirm').nth(17)
  await asyncConfirm.locator('antdwc-button').click()
  await page.waitForTimeout(300)
  await asyncConfirm.locator('button').filter({hasText: 'OK'}).click()
  await page.waitForTimeout(400)
  const asyncLoading = await asyncConfirm.locator('button').filter({hasText: 'OK'}).evaluate(button => button.className)
  await page.waitForTimeout(1900)
  const asyncState = await asyncConfirm.evaluate(element => ({
    open: element.open,
    status: element.parentElement?.querySelector('.popconfirm-status')?.textContent,
  }))
  const asyncVisible = await asyncConfirm.locator('.ant-popconfirm').isVisible().catch(() => false)
  console.log('popconfirm async', JSON.stringify({loading: asyncLoading.includes('ant-btn-loading'), open: asyncState.open, visible: asyncVisible}))
  if (!asyncLoading.includes('ant-btn-loading') || asyncState.open || asyncVisible) throw new Error('popconfirm async close failed')

  const promiseConfirm = page.locator('antdwc-popconfirm').nth(18)
  await promiseConfirm.locator('antdwc-button').click()
  await page.waitForTimeout(300)
  await promiseConfirm.locator('button').filter({hasText: 'OK'}).click()
  await page.waitForTimeout(3300)
  const promiseState = await promiseConfirm.evaluate(element => ({
    open: element.open,
    status: element.parentElement?.querySelector('.popconfirm-status')?.textContent,
  }))
  const promiseVisible = await promiseConfirm.locator('.ant-popconfirm').isVisible().catch(() => false)
  console.log('popconfirm promise', JSON.stringify({open: promiseState.open, visible: promiseVisible, status: promiseState.status}))
  if (promiseState.open || promiseVisible || !promiseState.status.includes('resolved')) {
    throw new Error('popconfirm promise flow failed')
  }

  const popconfirmStyles = await page.locator('antdwc-popconfirm').evaluateAll(elements => elements.slice(19).map(element => {
    const container = element.shadowRoot?.querySelector('.ant-popover-container')
    const title = element.shadowRoot?.querySelector('.ant-popconfirm-title')
    if (!container) return null
    return {
      background: getComputedStyle(container).backgroundColor,
      titleColor: getComputedStyle(title).color,
    }
  }))
  console.log('popconfirm styles', JSON.stringify(popconfirmStyles))
  if (!popconfirmStyles[0].background.includes('238, 238, 238') || !popconfirmStyles[1].background.includes('53, 71, 125')) {
    throw new Error(`popconfirm object/function styles failed: ${JSON.stringify(popconfirmStyles)}`)
  }
  if (!popconfirmStyles[2].background.includes('246, 255, 237') || popconfirmStyles[2].titleColor !== 'rgb(22, 119, 255)') {
    throw new Error('popconfirm semantic styles failed')
  }

  const popconfirmCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (popconfirmCodeErrors.length) throw new Error(`popconfirm demos do not parse:\n${popconfirmCodeErrors.join('\n')}`)
  const popconfirmRunErrors = []
  for (let index = 0; index < popconfirmPanels; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) popconfirmRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('popconfirm run', JSON.stringify({errors: popconfirmRunErrors}))
  if (popconfirmRunErrors.length) throw new Error(`popconfirm playground failed:\n${popconfirmRunErrors.join('\n')}`)
  await page.locator('antdwc-card.demo-panel').nth(0).screenshot({path: 'docs/build/popconfirm-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(8).screenshot({path: 'docs/build/popconfirm-style-class.png'})

  await page.goto(`${base}#/components/border-beam`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(800)
  const borderBeamPanels = await page.locator('antdwc-card.demo-panel').count()
  const borderBeamHosts = await page.locator('antdwc-border-beam').count()
  const borderBeams = await page.locator('.ant-border-beam').count()
  const beamBasic = await page.locator('antdwc-border-beam').first().evaluate(element => {
    const beam = element.shadowRoot?.querySelector('.ant-border-beam')
    const card = element.querySelector('antdwc-card')
    const box = beam?.getBoundingClientRect()
    return {
      width: box?.width,
      height: box?.height,
      insideFrame: beam?.parentElement?.classList.contains('antdwc-border-beam-frame') ?? false,
      cardHost: card?.tagName,
      title: card?.title,
    }
  })
  const beamProps = await page.locator('antdwc-border-beam').evaluateAll(elements => elements.map(element => ({
    count: element.count,
    items: element.items?.length,
    duration: element.duration,
    size: element.size,
    lineWidth: element.lineWidth,
    outset: element.outset,
    color: Array.isArray(element.color) ? element.color.length : element.color,
  })))
  console.log('border-beam', JSON.stringify({panels: borderBeamPanels, hosts: borderBeamHosts, beams: borderBeams, basic: beamBasic}))
  if (borderBeamPanels !== 10 || borderBeamHosts !== 16 || borderBeams !== 19) {
    throw new Error(`unexpected border-beam counts: ${borderBeamPanels}/${borderBeamHosts}/${borderBeams}`)
  }
  if (!beamBasic.width || !beamBasic.height || !beamBasic.insideFrame || beamBasic.cardHost !== 'ANTDWC-CARD' || beamBasic.title !== 'Workspace overview') {
    throw new Error(`border-beam layer is not inside its frame with the projected card: ${JSON.stringify(beamBasic)}`)
  }
  if (beamProps[1].lineWidth !== 0 || beamProps[2].count !== 3 || beamProps[3].items !== 2) {
    throw new Error(`border-beam count props are wrong: ${JSON.stringify(beamProps.slice(1, 4))}`)
  }
  const durations = beamProps.slice(6, 9).map(item => item.duration)
  const beamSizes = beamProps.slice(9, 12).map(item => item.size)
  console.log('border-beam props', JSON.stringify({durations, sizes: beamSizes, lineWidth: beamProps[12].lineWidth, outset: beamProps[13].outset, token: beamProps[15].lineWidth}))
  if (JSON.stringify(durations) !== JSON.stringify([3, 6, 12])) throw new Error(`border-beam durations are wrong: ${JSON.stringify(durations)}`)
  if (JSON.stringify(beamSizes) !== JSON.stringify([undefined, 56, 160])) throw new Error(`border-beam sizes are wrong: ${JSON.stringify(beamSizes)}`)
  if (beamProps[12].lineWidth !== 2 || beamProps[13].outset !== 0 || beamProps[15].lineWidth !== 3) {
    throw new Error('border-beam line width / outset / token props are wrong')
  }

  const hoverBeam = page.locator('antdwc-border-beam').nth(1)
  await page.locator('antdwc-card.demo-panel').nth(1).hover()
  await page.waitForTimeout(250)
  const hoverVisible = await hoverBeam.evaluate(element => element.lineWidth)
  await page.mouse.move(0, 0)
  await page.waitForTimeout(250)
  const hoverHidden = await hoverBeam.evaluate(element => element.lineWidth)
  console.log('border-beam hover', JSON.stringify({hoverVisible, hoverHidden}))
  if (hoverVisible !== 1 || hoverHidden !== 0) throw new Error('border-beam hover reveal failed')

  const customBox = await page.locator('antdwc-border-beam').nth(4).evaluate(element => {
    const panel = element.shadowRoot?.querySelector('.border-panel')
    const beam = element.shadowRoot?.querySelector('.ant-border-beam')
    return {
      hostPosition: getComputedStyle(element).position,
      hostWidth: element.getBoundingClientRect().width,
      width: panel?.getBoundingClientRect().width,
      beamWidth: beam?.getBoundingClientRect().width,
    }
  })
  console.log('border-beam custom', JSON.stringify(customBox))
  if (customBox.hostPosition !== 'relative' || !customBox.beamWidth || Math.abs(customBox.beamWidth - customBox.width) > 4) {
    throw new Error(`border-beam custom container failed: ${JSON.stringify(customBox)}`)
  }

  const colorPanel = page.locator('antdwc-card.demo-panel').nth(4)
  const colorBefore = await colorPanel.evaluate(panel => ({
    title: panel.querySelector('antdwc-card')?.title,
    value: panel.querySelector('antdwc-segmented')?.value,
    colors: panel.querySelector('antdwc-border-beam')?.color?.length,
  }))
  await colorPanel.locator('antdwc-segmented').getByText('Aurora', {exact: true}).click()
  await page.waitForTimeout(400)
  const colorAfter = await colorPanel.evaluate(panel => ({
    title: panel.querySelector('antdwc-card')?.title,
    value: panel.querySelector('antdwc-segmented')?.value,
    colors: panel.querySelector('antdwc-border-beam')?.color?.length,
    tags: panel.querySelectorAll('antdwc-tag').length,
  }))
  console.log('border-beam color', JSON.stringify({before: colorBefore, after: colorAfter}))
  if (!colorBefore || colorBefore.title !== 'Ocean' || colorAfter.title !== 'Aurora' || colorAfter.value !== 'aurora') {
    throw new Error(`border-beam color switch failed: ${JSON.stringify({before: colorBefore, after: colorAfter})}`)
  }
  if (colorAfter.colors !== 3 || colorAfter.tags !== 4) throw new Error('border-beam color tags did not refresh')

  const radiusCard = await page.locator('antdwc-border-beam').nth(13).evaluate(element => {
    const card = element.querySelector('antdwc-card')
    const root = card?.shadowRoot?.querySelector('.ant-card')
    return root?.getAttribute('style')
  })
  console.log('border-beam radius', JSON.stringify(radiusCard))
  if (!radiusCard.includes('20px 20px 0px 0px') || !radiusCard.includes('hidden')) {
    throw new Error(`border-beam non-uniform radius styles are missing: ${radiusCard}`)
  }

  const borderBeamCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (borderBeamCodeErrors.length) throw new Error(`border-beam demos do not parse:\n${borderBeamCodeErrors.join('\n')}`)
  const borderBeamRunErrors = []
  for (let index = 0; index < borderBeamPanels; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) borderBeamRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('border-beam run', JSON.stringify({errors: borderBeamRunErrors}))
  if (borderBeamRunErrors.length) throw new Error(`border-beam playground failed:\n${borderBeamRunErrors.join('\n')}`)
  await page.locator('antdwc-card.demo-panel').first().screenshot({path: 'docs/build/border-beam-basic.png'})
  await page.locator('antdwc-card.demo-panel').nth(4).screenshot({path: 'docs/build/border-beam-color.png'})

  await page.goto(`${base}#/components/radio`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  const radioPanels = page.locator('antdwc-card.demo-panel')
  const radioCount = await radioPanels.count()
  const radioSummary = await page.evaluate(() => ({
    radios: document.querySelectorAll('antdwc-radio').length,
    groups: document.querySelectorAll('antdwc-radio-group').length,
    buttons: document.querySelectorAll('antdwc-radio-button').length,
    styles: document.querySelectorAll('#root [style]').length,
    groupValues: [...document.querySelectorAll('antdwc-radio-group')].map(group => group.value),
  }))
  console.log('radio', JSON.stringify({panels: radioCount, ...radioSummary}))
  if (radioCount !== 12) throw new Error(`expected 12 radio demos, got ${radioCount}`)
  if (radioSummary.radios !== 4 || radioSummary.groups !== 20 || radioSummary.buttons !== 0) {
    throw new Error(`unexpected radio instance counts: ${JSON.stringify(radioSummary)}`)
  }
  if (radioSummary.styles !== 0) throw new Error('radio demos leave light-DOM inline styles')

  const radioBasic = radioPanels.nth(0).locator('antdwc-radio').first()
  await radioBasic.locator('label').click()
  await page.waitForTimeout(100)
  const radioBasicState = await radioBasic.evaluate(element => ({
    checked: element.checked,
    checkedClass: element.shadowRoot?.querySelector('.ant-radio-wrapper')?.className.includes('checked'),
  }))
  console.log('radio basic', JSON.stringify(radioBasicState))
  if (!radioBasicState.checked || !radioBasicState.checkedClass) {
    throw new Error(`radio basic did not stay checked: ${JSON.stringify(radioBasicState)}`)
  }

  const radioToggle = radioPanels.nth(1).locator('antdwc-button').first()
  await radioToggle.locator('button').click()
  await page.waitForTimeout(100)
  const radioDisabledState = await page.evaluate(() => ({
    label: [...document.querySelectorAll('antdwc-button')].find(button => button.textContent.includes('Toggle'))
      ?.textContent,
    disabled: [...document.querySelectorAll('antdwc-radio')].slice(1, 3).map(radio => radio.disabled),
  }))
  console.log('radio disabled', JSON.stringify(radioDisabledState))
  if (radioDisabledState.label !== 'Toggle disabled' || radioDisabledState.disabled.some(Boolean)) {
    throw new Error(`radio disabled toggle failed: ${JSON.stringify(radioDisabledState)}`)
  }

  const radioMorePanel = radioPanels.nth(3)
  await radioMorePanel.locator('antdwc-radio-group').first().locator('label').filter({hasText: 'More'}).click()
  await page.waitForTimeout(120)
  const radioMoreState = await radioMorePanel.evaluate(panel => {
    const group = panel.querySelector('antdwc-radio-group')
    const input = panel.querySelector('.radio-more-input')
    const wrapper = group?.shadowRoot?.querySelectorAll('.ant-radio-wrapper')
    return {
      value: group?.value,
      hidden: input?.hidden,
      checked: [...(wrapper ?? [])].find(node => node.textContent.includes('More'))
        ?.className.includes('checked'),
    }
  })
  console.log('radio more', JSON.stringify(radioMoreState))
  if (radioMoreState.value !== 'More' || radioMoreState.hidden || !radioMoreState.checked) {
    throw new Error(`radio more input did not reveal: ${JSON.stringify(radioMoreState)}`)
  }

  const radioNamed = await radioPanels.nth(7).locator('antdwc-radio-group').first().evaluate(group => ({
    value: group.value,
    names: [...group.shadowRoot.querySelectorAll('input')].map(input => input.name),
  }))
  console.log('radio named', JSON.stringify(radioNamed))
  if (!radioNamed.names.every(name => name === 'radiogroup') || radioNamed.names.length !== 4) {
    throw new Error(`radio group name did not reach inputs: ${JSON.stringify(radioNamed)}`)
  }

  const radioSemantic = await radioPanels.nth(11).locator('antdwc-radio-group').first().evaluate(group => {
    const root = group.shadowRoot?.querySelector('.radio-group-semantic-root')
    const item = group.shadowRoot?.querySelector('.radio-group-semantic-item')
    const label = group.shadowRoot?.querySelector('.radio-group-semantic-label')
    return {
      background: root ? getComputedStyle(root).backgroundColor : undefined,
      itemBorder: item ? getComputedStyle(item).borderStyle : undefined,
      labelColor: label ? getComputedStyle(label).color : undefined,
      itemCount: group.shadowRoot?.querySelectorAll('.radio-group-semantic-item').length,
    }
  })
  console.log('radio semantic', JSON.stringify(radioSemantic))
  if (!radioSemantic.background?.includes('246, 255, 237')) {
    throw new Error(`radio group semantic root style missing: ${JSON.stringify(radioSemantic)}`)
  }
  if (radioSemantic.itemBorder !== 'dashed' || radioSemantic.itemCount !== 2) {
    throw new Error(`radio group semantic items are wrong: ${JSON.stringify(radioSemantic)}`)
  }
  if (!radioSemantic.labelColor?.includes('56, 158, 13')) {
    throw new Error(`radio group semantic label style missing: ${JSON.stringify(radioSemantic)}`)
  }

  const radioCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (radioCodeErrors.length) throw new Error(`radio demos do not parse:\n${radioCodeErrors.join('\n')}`)
  const radioRunErrors = []
  for (let index = 0; index < radioCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) radioRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('radio run', JSON.stringify({errors: radioRunErrors}))
  if (radioRunErrors.length) throw new Error(`radio playground failed:\n${radioRunErrors.join('\n')}`)
  await radioPanels.first().screenshot({path: 'docs/build/radio-basic.png'})
  await radioPanels.nth(3).screenshot({path: 'docs/build/radio-more.png'})
  await radioPanels.nth(11).screenshot({path: 'docs/build/radio-semantic.png'})

  await page.goto(`${base}#/components/qr-code`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(400)
  const qrPanels = page.locator('antdwc-card.demo-panel')
  const qrCodeCount = await qrPanels.count()
  const qrCounts = {
    qrs: await page.locator('antdwc-qrcode').count(),
    canvas: await page.locator('antdwc-qrcode canvas').count(),
    svg: await page.locator('antdwc-qrcode svg').count(),
    styles: await page.evaluate(() => document.querySelectorAll('#root [style]').length),
  }
  console.log('qr-code', JSON.stringify({panels: qrCodeCount, ...qrCounts}))
  if (qrCodeCount !== 12) throw new Error(`expected 12 qr-code demos, got ${qrCodeCount}`)
  if (qrCounts.qrs !== 20 || qrCounts.canvas < 18 || qrCounts.svg < 2) {
    throw new Error(`unexpected qr-code renderer counts: ${JSON.stringify(qrCounts)}`)
  }
  if (qrCounts.styles !== 0) throw new Error('qr-code demos leave light-DOM inline styles')

  await qrPanels.nth(0).locator('antdwc-input input').fill('https://example.com/updated')
  await page.waitForTimeout(250)
  const qrBase = await qrPanels.nth(0).evaluate(panel => {
    const qr = panel.querySelector('antdwc-qrcode')
    return {value: qr?.value, canvas: !!qr?.shadowRoot?.querySelector('canvas')}
  })
  console.log('qr-code base', JSON.stringify(qrBase))
  if (qrBase.value !== 'https://example.com/updated' || !qrBase.canvas) {
    throw new Error(`qr-code base input did not drive value: ${JSON.stringify(qrBase)}`)
  }

  const expiredQr = qrPanels.nth(2).locator('antdwc-qrcode').nth(2)
  await expiredQr.locator('button').click()
  await page.waitForTimeout(300)
  const qrStatus = await expiredQr.evaluate(qr => ({
    status: qr.status,
    canvas: !!qr.shadowRoot?.querySelector('canvas'),
    cover: !!qr.shadowRoot?.querySelector('.ant-qrcode-cover'),
  }))
  console.log('qr-code status', JSON.stringify(qrStatus))
  if (qrStatus.status !== 'active' || !qrStatus.canvas || qrStatus.cover) {
    throw new Error(`qr-code refresh did not restore active: ${JSON.stringify(qrStatus)}`)
  }

  const qrSizePanel = qrPanels.nth(5)
  const qrLarger = qrSizePanel.locator('antdwc-button').filter({hasText: 'Larger'})
  await qrLarger.locator('button').click()
  await page.waitForTimeout(120)
  await qrLarger.locator('button').click()
  await page.waitForTimeout(250)
  const qrSize = await qrSizePanel.evaluate(panel => {
    const qr = panel.querySelector('antdwc-qrcode')
    return {size: qr?.size, iconSize: qr?.iconSize, width: qr?.getBoundingClientRect().width}
  })
  console.log('qr-code size', JSON.stringify(qrSize))
  if (qrSize.size !== 180 || qrSize.iconSize !== 45 || Math.abs((qrSize.width ?? 0) - 180) > 2) {
    throw new Error(`qr-code size controls failed: ${JSON.stringify(qrSize)}`)
  }

  const qrDownloadPanel = qrPanels.nth(7)
  await qrDownloadPanel.locator('antdwc-segmented').getByText('svg', {exact: true}).click()
  await page.waitForTimeout(300)
  const qrDownloadPromise = page.waitForEvent('download')
  await qrDownloadPanel.locator('antdwc-button').filter({hasText: 'Download'}).locator('button').click()
  const qrDownload = await qrDownloadPromise
  const qrFileName = qrDownload.suggestedFilename()
  await qrDownload.cancel()
  console.log('qr-code download', qrFileName)
  if (!qrFileName.endsWith('.svg')) throw new Error(`qr-code svg download failed: ${qrFileName}`)

  const qrPopoverPanel = qrPanels.nth(9)
  await qrPopoverPanel.locator('antdwc-button').filter({hasText: 'Hover me'}).hover()
  await page.waitForTimeout(400)
  const qrPopover = await qrPopoverPanel.evaluate(panel => {
    const popover = panel.querySelector('antdwc-popover')
    const popup = popover?.shadowRoot?.querySelector('.ant-popover')
    return {
      qr: !!panel.querySelector('antdwc-qrcode'),
      popupWidth: popup?.getBoundingClientRect().width,
      popupVisible: popup ? getComputedStyle(popup).display !== 'none' : false,
    }
  })
  console.log('qr-code popover', JSON.stringify(qrPopover))
  if (!qrPopover.qr || !qrPopover.popupVisible || (qrPopover.popupWidth ?? 0) < 150) {
    throw new Error(`qr-code popover content did not open: ${JSON.stringify(qrPopover)}`)
  }

  const qrStyles = await qrPanels.nth(10).evaluate(panel =>
    [...panel.querySelectorAll('antdwc-qrcode')].map(qr => {
      const root = qr.shadowRoot?.querySelector('.ant-qrcode')
      const cover = qr.shadowRoot?.querySelector('.ant-qrcode-cover')
      return {
        rootBorder: root ? getComputedStyle(root).border : '',
        rootBackground: root ? getComputedStyle(root).backgroundColor : '',
        coverColor: cover ? getComputedStyle(cover).color : '',
      }
    }),
  )
  console.log('qr-code styles', JSON.stringify(qrStyles))
  if (!qrStyles[0].rootBorder.includes('1px solid rgb(145, 202, 255)')
    || !qrStyles[0].rootBackground.includes('230, 244, 255')) {
    throw new Error(`qr-code object styles are wrong: ${JSON.stringify(qrStyles[0])}`)
  }
  if (!qrStyles[1].rootBorder.includes('1px dashed rgb(255, 163, 158)')
    || !qrStyles[1].coverColor.includes('207, 19, 34')) {
    throw new Error(`qr-code function styles are wrong: ${JSON.stringify(qrStyles[1])}`)
  }

  const qrSemantic = await qrPanels.nth(11).evaluate(panel => {
    const qr = panel.querySelector('antdwc-qrcode')
    const root = qr?.shadowRoot?.querySelector('.qr-semantic-root')
    return {border: root ? getComputedStyle(root).border : '', status: qr?.status}
  })
  console.log('qr-code semantic', JSON.stringify(qrSemantic))
  if (!qrSemantic.border.includes('1px solid rgb(183, 235, 143)') || qrSemantic.status !== 'loading') {
    throw new Error(`qr-code semantic styles are wrong: ${JSON.stringify(qrSemantic)}`)
  }

  const qrCodeErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (qrCodeErrors.length) throw new Error(`qr-code demos do not parse:\n${qrCodeErrors.join('\n')}`)
  const qrRunErrors = []
  for (let index = 0; index < qrCodeCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) qrRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('qr-code run', JSON.stringify({errors: qrRunErrors}))
  if (qrRunErrors.length) throw new Error(`qr-code playground failed:\n${qrRunErrors.join('\n')}`)
  await qrPanels.first().screenshot({path: 'docs/build/qr-code-basic.png'})
  await qrPanels.nth(2).screenshot({path: 'docs/build/qr-code-status.png'})
  await qrPanels.nth(10).screenshot({path: 'docs/build/qr-code-style.png'})

  await page.goto(`${base}#/components/steps`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(400)
  const stepsPanels = page.locator('antdwc-card.demo-panel')
  const stepsCount = await stepsPanels.count()
  const stepsCounts = {
    steps: await page.locator('antdwc-steps').count(),
    styles: await page.evaluate(() => document.querySelectorAll('#root [style]').length),
  }
  console.log('steps', JSON.stringify({panels: stepsCount, ...stepsCounts}))
  if (stepsCount !== 13) throw new Error(`expected 13 steps demos, got ${stepsCount}`)
  if (stepsCounts.steps !== 33) throw new Error(`unexpected steps host count: ${JSON.stringify(stepsCounts)}`)
  if (stepsCounts.styles !== 0) throw new Error('steps demos leave light-DOM inline styles')

  await stepsPanels.nth(3).getByText('Step 2', {exact: true}).first().click()
  await page.waitForTimeout(250)
  const clickableSteps = await stepsPanels.nth(3).evaluate(panel => ({
    status: panel.querySelector('.steps-status')?.textContent,
    current: [...panel.querySelectorAll('antdwc-steps')].map(steps => steps.current),
  }))
  console.log('steps clickable', JSON.stringify(clickableSteps))
  if (clickableSteps.status?.trim() !== 'current: 1' || clickableSteps.current.some(value => value !== 1)) {
    throw new Error(`steps click sync failed: ${JSON.stringify(clickableSteps)}`)
  }

  await stepsPanels.nth(4).getByText('Step 2', {exact: true}).first().click()
  await page.waitForTimeout(250)
  const panelSteps = await stepsPanels.nth(4).evaluate(panel => ({
    status: panel.querySelector('.steps-status')?.textContent,
    current: [...panel.querySelectorAll('antdwc-steps')].map(steps => steps.current),
  }))
  console.log('steps panel', JSON.stringify(panelSteps))
  if (panelSteps.status?.trim() !== 'current: 1' || panelSteps.current.some(value => value !== 1)) {
    throw new Error(`steps panel sync failed: ${JSON.stringify(panelSteps)}`)
  }

  const navPanel = stepsPanels.nth(8)
  await navPanel.getByText('wait', {exact: true}).first().click()
  await page.waitForTimeout(200)
  const navBefore = await navPanel.evaluate(panel => ({
    status: panel.querySelector('.steps-status')?.textContent,
    current: [...panel.querySelectorAll('antdwc-steps')].map(steps => steps.current),
  }))
  await navPanel.getByText('Step 2', {exact: true}).first().click()
  await page.waitForTimeout(250)
  const navAfter = await navPanel.evaluate(panel => ({
    status: panel.querySelector('.steps-status')?.textContent,
    current: [...panel.querySelectorAll('antdwc-steps')].map(steps => steps.current),
  }))
  console.log('steps nav', JSON.stringify({before: navBefore, after: navAfter}))
  if (navBefore.status?.trim() !== 'current: 0' || navBefore.current.some(value => value !== 0)) {
    throw new Error(`disabled navigation step changed current: ${JSON.stringify(navBefore)}`)
  }
  if (navAfter.status?.trim() !== 'current: 1' || navAfter.current.some(value => value !== 1)) {
    throw new Error(`navigation steps did not share current: ${JSON.stringify(navAfter)}`)
  }

  const stepsInline = await stepsPanels.nth(9).evaluate(panel => ({
    rows: panel.querySelectorAll('.steps-inline-row').length,
    avatars: panel.querySelectorAll('antdwc-avatar').length,
    steps: panel.querySelectorAll('antdwc-steps').length,
  }))
  console.log('steps inline', JSON.stringify(stepsInline))
  if (stepsInline.rows !== 4 || stepsInline.avatars !== 4 || stepsInline.steps !== 4) {
    throw new Error(`steps inline list is wrong: ${JSON.stringify(stepsInline)}`)
  }

  const stepsInlineVariant = await stepsPanels.nth(10).evaluate(panel =>
    [...panel.querySelectorAll('antdwc-steps')].map(steps => Math.round(steps.shadowRoot?.querySelector('.ant-steps')?.getBoundingClientRect().width ?? 0)),
  )
  console.log('steps inline variant', JSON.stringify(stepsInlineVariant))
  if (stepsInlineVariant.some(width => width < 600)) {
    throw new Error(`inline steps lost full width: ${JSON.stringify(stepsInlineVariant)}`)
  }

  const stepsStyle = await stepsPanels.nth(11).evaluate(panel =>
    [...panel.querySelectorAll('antdwc-steps')].map(steps => {
      const root = steps.shadowRoot?.querySelector('.ant-steps')
      const icon = steps.shadowRoot?.querySelector('.ant-steps-item-icon')
      const content = steps.shadowRoot?.querySelector('.ant-steps-item-content')
      return {
        border: root ? `${getComputedStyle(root).borderStyle} ${getComputedStyle(root).borderWidth} ${getComputedStyle(root).borderColor}` : '',
        iconRadius: icon ? getComputedStyle(icon).borderRadius : '',
        contentStyle: content ? getComputedStyle(content).fontStyle : '',
      }
    }),
  )
  console.log('steps styles', JSON.stringify(stepsStyle))
  if (!stepsStyle[0].border.includes('dashed 2px') || stepsStyle[0].iconRadius !== '30%' || stepsStyle[0].contentStyle !== 'italic'
    || !stepsStyle[1].border.includes('solid 2px rgb(24, 144, 255)')) {
    throw new Error(`steps object/function styles are wrong: ${JSON.stringify(stepsStyle)}`)
  }

  const stepsSemantic = await stepsPanels.nth(12).evaluate(panel => {
    const steps = panel.querySelector('antdwc-steps')
    const root = steps?.shadowRoot?.querySelector('.steps-semantic-root')
    const item = steps?.shadowRoot?.querySelector('.steps-semantic-item')
    const title = steps?.shadowRoot?.querySelector('.steps-semantic-title')
    return {
      background: root ? getComputedStyle(root).backgroundColor : '',
      border: root ? getComputedStyle(root).border : '',
      itemBorder: item ? getComputedStyle(item).border : '',
      titleColor: title ? getComputedStyle(title).color : '',
    }
  })
  console.log('steps semantic', JSON.stringify(stepsSemantic))
  if (!stepsSemantic.background.includes('246, 255, 237')
    || !stepsSemantic.border.includes('1px solid rgb(183, 235, 143)')
    || !stepsSemantic.itemBorder.includes('dashed')
    || !stepsSemantic.titleColor.includes('212, 107, 8')) {
    throw new Error(`steps semantic styles are wrong: ${JSON.stringify(stepsSemantic)}`)
  }

  const stepsErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (stepsErrors.length) throw new Error(`steps demos do not parse:\n${stepsErrors.join('\n')}`)
  const stepsRunErrors = []
  for (let index = 0; index < stepsCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) stepsRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('steps run', JSON.stringify({errors: stepsRunErrors}))
  if (stepsRunErrors.length) throw new Error(`steps playground failed:\n${stepsRunErrors.join('\n')}`)
  await stepsPanels.first().screenshot({path: 'docs/build/steps-basic.png'})
  await stepsPanels.nth(11).screenshot({path: 'docs/build/steps-style.png'})
  await stepsPanels.nth(12).screenshot({path: 'docs/build/steps-semantic.png'})

  await page.goto(`${base}#/components/tooltip`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(1000)
  const tooltipPanels = page.locator('antdwc-card.demo-panel')
  const tooltipCount = await tooltipPanels.count()
  const tooltipState = {
    panels: tooltipCount,
    hosts: await page.locator('antdwc-tooltip').count(),
    openHosts: await page.evaluate(() =>
      Array.from(document.querySelectorAll('antdwc-tooltip')).filter(tooltip => tooltip.open).length),
    styles: await page.evaluate(() => document.querySelectorAll('#root [style]').length),
  }
  console.log('tooltip', JSON.stringify(tooltipState))
  if (tooltipState.panels !== 12 || tooltipState.hosts !== 58 || tooltipState.openHosts !== 5 || tooltipState.styles !== 0) {
    throw new Error(`tooltip page state is wrong: ${JSON.stringify(tooltipState)}`)
  }

  await tooltipPanels.nth(2).getByRole('button', {name: 'TL'}).hover()
  await page.waitForTimeout(700)
  const tooltipPlacement = await page.evaluate(() => {
    const classes = []
    const walk = root => {
      for (const node of root.querySelectorAll('*')) {
        if (node.classList.contains('ant-tooltip') && getComputedStyle(node).display !== 'none') classes.push(node.className)
        if (node.shadowRoot) walk(node.shadowRoot)
      }
    }
    walk(document)
    return classes
  })
  console.log('tooltip placement', JSON.stringify(tooltipPlacement))
  if (!tooltipPlacement.some(name => name.includes('ant-tooltip-placement-topLeft'))) {
    throw new Error(`tooltip placement did not follow TL hover: ${JSON.stringify(tooltipPlacement)}`)
  }
  await page.mouse.move(0, 0)
  await page.waitForTimeout(300)

  await tooltipPanels.nth(3).getByText('Hide', {exact: true}).click()
  await page.waitForTimeout(150)
  const arrowHide = await tooltipPanels.nth(3).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-tooltip')).map(tooltip => tooltip.arrow),
  )
  await tooltipPanels.nth(3).getByText('Center', {exact: true}).click()
  await page.waitForTimeout(150)
  const arrowCenter = await tooltipPanels.nth(3).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-tooltip')).map(tooltip => tooltip.arrow),
  )
  console.log('tooltip arrow', JSON.stringify({arrowHide, arrowCenter}))
  if (arrowHide.some(value => value !== false) || arrowCenter.some(value => value?.pointAtCenter !== true)) {
    throw new Error(`tooltip arrow segmented is wrong: ${JSON.stringify({arrowHide, arrowCenter})}`)
  }

  const disabledPanel = tooltipPanels.nth(7)
  const disabledTooltip = disabledPanel.locator('antdwc-tooltip')
  await disabledPanel.getByRole('button', {name: 'Enable'}).hover()
  await page.waitForTimeout(700)
  const disabledBefore = await disabledTooltip.evaluate(tooltip => ({title: tooltip.title, open: tooltip.open}))
  await disabledPanel.getByRole('button', {name: 'Enable'}).click()
  await page.waitForTimeout(150)
  await page.mouse.move(0, 0)
  await page.waitForTimeout(300)
  await disabledPanel.getByRole('button', {name: 'Disable'}).hover()
  await page.waitForTimeout(700)
  const disabledAfter = await disabledTooltip.evaluate(tooltip => ({title: tooltip.title, open: tooltip.open}))
  console.log('tooltip disabled', JSON.stringify({disabledBefore, disabledAfter}))
  if (disabledBefore.title !== '' || disabledAfter.title !== 'prompt text') {
    throw new Error(`tooltip disabled demo is wrong: ${JSON.stringify({disabledBefore, disabledAfter})}`)
  }
  await page.mouse.move(0, 0)
  await page.waitForTimeout(300)

  const tooltipStyles = await page.evaluate(() => {
    const containers = []
    const walk = root => {
      for (const node of root.querySelectorAll('*')) {
        if (node.classList.contains('demo-tooltip-container')) {
          const style = getComputedStyle(node)
          containers.push({border: style.border, radius: style.borderRadius, background: style.backgroundColor})
        }
        if (node.shadowRoot) walk(node.shadowRoot)
      }
    }
    walk(document)
    return containers
  })
  console.log('tooltip styles', JSON.stringify(tooltipStyles))
  if (tooltipStyles.length !== 2
    || !tooltipStyles[0].border.includes('dashed')
    || tooltipStyles[0].radius !== '12px'
    || !tooltipStyles[1].background.includes('53, 71, 125')) {
    throw new Error(`tooltip object/function styles are wrong: ${JSON.stringify(tooltipStyles)}`)
  }

  const tooltipSemantic = await page.evaluate(() => {
    let container = null
    let arrow = null
    const walk = root => {
      for (const node of root.querySelectorAll('*')) {
        if (node.classList.contains('tooltip-semantic-container')) container = node
        if (node.classList.contains('tooltip-semantic-arrow')) arrow = node
        if (node.shadowRoot) walk(node.shadowRoot)
      }
    }
    walk(document)
    return container
      ? {
        background: getComputedStyle(container).backgroundColor,
        border: getComputedStyle(container).border,
        color: getComputedStyle(container).color,
        arrow: arrow ? getComputedStyle(arrow).backgroundColor : '',
      }
      : null
  })
  console.log('tooltip semantic', JSON.stringify(tooltipSemantic))
  if (!tooltipSemantic?.background.includes('246, 255, 237')
    || !tooltipSemantic.border.includes('1px solid rgb(183, 235, 143)')
    || !tooltipSemantic.arrow.includes('183, 235, 143')) {
    throw new Error(`tooltip semantic styles are wrong: ${JSON.stringify(tooltipSemantic)}`)
  }

  const tooltipErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (tooltipErrors.length) throw new Error(`tooltip demos do not parse:\n${tooltipErrors.join('\n')}`)
  const tooltipRunErrors = []
  for (let index = 0; index < tooltipCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) tooltipRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('tooltip run', JSON.stringify({errors: tooltipRunErrors}))
  if (tooltipRunErrors.length) throw new Error(`tooltip playground failed:\n${tooltipRunErrors.join('\n')}`)
  await tooltipPanels.first().screenshot({path: 'docs/build/tooltip-basic.png'})
  await tooltipPanels.nth(4).screenshot({path: 'docs/build/tooltip-shift.png'})
  await tooltipPanels.nth(10).screenshot({path: 'docs/build/tooltip-style.png'})
  await tooltipPanels.nth(11).screenshot({path: 'docs/build/tooltip-semantic.png'})

  await page.goto(`${base}#/components/float-button`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(600)
  const floatPanels = page.locator('antdwc-card.demo-panel')
  const floatCount = await floatPanels.count()
  const floatState = {
    panels: floatCount,
    buttons: await page.locator('antdwc-float-button').count(),
    groups: await page.locator('antdwc-float-button-group').count(),
    backTops: await page.locator('antdwc-float-button-back-top').count(),
    styles: await page.evaluate(() => document.querySelectorAll('#root [style]').length),
  }
  console.log('float-button', JSON.stringify(floatState))
  if (floatState.panels !== 15 || floatState.buttons !== 44 || floatState.groups !== 14
    || floatState.backTops !== 6 || floatState.styles !== 0) {
    throw new Error(`float-button page state is wrong: ${JSON.stringify(floatState)}`)
  }

  await floatPanels.first().getByRole('button').first().click()
  await page.waitForTimeout(150)
  const floatBasic = await floatPanels.first().locator('.float-button-stage-note').textContent()
  console.log('float-button basic', JSON.stringify(floatBasic))
  if (floatBasic?.trim() !== 'clicks: 1') throw new Error(`float-button click did not count: ${floatBasic}`)

  const placementGroup = floatPanels.nth(8).locator('antdwc-float-button-group').first()
  await placementGroup.getByRole('button').first().click()
  await page.waitForTimeout(250)
  const placementState = await placementGroup.evaluate(group => {
    const root = group.shadowRoot?.querySelector('.ant-float-btn-group')
    return {
      className: root?.className ?? '',
      list: Boolean(group.shadowRoot?.querySelector('.ant-float-btn-group-list')),
    }
  })
  console.log('float-button placement', JSON.stringify(placementState))
  if (!placementState.className.includes('ant-float-btn-group-top')
    || !placementState.className.includes('ant-float-btn-group-menu-mode')
    || !placementState.list) {
    throw new Error(`float-button placement did not open top menu: ${JSON.stringify(placementState)}`)
  }

  const menuPanel = floatPanels.nth(6)
  await menuPanel.getByRole('button').first().click()
  await page.waitForTimeout(250)
  const menuClick = await menuPanel.evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-float-button-group')).map(group => ({
      list: Boolean(group.shadowRoot?.querySelector('.ant-float-btn-group-list')),
      buttons: group.shadowRoot?.querySelectorAll('.ant-float-btn').length ?? 0,
    }),
    ))
  const hoverGroup = menuPanel.locator('antdwc-float-button-group').nth(1)
  await hoverGroup.getByRole('button').first().hover()
  await page.waitForTimeout(250)
  const menuHover = await hoverGroup.evaluate(group => ({
    list: Boolean(group.shadowRoot?.querySelector('.ant-float-btn-group-list')),
    buttons: group.shadowRoot?.querySelectorAll('.ant-float-btn').length ?? 0,
  }))
  console.log('float-button menu', JSON.stringify({menuClick, menuHover}))
  if (!menuClick[0]?.list || menuClick[0]?.buttons !== 3 || menuClick[1]?.list || !menuHover.list) {
    throw new Error(`float-button group menu trigger is wrong: ${JSON.stringify({menuClick, menuHover})}`)
  }
  await page.mouse.move(0, 0)
  await page.waitForTimeout(200)

  const controlledPanel = floatPanels.nth(7)
  await controlledPanel.getByRole('switch').click()
  await page.waitForTimeout(300)
  const controlledOff = await controlledPanel.evaluate(panel => ({
    label: panel.querySelector('.float-button-controlled-bar span')?.textContent,
    open: Array.from(panel.querySelectorAll('antdwc-float-button-group')).map(group => group.open),
    lists: Array.from(panel.querySelectorAll('antdwc-float-button-group'))
      .map(group => Boolean(group.shadowRoot?.querySelector('.ant-float-btn-group-list'))),
  }))
  await controlledPanel.getByRole('switch').click()
  await page.waitForTimeout(300)
  const controlledOn = await controlledPanel.evaluate(panel => ({
    open: Array.from(panel.querySelectorAll('antdwc-float-button-group')).map(group => group.open),
    lists: Array.from(panel.querySelectorAll('antdwc-float-button-group'))
      .map(group => Boolean(group.shadowRoot?.querySelector('.ant-float-btn-group-list'))),
  }))
  console.log('float-button controlled', JSON.stringify({controlledOff, controlledOn}))
  if (!controlledOff.label?.includes('false') || controlledOff.open.some(Boolean) || controlledOff.lists.some(Boolean)
    || controlledOn.open.some(value => value === false) || controlledOn.lists.some(value => !value)) {
    throw new Error(`float-button controlled open is wrong: ${JSON.stringify({controlledOff, controlledOn})}`)
  }

  const backTopScroll = floatPanels.nth(9).locator('.float-button-scroll')
  await backTopScroll.evaluate(element => { element.scrollTop = element.scrollHeight })
  await page.waitForTimeout(300)
  await floatPanels.nth(9).locator('antdwc-float-button-back-top').getByRole('button').click()
  await page.waitForTimeout(600)
  const backTopOffset = await backTopScroll.evaluate(element => element.scrollTop)
  console.log('float-button back-top', JSON.stringify(backTopOffset))
  if (backTopOffset !== 0) throw new Error(`float-button back-top did not reset stage scroll: ${backTopOffset}`)

  const progressScroll = floatPanels.nth(10).locator('.float-button-scroll')
  await progressScroll.evaluate(element => { element.scrollTop = element.scrollHeight })
  await page.waitForTimeout(400)
  const progressState = await floatPanels.nth(10).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-float-button-back-top')).map(button => ({
      progress: Boolean(button.shadowRoot?.querySelector('.ant-float-btn-progress')),
      width: button.shadowRoot?.querySelector('.ant-float-btn')?.getBoundingClientRect().width ?? 0,
    }),
  ))
  console.log('float-button progress', JSON.stringify(progressState))
  if (progressState.some(item => !item.progress || item.width < 40)) {
    throw new Error(`float-button progress ring is missing: ${JSON.stringify(progressState)}`)
  }
  await floatPanels.nth(10).screenshot({path: 'docs/build/float-button-progress.png'})

  const floatStyles = await floatPanels.nth(12).evaluate(panel => {
    const group = panel.querySelector('antdwc-float-button-group')
    return Array.from(group?.shadowRoot?.querySelectorAll('.ant-float-btn') ?? []).map(button => ({
      background: getComputedStyle(button).backgroundColor,
      border: getComputedStyle(button).border,
      radius: getComputedStyle(button).borderRadius,
    }))
  })
  console.log('float-button styles', JSON.stringify(floatStyles))
  if (!floatStyles[0]?.background.includes('23, 23, 23')
    || !floatStyles[1]?.border.includes('1px dashed rgb(217, 217, 217)')
    || floatStyles[1]?.radius !== '12px') {
    throw new Error(`float-button object/function styles are wrong: ${JSON.stringify(floatStyles)}`)
  }

  const floatSemantic = await floatPanels.nth(13).evaluate(panel => {
    const button = panel.querySelector('antdwc-float-button')
    const root = button?.shadowRoot?.querySelector('.float-button-semantic-root')
    const icon = button?.shadowRoot?.querySelector('.float-button-semantic-icon')
    const content = button?.shadowRoot?.querySelector('.float-button-semantic-content')
    return {
      root: root ? getComputedStyle(root).backgroundColor : '',
      icon: icon ? getComputedStyle(icon).backgroundColor : '',
      content: content ? getComputedStyle(content).color : '',
    }
  })
  const groupSemantic = await floatPanels.nth(14).evaluate(panel => {
    const group = panel.querySelector('antdwc-float-button-group')
    const item = group?.shadowRoot?.querySelector('.float-button-group-semantic-item')
    const trigger = group?.shadowRoot?.querySelector('.float-button-group-semantic-trigger')
    return {
      item: item ? getComputedStyle(item).backgroundColor : '',
      border: item ? getComputedStyle(item).border : '',
      trigger: trigger ? getComputedStyle(trigger).backgroundColor : '',
    }
  })
  console.log('float-button semantic', JSON.stringify({floatSemantic, groupSemantic}))
  if (!floatSemantic.root.includes('230, 244, 255') || !floatSemantic.icon.includes('186, 224, 255')
    || !floatSemantic.content.includes('9, 88, 217')
    || !groupSemantic.item.includes('246, 255, 237') || !groupSemantic.border.includes('dashed')
    || !groupSemantic.trigger.includes('23, 23, 23')) {
    throw new Error(`float-button semantic styles are wrong: ${JSON.stringify({floatSemantic, groupSemantic})}`)
  }

  const floatErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (floatErrors.length) throw new Error(`float-button demos do not parse:\n${floatErrors.join('\n')}`)
  const floatRunErrors = []
  for (let index = 0; index < floatCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) floatRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('float-button run', JSON.stringify({errors: floatRunErrors}))
  if (floatRunErrors.length) throw new Error(`float-button playground failed:\n${floatRunErrors.join('\n')}`)
  await floatPanels.first().screenshot({path: 'docs/build/float-button-basic.png'})
  await floatPanels.nth(5).screenshot({path: 'docs/build/float-button-group.png'})
  await floatPanels.nth(12).screenshot({path: 'docs/build/float-button-style.png'})
  await floatPanels.nth(14).screenshot({path: 'docs/build/float-button-semantic-group.png'})

  await page.goto(`${base}#/components/pagination`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(500)
  const paginationPanels = page.locator('antdwc-card.demo-panel')
  const paginationCount = await paginationPanels.count()
  const paginationState = {
    panels: paginationCount,
    hosts: await page.locator('antdwc-pagination').count(),
    styles: await page.evaluate(() => document.querySelectorAll('#root [style]').length),
  }
  console.log('pagination', JSON.stringify(paginationState))
  if (paginationState.panels !== 14 || paginationState.hosts !== 25 || paginationState.styles !== 0) {
    throw new Error(`pagination page state is wrong: ${JSON.stringify(paginationState)}`)
  }

  const paginationBasic = paginationPanels.first().locator('antdwc-pagination')
  await paginationBasic.locator('.ant-pagination-item-2').click()
  await page.waitForTimeout(200)
  const paginationActive = await paginationBasic.evaluate(host =>
    host.shadowRoot?.querySelector('.ant-pagination-item-active')?.textContent?.trim(),
  )
  console.log('pagination basic', JSON.stringify(paginationActive))
  if (paginationActive !== '2') throw new Error(`pagination basic did not switch page: ${paginationActive}`)

  const paginationControlled = paginationPanels.nth(7)
  await paginationControlled.locator('.ant-pagination-item-4').click()
  await page.waitForTimeout(200)
  const paginationControlledState = await paginationControlled.evaluate(panel => ({
    current: panel.querySelector('antdwc-pagination')?.current,
    label: panel.querySelector('.pagination-status')?.textContent?.trim(),
  }))
  console.log('pagination controlled', JSON.stringify(paginationControlledState))
  if (String(paginationControlledState.current) !== '4' || paginationControlledState.label !== 'current: 4') {
    throw new Error(`pagination controlled write-back is wrong: ${JSON.stringify(paginationControlledState)}`)
  }

  const paginationJump = paginationPanels.nth(4)
  const jumpInput = paginationJump.locator('antdwc-pagination').first().locator('.ant-pagination-options-quick-jumper input')
  await jumpInput.fill('5')
  await jumpInput.press('Enter')
  await page.waitForTimeout(250)
  const paginationJumpLabel = await paginationJump.locator('.pagination-status').textContent()
  console.log('pagination jump', JSON.stringify(paginationJumpLabel))
  if (!paginationJumpLabel?.includes('change: [5')) {
    throw new Error(`pagination quick jumper did not emit change: ${paginationJumpLabel}`)
  }

  const paginationCustom = paginationPanels.nth(11)
  const paginationCustomState = await paginationCustom.locator('antdwc-pagination').evaluate(host => ({
    sizeChanger: host.shadowRoot?.querySelector('.ant-pagination-options-size-changer')?.innerHTML ?? '',
    inputNumber: Boolean(host.shadowRoot?.querySelector('antdwc-input-number')),
  }))
  console.log('pagination components', JSON.stringify({inputNumber: paginationCustomState.inputNumber}))
  if (!paginationCustomState.inputNumber) throw new Error('pagination components.sizeChanger did not render a WC tag')

  const paginationStyles = await paginationPanels.nth(12).evaluate(panel => {
    const hosts = Array.from(panel.querySelectorAll('antdwc-pagination'))
    const item = (host, index) => host?.shadowRoot?.querySelector(`.ant-pagination-item-${index}`)
    return {
      round: item(hosts[0], 1) ? getComputedStyle(item(hosts[0], 1)).borderRadius : '',
      gray: item(hosts[1], 1) ? getComputedStyle(item(hosts[1], 1)).backgroundColor : '',
      margin: item(hosts[1], 1) ? getComputedStyle(item(hosts[1], 1)).marginInlineEnd : '',
    }
  })
  console.log('pagination styles', JSON.stringify(paginationStyles))
  if (paginationStyles.round !== '999px' || !paginationStyles.gray.includes('200, 200, 200')
    || paginationStyles.margin !== '4px') {
    throw new Error(`pagination object/function styles are wrong: ${JSON.stringify(paginationStyles)}`)
  }

  const paginationSemantic = await paginationPanels.nth(13).evaluate(panel => {
    const host = panel.querySelector('antdwc-pagination')
    const root = host?.shadowRoot?.querySelector('.pagination-semantic-root')
    const item = host?.shadowRoot?.querySelector('.pagination-semantic-item')
    return {
      root: root ? getComputedStyle(root).backgroundColor : '',
      border: root ? getComputedStyle(root).border : '',
      item: item ? getComputedStyle(item).backgroundColor : '',
    }
  })
  console.log('pagination semantic', JSON.stringify(paginationSemantic))
  if (!paginationSemantic.root.includes('230, 244, 255') || !paginationSemantic.border.includes('dashed')
    || !paginationSemantic.item.includes('246, 255, 237')) {
    throw new Error(`pagination semantic styles are wrong: ${JSON.stringify(paginationSemantic)}`)
  }

  const paginationErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (paginationErrors.length) throw new Error(`pagination demos do not parse:\n${paginationErrors.join('\n')}`)
  const paginationRunErrors = []
  for (let index = 0; index < paginationCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) paginationRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('pagination run', JSON.stringify({errors: paginationRunErrors}))
  if (paginationRunErrors.length) throw new Error(`pagination playground failed:\n${paginationRunErrors.join('\n')}`)
  await paginationPanels.first().screenshot({path: 'docs/build/pagination-basic.png'})
  await paginationPanels.nth(4).screenshot({path: 'docs/build/pagination-jump.png'})
  await paginationPanels.nth(9).screenshot({path: 'docs/build/pagination-all.png'})
  await paginationPanels.nth(13).screenshot({path: 'docs/build/pagination-semantic.png'})

  await page.goto(`${base}#/components/card`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(500)
  const cardPanels = page.locator('antdwc-card.demo-panel')
  const cardCount = await cardPanels.count()
  const cardState = await page.evaluate(() => ({
    cards: document.querySelectorAll('.demo-panel antdwc-card').length,
    metas: document.querySelectorAll('.demo-panel antdwc-card-meta').length,
    grids: document.querySelectorAll('.demo-panel antdwc-card-grid').length,
    styles: document.querySelectorAll('#root [style]').length,
  }))
  console.log('card', JSON.stringify({panels: cardCount, ...cardState}))
  if (cardCount !== 14 || cardState.cards !== 24 || cardState.metas !== 7
    || cardState.grids !== 7 || cardState.styles !== 0) {
    throw new Error(`card page state is wrong: ${JSON.stringify({panels: cardCount, ...cardState})}`)
  }

  const cardLoading = cardPanels.nth(5).locator('antdwc-card').first()
  await cardPanels.nth(5).getByRole('switch').click()
  await page.waitForTimeout(400)
  const cardLoadingState = await cardLoading.evaluate(host => ({
    loading: host.loading,
    skeleton: Boolean(host.shadowRoot?.querySelector('.ant-skeleton')),
    title: host.querySelector('antdwc-card-meta')?.shadowRoot
      ?.querySelector('.ant-card-meta-title')?.textContent,
  }))
  console.log('card loading', JSON.stringify(cardLoadingState))
  if (cardLoadingState.loading !== false || cardLoadingState.skeleton || cardLoadingState.title !== 'Card title') {
    throw new Error(`card loading did not reveal content: ${JSON.stringify(cardLoadingState)}`)
  }

  const cardTabs = cardPanels.nth(8)
  await cardTabs.getByText('tab2', {exact: true}).click()
  await page.waitForTimeout(300)
  const cardTabState = await cardTabs.evaluate(panel => ({
    key: panel.querySelector('antdwc-card')?.activeTabKey,
    content: panel.innerText.includes('content2'),
  }))
  console.log('card tabs', JSON.stringify(cardTabState))
  if (cardTabState.key !== 'tab2' || !cardTabState.content) {
    throw new Error(`card tabChange did not sync content: ${JSON.stringify(cardTabState)}`)
  }

  const cardNoBody = await cardPanels.nth(11).evaluate(panel => {
    const host = panel.querySelector('antdwc-card')
    return {
      body: Boolean(host?.shadowRoot?.querySelector('.ant-card-body')),
      actions: host?.shadowRoot?.querySelectorAll('.ant-card-actions li').length ?? 0,
    }
  })
  console.log('card no-body', JSON.stringify(cardNoBody))
  if (cardNoBody.body || cardNoBody.actions !== 2) {
    throw new Error(`card no-body demo is wrong: ${JSON.stringify(cardNoBody)}`)
  }

  const cardGrid = await cardPanels.nth(6).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-card-grid')).map(grid => ({
      width: Math.round(grid.getBoundingClientRect().width),
      row: Math.round(grid.getBoundingClientRect().y),
    })))
  console.log('card grid', JSON.stringify(cardGrid))
  if (cardGrid.length !== 7 || new Set(cardGrid.map(item => item.row)).size !== 2
    || cardGrid.some(item => item.width < 180)) {
    throw new Error(`card grid cells are not four per row: ${JSON.stringify(cardGrid)}`)
  }

  const cardMetaState = await cardPanels.nth(9).evaluate(panel => {
    const meta = panel.querySelector('antdwc-card-meta')
    const root = meta?.shadowRoot?.querySelector('.ant-card-meta')
    return {
      display: root ? getComputedStyle(root).display : '',
      title: root?.querySelector('.ant-card-meta-title')?.textContent,
    }
  })
  console.log('card meta', JSON.stringify(cardMetaState))
  if (cardMetaState.display !== 'flex' || cardMetaState.title !== 'Card title') {
    throw new Error(`card meta standalone layout is wrong: ${JSON.stringify(cardMetaState)}`)
  }

  const cardStyleState = await cardPanels.nth(10).evaluate(panel => {
    const hosts = Array.from(panel.querySelectorAll('antdwc-card'))
    const root = (host) => host.shadowRoot?.querySelector('.ant-card')
    return {
      rounded: root(hosts[0]) ? getComputedStyle(root(hosts[0])).borderRadius : '',
      purple: root(hosts[1]) ? getComputedStyle(root(hosts[1])).borderColor : '',
      metaTitle: hosts[1]?.querySelector('antdwc-card-meta')?.shadowRoot
        ?.querySelector('.ant-card-meta-title')
        ? getComputedStyle(hosts[1].querySelector('antdwc-card-meta').shadowRoot.querySelector('.ant-card-meta-title')).color
        : '',
    }
  })
  console.log('card styles', JSON.stringify(cardStyleState))
  if (cardStyleState.rounded !== '8px' || !cardStyleState.purple.includes('105, 111, 199')
    || !cardStyleState.metaTitle.includes('167, 170, 225')) {
    throw new Error(`card object/function styles are wrong: ${JSON.stringify(cardStyleState)}`)
  }

  const cardSemantic = await cardPanels.nth(13).evaluate(panel => {
    const root = panel.querySelector('antdwc-card')?.shadowRoot
    const style = (selector) => {
      const node = root?.querySelector(selector)
      return node ? getComputedStyle(node).backgroundColor : ''
    }
    const card = root?.querySelector('.ant-card')
    return {
      border: card ? getComputedStyle(card).border : '',
      header: style('.ant-card-head'),
      body: style('.ant-card-body'),
      actions: style('.ant-card-actions'),
    }
  })
  console.log('card semantic', JSON.stringify(cardSemantic))
  if (!cardSemantic.border.includes('dashed') || !cardSemantic.header.includes('230, 244, 255')
    || !cardSemantic.body.includes('246, 255, 237') || !cardSemantic.actions.includes('249, 240, 255')) {
    throw new Error(`card semantic styles are wrong: ${JSON.stringify(cardSemantic)}`)
  }

  const cardErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (cardErrors.length) throw new Error(`card demos do not parse:\n${cardErrors.join('\n')}`)
  const cardRunErrors = []
  for (let index = 0; index < cardCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) cardRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('card run', JSON.stringify({errors: cardRunErrors}))
  if (cardRunErrors.length) throw new Error(`card playground failed:\n${cardRunErrors.join('\n')}`)
  await cardPanels.first().screenshot({path: 'docs/build/card-basic.png'})
  await cardPanels.nth(5).screenshot({path: 'docs/build/card-loading.png'})
  await cardPanels.nth(8).screenshot({path: 'docs/build/card-tabs.png'})
  await cardPanels.nth(11).screenshot({path: 'docs/build/card-no-body.png'})
  await cardPanels.nth(13).screenshot({path: 'docs/build/card-semantic.png'})

  await page.goto(`${base}#/components/auto-complete`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(500)
  const autoPanels = page.locator('antdwc-card.demo-panel')
  const autoCount = await autoPanels.count()
  const autoState = await page.evaluate(() => ({
    autos: document.querySelectorAll('.demo-panel antdwc-auto-complete').length,
    styles: document.querySelectorAll('#root [style]').length,
  }))
  console.log('auto-complete', JSON.stringify({panels: autoCount, ...autoState}))
  if (autoCount !== 15 || autoState.autos !== 24 || autoState.styles !== 0) {
    throw new Error(`auto-complete page state is wrong: ${JSON.stringify({panels: autoCount, ...autoState})}`)
  }

  const autoBasic = autoPanels.first().locator('antdwc-auto-complete').first()
  await autoBasic.locator('input[role="combobox"]').fill('a')
  await page.waitForTimeout(250)
  const autoBasicState = await autoBasic.evaluate(host => ({
    options: host.options?.length,
    labels: Array.from(host.shadowRoot?.querySelectorAll('.ant-select-item-option-content') ?? []).map(node => node.textContent),
  }))
  console.log('auto-complete basic', JSON.stringify(autoBasicState))
  if (autoBasicState.options !== 3 || autoBasicState.labels.join(',') !== 'a,aa,aaa') {
    throw new Error(`auto-complete basic search is wrong: ${JSON.stringify(autoBasicState)}`)
  }

  const autoOptions = autoPanels.nth(1).locator('antdwc-auto-complete')
  await autoOptions.locator('input[role="combobox"]').fill('abc')
  await page.waitForTimeout(250)
  const autoOptionState = await autoOptions.evaluate(host => ({
    options: host.options?.length,
    first: host.options?.[0],
  }))
  console.log('auto-complete options', JSON.stringify(autoOptionState))
  if (autoOptionState.options !== 3 || autoOptionState.first?.label !== 'abc@gmail.com') {
    throw new Error(`auto-complete custom option labels are wrong: ${JSON.stringify(autoOptionState)}`)
  }

  const autoCustom = autoPanels.nth(2).locator('antdwc-auto-complete')
  await autoCustom.locator('textarea[role="combobox"]').fill('a')
  await page.waitForTimeout(250)
  const autoCustomState = await autoCustom.evaluate(host => ({
    options: host.options?.length,
    value: host.shadowRoot?.querySelector('textarea[role="combobox"]')?.value,
    sources: host.querySelectorAll('antdwc-textarea').length,
  }))
  console.log('auto-complete custom', JSON.stringify(autoCustomState))
  if (autoCustomState.options !== 3 || autoCustomState.value !== 'a' || autoCustomState.sources !== 1) {
    throw new Error(`auto-complete custom textarea is not cloned as a real input: ${JSON.stringify(autoCustomState)}`)
  }

  const autoCase = autoPanels.nth(3).locator('antdwc-auto-complete')
  await autoCase.locator('input[role="combobox"]').fill('b')
  await page.waitForTimeout(250)
  const autoCaseState = await autoCase.evaluate(host => ({
    options: host.options?.length,
    labels: Array.from(host.shadowRoot?.querySelectorAll('.ant-select-item-option-content') ?? []).map(node => node.textContent),
  }))
  console.log('auto-complete non-case', JSON.stringify(autoCaseState))
  if (autoCaseState.labels.length !== 1 || autoCaseState.labels[0] !== 'Burns Bay Road') {
    throw new Error(`auto-complete non-case filter is wrong: ${JSON.stringify(autoCaseState)}`)
  }

  const autoCertain = autoPanels.nth(4).locator('antdwc-auto-complete')
  await autoCertain.locator('input[role="combobox"]').click()
  await page.waitForTimeout(250)
  const autoCertainState = await autoCertain.evaluate(host => ({
    groups: host.shadowRoot?.querySelectorAll('.ant-select-item-group').length,
    items: host.shadowRoot?.querySelectorAll('.ant-select-item-option').length,
  }))
  console.log('auto-complete certain', JSON.stringify(autoCertainState))
  if (autoCertainState.groups !== 3 || autoCertainState.items !== 5) {
    throw new Error(`auto-complete grouped options are wrong: ${JSON.stringify(autoCertainState)}`)
  }

  const autoStatus = await autoPanels.nth(6).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-auto-complete')).map(host =>
      host.shadowRoot?.querySelector('.ant-select')?.className ?? ''))
  console.log('auto-complete status', JSON.stringify(autoStatus))
  if (!autoStatus[0]?.includes('ant-select-status-error') || !autoStatus[1]?.includes('ant-select-status-warning')) {
    throw new Error(`auto-complete status classes are wrong: ${JSON.stringify(autoStatus)}`)
  }

  const autoVariants = await autoPanels.nth(7).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-auto-complete')).map(host =>
      host.shadowRoot?.querySelector('.ant-select')?.className ?? ''))
  console.log('auto-complete variant', JSON.stringify(autoVariants))
  if (!autoVariants[0]?.includes('ant-select-outlined') || !autoVariants[1]?.includes('ant-select-filled')
    || !autoVariants[2]?.includes('ant-select-borderless') || !autoVariants[3]?.includes('ant-select-underlined')) {
    throw new Error(`auto-complete variants are wrong: ${JSON.stringify(autoVariants)}`)
  }

  const autoAllowSecond = autoPanels.nth(8).locator('antdwc-auto-complete').nth(1)
  await autoAllowSecond.locator('.ant-select').hover()
  await page.waitForTimeout(150)
  const autoClearIcon = await autoAllowSecond.evaluate(host =>
    host.shadowRoot?.querySelector('.ant-select-clear')?.textContent)
  console.log('auto-complete allowClear', JSON.stringify(autoClearIcon))
  if (autoClearIcon !== '⊗') throw new Error(`auto-complete custom clear icon is wrong: ${autoClearIcon}`)

  const autoStyleHosts = autoPanels.nth(9).locator('antdwc-auto-complete')
  for (let index = 0; index < 2; index += 1) {
    await autoStyleHosts.nth(index).locator('input[role="combobox"]').click()
    await page.waitForTimeout(200)
    const popup = await autoStyleHosts.nth(index).evaluate(host => {
      const root = host.shadowRoot?.querySelector('.ant-select-dropdown')
      const list = host.shadowRoot?.querySelector('.ant-select-dropdown-list')
      const item = host.shadowRoot?.querySelector('.ant-select-item-option-content')
      return {
        border: root ? getComputedStyle(root).border : '',
        list: list ? getComputedStyle(list).backgroundColor : '',
        item: item ? getComputedStyle(item).color : '',
      }
    })
    console.log('auto-complete style', index, JSON.stringify(popup))
    if (!popup.border.includes('24, 144, 255') || !popup.list.includes('240, 240, 240') || !popup.item.includes('39, 39, 39')) {
      throw new Error(`auto-complete popup styles are wrong: ${JSON.stringify(popup)}`)
    }
  }

  const autoCustomClearState = await autoPanels.nth(10).evaluate(panel => {
    const hosts = Array.from(panel.querySelectorAll('antdwc-auto-complete'))
    const values = hosts.map(host => {
      const root = host.shadowRoot
      return root?.querySelector('input[role="combobox"]')?.value
        ?? root?.querySelector('textarea[role="combobox"]')?.value
        ?? ''
    })
    const clears = hosts.reduce(
      (total, host) => total + (host.shadowRoot?.querySelectorAll('.ant-select-clear').length ?? 0),
      0,
    )
    return { values, clears }
  })
  console.log('auto-complete custom clear', JSON.stringify(autoCustomClearState))
  if (autoCustomClearState.values.length !== 2
    || autoCustomClearState.values.some(value => value !== 'Burnaby')
    || autoCustomClearState.clears < 2) {
    throw new Error(`auto-complete custom clear inputs are wrong: ${JSON.stringify(autoCustomClearState)}`)
  }

  const autoDisabled = await autoPanels.nth(11).evaluate(panel => ({
    input: panel.querySelector('antdwc-input')?.disabled,
    auto: panel.querySelector('antdwc-auto-complete')?.disabled,
    select: panel.querySelector('antdwc-select')?.disabled,
  }))
  console.log('auto-complete disabled', JSON.stringify(autoDisabled))
  if (autoDisabled.input !== true || autoDisabled.auto !== true || autoDisabled.select !== true) {
    throw new Error(`auto-complete disabled controls are wrong: ${JSON.stringify(autoDisabled)}`)
  }

  const autoFilled = await autoPanels.nth(12).evaluate(panel => ({
    items: panel.querySelectorAll('antdwc-form-item').length,
    autoVariant: panel.querySelector('antdwc-auto-complete')?.variant,
    textareaVariant: panel.querySelector('antdwc-textarea')?.variant,
    selectClass: panel.querySelector('antdwc-auto-complete')?.shadowRoot?.querySelector('.ant-select')?.className,
  }))
  console.log('auto-complete filled', JSON.stringify(autoFilled))
  if (autoFilled.items !== 2 || autoFilled.autoVariant !== 'filled' || autoFilled.textareaVariant !== 'filled'
    || !autoFilled.selectClass?.includes('ant-select-filled')) {
    throw new Error(`auto-complete filled form is wrong: ${JSON.stringify(autoFilled)}`)
  }

  const autoDisabledForm = await autoPanels.nth(13).evaluate(panel => {
    const inputs = Array.from(panel.querySelectorAll('antdwc-auto-complete'))
    return {
      autos: inputs.length,
      disabled: inputs.map(host => host.disabled),
      className: inputs[0]?.shadowRoot?.querySelector('.ant-select')?.className,
      background: inputs[0]?.shadowRoot?.querySelector('.ant-select') ?
        getComputedStyle(inputs[0].shadowRoot.querySelector('.ant-select')).backgroundColor : '',
    }
  })
  console.log('auto-complete disabled form', JSON.stringify(autoDisabledForm))
  if (autoDisabledForm.autos !== 2 || autoDisabledForm.disabled.some(value => value !== true)
    || !autoDisabledForm.className?.includes('ant-select-disabled')
    || !autoDisabledForm.background.includes('0.04')) {
    throw new Error(`auto-complete disabled form is wrong: ${JSON.stringify(autoDisabledForm)}`)
  }

  const autoSemantic = await autoPanels.nth(14).locator('antdwc-auto-complete').evaluate(host => {
    const root = host.shadowRoot
    const style = (selector, prop) => {
      const node = root?.querySelector(selector)
      return node ? getComputedStyle(node)[prop] : ''
    }
    return {
      root: style('.ant-select', 'backgroundColor'),
      prefix: style('.ant-select-prefix', 'color'),
      input: style('.ant-select-input', 'backgroundColor'),
      content: style('.ant-select-content', 'color'),
      clear: style('.ant-select-clear', 'color'),
      dropdown: style('.ant-select-dropdown', 'border'),
      list: style('.ant-select-dropdown-list', 'backgroundColor'),
      item: style('.ant-select-item-option-content', 'color'),
    }
  })
  console.log('auto-complete semantic', JSON.stringify(autoSemantic))
  if (!autoSemantic.root.includes('230, 244, 255') || !autoSemantic.prefix.includes('9, 88, 217')
    || !autoSemantic.input.includes('246, 255, 237') || !autoSemantic.content.includes('167, 170, 225')
    || !autoSemantic.clear.includes('249, 240, 255') || !autoSemantic.dropdown.includes('dashed')
    || !autoSemantic.list.includes('249, 240, 255') || !autoSemantic.item.includes('167, 170, 225')) {
    throw new Error(`auto-complete semantic styles are wrong: ${JSON.stringify(autoSemantic)}`)
  }

  const autoErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (autoErrors.length) throw new Error(`auto-complete demos do not parse:\n${autoErrors.join('\n')}`)
  const autoRunErrors = []
  for (let index = 0; index < autoCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) autoRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('auto-complete run', JSON.stringify({errors: autoRunErrors}))
  if (autoRunErrors.length) throw new Error(`auto-complete playground failed:\n${autoRunErrors.join('\n')}`)
  await autoPanels.first().screenshot({path: 'docs/build/auto-complete-basic.png'})
  await autoPanels.nth(2).screenshot({path: 'docs/build/auto-complete-custom.png'})
  await autoPanels.nth(8).screenshot({path: 'docs/build/auto-complete-allow-clear.png'})
  await autoPanels.nth(14).screenshot({path: 'docs/build/auto-complete-semantic.png'})

  await page.goto(`${base}#/components/calendar`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(700)
  const calendarPanels = page.locator('antdwc-card.demo-panel')
  const calendarCount = await calendarPanels.count()
  const calendarState = await page.evaluate(() => ({
    calendars: document.querySelectorAll('.demo-panel antdwc-calendar').length,
    styles: document.querySelectorAll('#root [style]').length,
  }))
  console.log('calendar', JSON.stringify({panels: calendarCount, ...calendarState}))
  if (calendarCount !== 9 || calendarState.calendars !== 11 || calendarState.styles !== 0) {
    throw new Error(`calendar page state is wrong: ${JSON.stringify({panels: calendarCount, ...calendarState})}`)
  }

  const basicCalendar = calendarPanels.nth(0).locator('antdwc-calendar')
  await basicCalendar.locator('.ant-picker-cell').nth(10).click()
  await page.waitForTimeout(200)
  const basicCalendarState = await basicCalendar.evaluate(host => ({
    full: host.shadowRoot?.querySelector('.ant-picker-calendar')?.className.includes('ant-picker-calendar-full'),
    value: host.value?.format('YYYY-MM-DD'),
    selected: host.shadowRoot?.querySelector('.ant-picker-cell-selected')?.getAttribute('title'),
  }))
  console.log('calendar basic', JSON.stringify(basicCalendarState))
  if (!basicCalendarState.full || !basicCalendarState.value || basicCalendarState.value !== basicCalendarState.selected) {
    throw new Error(`calendar basic controlled value is wrong: ${JSON.stringify(basicCalendarState)}`)
  }

  const noticeCalendarState = await calendarPanels.nth(1).evaluate(panel => {
    const root = panel.querySelector('antdwc-calendar')?.shadowRoot
    const cells = Array.from(root?.querySelectorAll('.ant-picker-cell-in-view') ?? [])
    const eventCount = day => {
      const cell = cells.find(node => Number(node.querySelector('.ant-picker-calendar-date-value')?.textContent?.trim()) === day)
      return cell?.querySelectorAll('.ant-picker-calendar-date-content li').length ?? 0
    }
    return {eight: eventCount(8), ten: eventCount(10), fifteen: eventCount(15)}
  })
  console.log('calendar notice', JSON.stringify(noticeCalendarState))
  if (noticeCalendarState.eight !== 2 || noticeCalendarState.ten !== 3 || noticeCalendarState.fifteen !== 6) {
    throw new Error(`calendar notice cell render is wrong: ${JSON.stringify(noticeCalendarState)}`)
  }

  const cardCalendarState = await calendarPanels.nth(2).evaluate(panel => {
    const root = panel.querySelector('antdwc-calendar')?.shadowRoot?.querySelector('.ant-picker-calendar')
    return root ? {
      mini: root.className.includes('ant-picker-calendar-mini'),
      width: getComputedStyle(root).width,
      radius: getComputedStyle(root).borderRadius,
    } : null
  })
  console.log('calendar card', JSON.stringify(cardCalendarState))
  if (!cardCalendarState?.mini || cardCalendarState.width !== '300px' || cardCalendarState.radius !== '8px') {
    throw new Error(`calendar card mode is wrong: ${JSON.stringify(cardCalendarState)}`)
  }

  const selectCalendar = calendarPanels.nth(3).locator('antdwc-calendar')
  await selectCalendar.locator('[title="2017-01-11"]').click()
  await page.waitForTimeout(200)
  const selectCalendarState = await calendarPanels.nth(3).evaluate(panel => {
    const calendar = panel.querySelector('antdwc-calendar')
    const alert = panel.querySelector('antdwc-alert')
    return {
      selected: calendar?.shadowRoot?.querySelector('.ant-picker-cell-selected')?.getAttribute('title'),
      value: calendar?.value?.format('YYYY-MM-DD'),
      alert: alert?.querySelector('span[slot="title"]')?.textContent,
    }
  })
  console.log('calendar select', JSON.stringify(selectCalendarState))
  if (selectCalendarState.selected !== '2017-01-11' || selectCalendarState.value !== '2017-01-11'
    || selectCalendarState.alert !== 'You selected date: 2017-01-11') {
    throw new Error(`calendar select event is wrong: ${JSON.stringify(selectCalendarState)}`)
  }

  const lunarCalendar = calendarPanels.nth(4).locator('antdwc-calendar')
  const lunarBaseState = await lunarCalendar.evaluate(host => {
    const root = host.shadowRoot
    const calendar = root?.querySelector('.ant-picker-calendar')
    return {
      width: calendar ? getComputedStyle(calendar).width : '',
      radius: calendar ? getComputedStyle(calendar).borderRadius : '',
      selects: root?.querySelectorAll('select').length,
      radios: root?.querySelectorAll('input[type="radio"]').length,
      cells: root?.querySelectorAll('.ant-picker-cell').length,
      lunar: root?.querySelector('.ant-picker-cell')?.textContent?.trim(),
    }
  })
  console.log('calendar lunar', JSON.stringify(lunarBaseState))
  if (lunarBaseState.width !== '450px' || lunarBaseState.radius !== '4px'
    || lunarBaseState.selects !== 2 || lunarBaseState.radios !== 2
    || lunarBaseState.cells !== 42 || !lunarBaseState.lunar) {
    throw new Error(`calendar lunar demo is wrong: ${JSON.stringify(lunarBaseState)}`)
  }
  await lunarCalendar.locator('input[type="radio"]').nth(1).click()
  await page.waitForTimeout(250)
  const lunarYearState = await lunarCalendar.evaluate(host => ({
    cells: host.shadowRoot?.querySelectorAll('.ant-picker-cell').length,
    checked: Array.from(host.shadowRoot?.querySelectorAll('input[type="radio"]') ?? []).filter(input => input.checked).length,
  }))
  console.log('calendar lunar year', JSON.stringify(lunarYearState))
  if (lunarYearState.cells !== 12 || lunarYearState.checked !== 1) {
    throw new Error(`calendar lunar year mode is wrong: ${JSON.stringify(lunarYearState)}`)
  }

  const weekCalendarState = await calendarPanels.nth(5).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-calendar')).map(host => {
      const root = host.shadowRoot
      return {
        full: root?.querySelector('.ant-picker-calendar')?.className.includes('ant-picker-calendar-full'),
        weekPanel: Boolean(root?.querySelector('.ant-picker-date-panel-show-week')),
        weekCells: root?.querySelectorAll('.ant-picker-cell-week').length,
        weekText: root?.querySelector('.ant-picker-cell-week .ant-picker-cell-inner')?.textContent?.trim(),
      }
    }))
  console.log('calendar week', JSON.stringify(weekCalendarState))
  if (weekCalendarState.length !== 2 || weekCalendarState.some(item => !item.weekPanel || item.weekCells !== 6 || !/^\d+$/.test(item.weekText ?? ''))) {
    throw new Error(`calendar week columns are wrong: ${JSON.stringify(weekCalendarState)}`)
  }

  const customHeaderCalendar = calendarPanels.nth(6).locator('antdwc-calendar')
  const customHeaderState = await customHeaderCalendar.evaluate(host => ({
    heading: host.shadowRoot?.querySelector('h4')?.textContent,
    selects: host.shadowRoot?.querySelectorAll('select').length,
    radios: host.shadowRoot?.querySelectorAll('input[type="radio"]').length,
    checked: Array.from(host.shadowRoot?.querySelectorAll('input[type="radio"]') ?? []).filter(input => input.checked).length,
  }))
  console.log('calendar customize-header', JSON.stringify(customHeaderState))
  if (customHeaderState.heading !== 'Custom header' || customHeaderState.selects !== 2
    || customHeaderState.radios !== 2 || customHeaderState.checked !== 1) {
    throw new Error(`calendar custom header is wrong: ${JSON.stringify(customHeaderState)}`)
  }
  const customYear = customHeaderCalendar.locator('select').first()
  const currentYear = await customYear.inputValue()
  const years = await customYear.locator('option').allTextContents()
  const nextYear = years.find(year => year !== currentYear)
  if (!nextYear) throw new Error('calendar custom header has no alternate year')
  await customYear.selectOption(nextYear)
  await page.waitForTimeout(250)
  const customYearState = await customHeaderCalendar.evaluate(host => ({
    first: host.shadowRoot?.querySelector('.ant-picker-cell-in-view')?.getAttribute('title'),
    heading: host.shadowRoot?.querySelector('h4')?.textContent,
  }))
  console.log('calendar customize-header year', JSON.stringify({nextYear, ...customYearState}))
  if (!customYearState.first?.startsWith(nextYear) || customYearState.heading !== 'Custom header') {
    throw new Error(`calendar custom header year switch is wrong: ${JSON.stringify({nextYear, ...customYearState})}`)
  }

  const styleCalendarState = await calendarPanels.nth(7).evaluate(panel =>
    Array.from(panel.querySelectorAll('antdwc-calendar')).map(host => {
      const root = host.shadowRoot?.querySelector('.ant-picker-calendar')
      return root ? {
        classed: root.className.includes('custom-calendar-root'),
        width: getComputedStyle(root).width,
        radius: getComputedStyle(root).borderRadius,
        border: getComputedStyle(root).border,
        background: getComputedStyle(root).backgroundColor,
      } : null
    }))
  console.log('calendar style-class', JSON.stringify(styleCalendarState))
  if (styleCalendarState.length !== 2 || styleCalendarState.some(item => !item?.classed)
    || styleCalendarState[0]?.width !== '600px' || styleCalendarState[0]?.radius !== '8px'
    || !styleCalendarState[0]?.background.includes('230, 244, 255')
    || !styleCalendarState[1]?.border.includes('2px') || !styleCalendarState[1]?.border.includes('189, 227, 195')
    || !styleCalendarState[1]?.background.includes('189, 227, 195')) {
    throw new Error(`calendar style-class is wrong: ${JSON.stringify(styleCalendarState)}`)
  }

  const semanticCalendarState = await calendarPanels.nth(8).evaluate(panel => {
    const root = panel.querySelector('antdwc-calendar')?.shadowRoot
    const style = (selector, prop) => {
      const node = root?.querySelector(selector)
      return node ? getComputedStyle(node)[prop] : ''
    }
    return {
      classes: ['calendar-semantic-root', 'calendar-semantic-header', 'calendar-semantic-body',
        'calendar-semantic-content', 'calendar-semantic-item', 'calendar-semantic-item-content'].map(name =>
        Boolean(root?.querySelector(`.${name}`))),
      root: style('.ant-picker-calendar', 'backgroundColor'),
      header: style('.ant-picker-calendar-header', 'backgroundColor'),
      body: style('.ant-picker-body', 'backgroundColor'),
      content: style('.ant-picker-content', 'backgroundColor'),
      item: style('.ant-picker-cell', 'border'),
      itemContent: style('.ant-picker-calendar-date-content', 'color'),
    }
  })
  console.log('calendar semantic', JSON.stringify(semanticCalendarState))
  if (semanticCalendarState.classes.some(value => !value)
    || !semanticCalendarState.root.includes('230, 244, 255')
    || !semanticCalendarState.header.includes('246, 255, 237')
    || !semanticCalendarState.body.includes('249, 240, 255')
    || !semanticCalendarState.content.includes('255, 247, 230')
    || !semanticCalendarState.item.includes('dashed')
    || !semanticCalendarState.itemContent.includes('167, 170, 225')) {
    throw new Error(`calendar semantic styles are wrong: ${JSON.stringify(semanticCalendarState)}`)
  }

  const calendarErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }))
  if (calendarErrors.length) throw new Error(`calendar demos do not parse:\n${calendarErrors.join('\n')}`)
  const calendarRunErrors = []
  for (let index = 0; index < calendarCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(150)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) calendarRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('calendar run', JSON.stringify({errors: calendarRunErrors}))
  if (calendarRunErrors.length) throw new Error(`calendar playground failed:\n${calendarRunErrors.join('\n')}`)
  await calendarPanels.nth(0).screenshot({path: 'docs/build/calendar-basic.png'})
  await calendarPanels.nth(1).screenshot({path: 'docs/build/calendar-notice.png'})
  await calendarPanels.nth(4).screenshot({path: 'docs/build/calendar-lunar.png'})
  await calendarPanels.nth(5).screenshot({path: 'docs/build/calendar-week.png'})
  await calendarPanels.nth(7).screenshot({path: 'docs/build/calendar-style-class.png'})
  await calendarPanels.nth(8).screenshot({path: 'docs/build/calendar-semantic.png'})

  await page.goto(`${base}#/components/segmented`, {waitUntil: 'networkidle'})
  await page.waitForFunction(() => location.hash.includes('/components/segmented')
    && document.querySelectorAll('antdwc-card.demo-panel').length === 13)
  await page.waitForTimeout(400)
  const segmentedPanels = page.locator('antdwc-card.demo-panel')
  const segmentedCount = await segmentedPanels.count()
  const segmented = await page.evaluate(() => {
    const hosts = [...document.querySelectorAll('antdwc-segmented')]
    return {
      demos: document.querySelectorAll('antdwc-card.demo-panel').length,
      styles: document.querySelectorAll('#root [style]').length,
      instances: hosts.length,
      shapes: hosts.map(host => {
        const root = host.shadowRoot?.querySelector('.ant-segmented')
        const items = [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])]
        return {
          root: root?.className,
          items: items.length,
          labels: items.map(item => item.textContent?.trim()),
          avatars: host.shadowRoot?.querySelectorAll('antdwc-avatar').length,
        }
      }),
      errors: [...document.querySelectorAll('.demo-code-editor')].flatMap(editor => {
        try {
          new Function('create', 'slot', editor.value)
          return []
        } catch (error) {
          return [String(error)]
        }
      }),
    }
  })
  console.log('segmented', JSON.stringify({
    demos: segmented.demos,
    styles: segmented.styles,
    instances: segmented.instances,
  }))
  if (segmented.demos !== 13) throw new Error(`expected 13 segmented demos, got ${segmented.demos}`)
  if (segmented.styles) throw new Error(`segmented demos leave light-DOM inline styles: ${segmented.styles}`)
  if (segmented.instances !== 21) throw new Error(`expected 21 segmented instances, got ${segmented.instances}`)
  if (segmented.errors.length) throw new Error(`segmented demos do not parse:\n${segmented.errors.join('\n')}`)

  const segmentedHosts = page.locator('antdwc-segmented')
  await segmentedHosts.nth(0).locator('.ant-segmented-item').nth(1).click()
  await page.waitForTimeout(200)
  const basicSegmentedState = await segmentedHosts.nth(0).evaluate(host => ({
    value: host.value,
    selected: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])]
      .find(item => item.querySelector('input[type=radio]')?.checked)?.textContent?.trim(),
  }))
  console.log('segmented basic', JSON.stringify(basicSegmentedState))
  if (basicSegmentedState.value !== 'Weekly' || basicSegmentedState.selected !== 'Weekly') {
    throw new Error(`segmented basic selection is wrong: ${JSON.stringify(basicSegmentedState)}`)
  }

  const verticalSegmentedState = await segmentedHosts.nth(1).evaluate(host => ({
    vertical: host.shadowRoot?.querySelector('.ant-segmented')?.className.includes('ant-segmented-vertical'),
    items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
    labels: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])].map(item => item.textContent?.trim()),
  }))
  console.log('segmented vertical', JSON.stringify(verticalSegmentedState))
  if (!verticalSegmentedState.vertical || verticalSegmentedState.items !== 2
    || verticalSegmentedState.labels.join('|') !== '▤|▦') {
    throw new Error(`segmented vertical is wrong: ${JSON.stringify(verticalSegmentedState)}`)
  }

  const blockSegmentedState = await segmentedHosts.nth(2).evaluate(host => ({
    block: host.shadowRoot?.querySelector('.ant-segmented')?.className.includes('ant-segmented-block'),
    items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
    long: host.shadowRoot?.querySelector('.ant-segmented-item:last-child')?.textContent?.trim(),
  }))
  console.log('segmented block', JSON.stringify(blockSegmentedState))
  if (!blockSegmentedState.block || blockSegmentedState.items !== 3
    || blockSegmentedState.long !== 'longtext-longtext-longtext-longtext') {
    throw new Error(`segmented block is wrong: ${JSON.stringify(blockSegmentedState)}`)
  }

  await segmentedHosts.nth(3).locator('.ant-segmented-item').nth(2).click()
  await page.waitForTimeout(200)
  const shapeSegmentedState = await segmentedHosts.nth(4).evaluate(host => ({
    size: host.size,
    root: host.shadowRoot?.querySelector('.ant-segmented')?.className,
    selected: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])]
      .find(item => item.querySelector('input[type=radio]')?.checked)?.textContent?.trim(),
  }))
  console.log('segmented shape', JSON.stringify(shapeSegmentedState))
  if (shapeSegmentedState.size !== 'large' || !shapeSegmentedState.root?.includes('ant-segmented-lg')
    || !shapeSegmentedState.root?.includes('ant-segmented-shape-round')) {
    throw new Error(`segmented shape size control is wrong: ${JSON.stringify(shapeSegmentedState)}`)
  }

  const customSegmentedState = await segmentedHosts.nth(5).evaluate(host => ({
    items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
    avatars: host.shadowRoot?.querySelectorAll('antdwc-avatar').length,
    labels: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])].map(item => item.textContent?.trim()),
  }))
  console.log('segmented custom', JSON.stringify(customSegmentedState))
  if (customSegmentedState.items !== 3 || customSegmentedState.avatars !== 3) {
    throw new Error(`segmented custom labels are wrong: ${JSON.stringify(customSegmentedState)}`)
  }
  await segmentedHosts.nth(6).locator('.ant-segmented-item').nth(1).click()
  await page.waitForTimeout(200)
  const seasonSegmentedState = await segmentedHosts.nth(6).evaluate(host => ({
    value: host.value,
    selected: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])]
      .find(item => item.querySelector('input[type=radio]')?.checked)?.textContent?.trim(),
  }))
  console.log('segmented custom season', JSON.stringify(seasonSegmentedState))
  if (seasonSegmentedState.value !== 'summer' || seasonSegmentedState.selected !== 'SummerApr-Jun') {
    throw new Error(`segmented custom season is wrong: ${JSON.stringify(seasonSegmentedState)}`)
  }

  const segDynamicPanel = segmentedPanels.nth(5)
  await segDynamicPanel.locator('antdwc-button').filter({hasText: 'Load More'}).click()
  await page.waitForTimeout(250)
  const dynamicSegmentedState = await segmentedHosts.nth(7).evaluate(host => ({
    items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
    labels: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])].map(item => item.textContent?.trim()),
  }))
  const loadDisabled = await segDynamicPanel.locator('antdwc-button').filter({hasText: 'Load More'}).evaluate(host => host.disabled)
  console.log('segmented dynamic', JSON.stringify({...dynamicSegmentedState, loadDisabled}))
  if (dynamicSegmentedState.items !== 5 || dynamicSegmentedState.labels.at(-1) !== 'Yearly' || !loadDisabled) {
    throw new Error(`segmented dynamic load is wrong: ${JSON.stringify({...dynamicSegmentedState, loadDisabled})}`)
  }

  const disabledSegmentedState = await segmentedHosts.nth(8).evaluate(host => ({
    root: host.shadowRoot?.querySelector('.ant-segmented')?.className,
    disabled: host.shadowRoot?.querySelectorAll('.ant-segmented-item-disabled').length,
    items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
  }))
  const partialDisabledState = await segmentedHosts.nth(9).evaluate(host => ({
    disabled: host.shadowRoot?.querySelectorAll('.ant-segmented-item-disabled').length,
    items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
  }))
  console.log('segmented disabled', JSON.stringify({all: disabledSegmentedState, partial: partialDisabledState}))
  if (!disabledSegmentedState.root?.includes('ant-segmented-disabled') || disabledSegmentedState.items !== 3
    || partialDisabledState.disabled !== 2 || partialDisabledState.items !== 5) {
    throw new Error(`segmented disabled states are wrong: ${JSON.stringify({all: disabledSegmentedState, partial: partialDisabledState})}`)
  }

  const sizeSegmentedState = await page.evaluate(() => [10, 11, 12].map(index => {
    const host = document.querySelectorAll('antdwc-segmented')[index]
    return {
      size: host.size,
      root: host.shadowRoot?.querySelector('.ant-segmented')?.className,
      height: getComputedStyle(host.shadowRoot?.querySelector('.ant-segmented') ?? host).height,
    }
  }))
  console.log('segmented size', JSON.stringify(sizeSegmentedState))
  if (!sizeSegmentedState[0].root?.includes('ant-segmented-lg')
    || sizeSegmentedState[1].root?.includes('ant-segmented-lg')
    || sizeSegmentedState[1].root?.includes('ant-segmented-sm')
    || !sizeSegmentedState[2].root?.includes('ant-segmented-sm')) {
    throw new Error(`segmented sizes are wrong: ${JSON.stringify(sizeSegmentedState)}`)
  }

  const iconSegmentedState = await page.evaluate(() => [13, 14, 15, 16].map(index => {
    const host = document.querySelectorAll('antdwc-segmented')[index]
    return {
      items: host.shadowRoot?.querySelectorAll('.ant-segmented-item').length,
      labels: [...(host.shadowRoot?.querySelectorAll('.ant-segmented-item') ?? [])].map(item => item.textContent?.trim()),
      iconWrappers: host.shadowRoot?.querySelectorAll('.ant-segmented-item-icon').length,
    }
  }))
  console.log('segmented icons', JSON.stringify(iconSegmentedState))
  if (iconSegmentedState[0].items !== 3 || iconSegmentedState[0].labels.join('|') !== '▤List|▦Kanban|▣Calendar'
    || iconSegmentedState[1].items !== 2 || iconSegmentedState[1].iconWrappers !== 2
    || iconSegmentedState[2].labels.join('|') !== '▤|▦' || iconSegmentedState[3].labels.join('|') !== '▤|▦') {
    throw new Error(`segmented icons are wrong: ${JSON.stringify(iconSegmentedState)}`)
  }

  const nameSegmentedState = await segmentedHosts.nth(17).evaluate(host =>
    [...(host.shadowRoot?.querySelectorAll('input[type=radio]') ?? [])].map(input => input.name))
  console.log('segmented name', JSON.stringify(nameSegmentedState))
  if (nameSegmentedState.length !== 5 || nameSegmentedState.some(name => name !== 'group')) {
    throw new Error(`segmented radio name is wrong: ${JSON.stringify(nameSegmentedState)}`)
  }

  const styleSegmentedState = await segmentedHosts.nth(18).evaluate(host => {
    const root = host.shadowRoot?.querySelector('.ant-segmented')
    return {
      root: root?.className,
      width: getComputedStyle(root).width,
      padding: getComputedStyle(root).padding,
    }
  })
  const styleFnSegmentedState = await segmentedHosts.nth(19).evaluate(host => {
    const root = host.shadowRoot?.querySelector('.ant-segmented')
    const label = host.shadowRoot?.querySelector('.ant-segmented-item-label')
    const icon = host.shadowRoot?.querySelector('.ant-segmented-item-icon')
    return {
      root: root?.className,
      width: getComputedStyle(root).width,
      border: getComputedStyle(root).border,
      textAlign: getComputedStyle(label).textAlign,
      iconColor: getComputedStyle(icon).color,
    }
  })
  console.log('segmented style-class', JSON.stringify({object: styleSegmentedState, fn: styleFnSegmentedState}))
  if (!styleSegmentedState.root?.includes('custom-segmented-root') || styleSegmentedState.width !== '260px'
    || styleSegmentedState.padding !== '4px'
    || styleFnSegmentedState.width !== '100px' || !styleFnSegmentedState.border.includes('119, 190, 240')
    || styleFnSegmentedState.textAlign !== 'start' || !styleFnSegmentedState.iconColor.includes('119, 190, 240')) {
    throw new Error(`segmented style-class is wrong: ${JSON.stringify({object: styleSegmentedState, fn: styleFnSegmentedState})}`)
  }

  const semanticSegmentedState = await segmentedHosts.nth(20).evaluate(host => {
    const root = host.shadowRoot
    return {
      root: !!root?.querySelector('.segmented-semantic-root'),
      items: root?.querySelectorAll('.segmented-semantic-item').length,
      labels: root?.querySelectorAll('.segmented-semantic-label').length,
      icons: root?.querySelectorAll('.segmented-semantic-icon').length,
    }
  })
  console.log('segmented semantic', JSON.stringify(semanticSegmentedState))
  if (!semanticSegmentedState.root || semanticSegmentedState.items !== 2
    || semanticSegmentedState.labels !== 2 || semanticSegmentedState.icons !== 2) {
    throw new Error(`segmented semantic classes are wrong: ${JSON.stringify(semanticSegmentedState)}`)
  }

  await page.screenshot({path: 'docs/build/site-segmented.png', fullPage: false})
  await segmentedPanels.nth(3).screenshot({path: 'docs/build/segmented-shape.png'})
  await segmentedPanels.nth(4).screenshot({path: 'docs/build/segmented-custom.png'})
  await segmentedPanels.nth(11).screenshot({path: 'docs/build/segmented-style-class.png'})

  const segmentedRunErrors = []
  for (let index = 0; index < segmentedCount; index += 1) {
    const panel = segmentedPanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) segmentedRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('segmented run', JSON.stringify({errors: segmentedRunErrors}))
  if (segmentedRunErrors.length) throw new Error(`segmented playground failed:\n${segmentedRunErrors.join('\n')}`)

  await page.goto(`${base}#/components/tour`, {waitUntil: 'networkidle'})
  await page.waitForFunction(() => document.querySelectorAll('antdwc-card.demo-panel').length === 9, null, {timeout: 30000})
  await page.waitForTimeout(500)
  const tourPanels = page.locator('antdwc-card.demo-panel')
  const tourPanelCount = await tourPanels.count()
  const tourInitial = await page.evaluate(() => ({
    panels: document.querySelectorAll('antdwc-card.demo-panel').length,
    hosts: document.querySelectorAll('antdwc-tour').length,
    open: [...document.querySelectorAll('antdwc-tour')].map(host => host.open),
    sections: [...document.querySelectorAll('antdwc-tour')].reduce((sum, host) => sum + (host.shadowRoot?.querySelectorAll('.ant-tour').length ?? 0), 0),
    styles: [...document.querySelectorAll('antdwc-card.demo-panel *')].filter(el => el.style.length > 0).length,
  }))
  console.log('tour initial', JSON.stringify(tourInitial))
  if (tourPanelCount !== 9 || tourInitial.hosts !== 10 || tourInitial.sections !== 0
    || tourInitial.open.some(open => open !== false) || tourInitial.styles !== 0) {
    throw new Error(`tour initial state is wrong: ${JSON.stringify({tourPanelCount, ...tourInitial})}`)
  }

  const tourOpen = (index, text) => page.evaluate(({index, text}) => {
    const host = document.querySelectorAll('antdwc-tour')[index]
    const panel = host?.parentElement?.closest('antdwc-card')
    const buttons = [...(panel?.querySelectorAll('antdwc-button') ?? [])]
    const button = buttons.find(node => node.textContent?.trim() === text)
    button?.click()
    return Boolean(button)
  }, {index, text})
  const tourNext = index => page.evaluate(index => {
    const shadow = document.querySelectorAll('antdwc-tour')[index]?.shadowRoot
    shadow?.querySelector('.ant-tour-next-btn')?.click()
  }, index)
  const tourClose = index => page.evaluate(index => {
    const shadow = document.querySelectorAll('antdwc-tour')[index]?.shadowRoot
    shadow?.querySelector('.ant-tour-close')?.click()
  }, index)
  const tourState = index => page.evaluate(index => {
    const host = document.querySelectorAll('antdwc-tour')[index]
    const shadow = host?.shadowRoot
    const section = shadow?.querySelector('.ant-tour')
    const rect = node => node?.getBoundingClientRect().toJSON()
    return {
      open: host?.open,
      current: host?.current,
      section: rect(section),
      width: section ? getComputedStyle(section).width : null,
      text: section?.textContent,
      root: shadow?.querySelector('.ant-tour')?.className,
      actions: [...(shadow?.querySelectorAll('.ant-tour-actions button') ?? [])].map(node => node.textContent),
      indicators: shadow?.querySelector('.ant-tour-indicators')?.textContent,
      activeIndicators: shadow?.querySelectorAll('.ant-tour-indicator-active').length,
      cover: rect(shadow?.querySelector('.ant-tour-cover')),
      maskSvg: shadow?.querySelectorAll('.ant-tour-mask svg').length,
      maskFill: shadow?.querySelector('.ant-tour-mask svg rect[mask]')?.getAttribute('fill') ?? null,
    }
  }, index)

  if (!await tourOpen(0, 'Begin Tour')) throw new Error('tour basic open button missing')
  await page.waitForTimeout(350)
  const tourBasic = await tourState(0)
  console.log('tour basic', JSON.stringify(tourBasic))
  if (tourBasic.open !== true || tourBasic.width !== '520px' || !tourBasic.cover || tourBasic.cover.width !== 520
    || !tourBasic.text?.includes('Upload File') || !tourBasic.actions?.includes('Next')) {
    throw new Error(`tour basic is wrong: ${JSON.stringify(tourBasic)}`)
  }
  await page.screenshot({path: 'docs/build/site-tour.png', fullPage: false})
  await tourNext(0)
  await page.waitForTimeout(250)
  const tourBasicStep2 = await tourState(0)
  console.log('tour basic step2', JSON.stringify(tourBasicStep2))
  if (!tourBasicStep2.text?.includes('Save') || tourBasicStep2.actions?.join('|') !== 'Previous|Next'
    || tourBasicStep2.activeIndicators !== 1) {
    throw new Error(`tour basic step2 is wrong: ${JSON.stringify(tourBasicStep2)}`)
  }
  await tourClose(0)
  await page.waitForTimeout(250)
  if ((await tourState(0)).open !== false) throw new Error('tour basic did not close')

  if (!await tourOpen(5, 'Begin Tour')) throw new Error('tour actions open button missing')
  await page.waitForTimeout(300)
  const tourActions = await tourState(5)
  console.log('tour actions', JSON.stringify(tourActions))
  if (tourActions.open !== true || !tourActions.text?.includes('Skip')) {
    throw new Error(`tour actions render is wrong: ${JSON.stringify(tourActions)}`)
  }
  const skipClicked = await page.evaluate(() => {
    const shadow = document.querySelectorAll('antdwc-tour')[5]?.shadowRoot
    const skip = shadow?.querySelector('.ant-tour-actions antdwc-button')
    const button = skip?.shadowRoot?.querySelector('button')
    button?.click()
    return Boolean(button)
  })
  await page.waitForTimeout(250)
  if (!skipClicked || (await tourState(5)).open !== false) throw new Error('tour actions Skip did not close')
  await tourOpen(5, 'Begin Tour')
  await page.waitForTimeout(250)
  await page.evaluate(() => { document.querySelectorAll('antdwc-tour')[5].current = 2 })
  await page.waitForTimeout(300)
  const tourActionsLast = await tourState(5)
  console.log('tour actions last', JSON.stringify(tourActionsLast))
  if (tourActionsLast.text?.includes('Skip') || tourActionsLast.actions?.join('|') !== 'Previous|Finish') {
    throw new Error(`tour actions last step is wrong: ${JSON.stringify(tourActionsLast)}`)
  }
  await tourClose(5)

  if (!await tourOpen(4, 'Begin Tour')) throw new Error('tour indicator open button missing')
  await page.waitForTimeout(300)
  const tourIndicator1 = await tourState(4)
  await tourNext(4)
  await page.waitForTimeout(250)
  const tourIndicator2 = await tourState(4)
  console.log('tour indicator', JSON.stringify({step1: tourIndicator1.indicators, step2: tourIndicator2.indicators}))
  if (tourIndicator1.indicators?.trim() !== '1 / 3' || tourIndicator2.indicators?.trim() !== '2 / 3') {
    throw new Error(`tour indicator render is wrong: ${JSON.stringify([tourIndicator1.indicators, tourIndicator2.indicators])}`)
  }
  await tourClose(4)

  if (!await tourOpen(3, 'Begin Tour')) throw new Error('tour mask open button missing')
  await page.waitForTimeout(300)
  const tourMask1 = await tourState(3)
  await page.screenshot({path: 'docs/build/tour-mask.png'})
  await tourNext(3)
  await page.waitForTimeout(300)
  const tourMask2 = await tourState(3)
  await tourNext(3)
  await page.waitForTimeout(300)
  const tourMask3 = await tourState(3)
  console.log('tour mask', JSON.stringify({step1: tourMask1.maskFill, step2: tourMask2.maskFill, step3: tourMask3.maskSvg}))
  if (!tourMask1.maskFill?.includes('80, 255, 255') || !tourMask2.maskFill?.includes('40, 0, 255') || tourMask3.maskSvg !== 0) {
    throw new Error(`tour mask styles are wrong: ${JSON.stringify([tourMask1.maskFill, tourMask2.maskFill, tourMask3.maskSvg])}`)
  }
  await page.screenshot({path: 'docs/build/tour-mask.png'})
  await tourClose(3)

  if (!await tourOpen(1, 'Begin non-modal Tour')) throw new Error('tour non-modal open button missing')
  await page.waitForTimeout(300)
  const tourNonModal = await tourState(1)
  console.log('tour non-modal', JSON.stringify({root: tourNonModal.root, maskSvg: tourNonModal.maskSvg}))
  if (tourNonModal.open !== true || !tourNonModal.root?.includes('ant-tour-primary') || tourNonModal.maskSvg !== 0) {
    throw new Error(`tour non-modal is wrong: ${JSON.stringify(tourNonModal)}`)
  }
  await tourClose(1)

  if (!await tourOpen(2, 'Begin Tour')) throw new Error('tour placement open button missing')
  await page.waitForTimeout(300)
  const tourPlacement1 = await tourState(2)
  await tourNext(2)
  await page.waitForTimeout(300)
  const tourPlacement2 = await tourState(2)
  await tourNext(2)
  await page.waitForTimeout(300)
  const tourPlacement3 = await tourState(2)
  console.log('tour placement', JSON.stringify([tourPlacement1.text, tourPlacement2.text, tourPlacement3.text]))
  if (!tourPlacement1.text?.includes('Center') || !tourPlacement2.text?.includes('Right') || !tourPlacement3.text?.includes('Top')) {
    throw new Error(`tour placement is wrong: ${JSON.stringify([tourPlacement1.text, tourPlacement2.text, tourPlacement3.text])}`)
  }
  await tourClose(2)

  if (!await tourOpen(6, 'Begin Tour')) throw new Error('tour gap open button missing')
  await page.waitForTimeout(300)
  const tourGap = await page.evaluate(() => {
    const host = document.querySelectorAll('antdwc-tour')[6]
    const slider = host?.parentElement?.closest('antdwc-card')?.querySelector('antdwc-slider')
    if (slider) {
      slider.value = 30
      slider.dispatchEvent(new CustomEvent('antdwc-update-value', {detail: 30, bubbles: true}))
    }
    return {
      open: host?.open,
      gap: host?.gap,
      sliders: host?.parentElement?.closest('antdwc-card')?.querySelectorAll('antdwc-slider').length,
    }
  })
  await page.waitForTimeout(250)
  console.log('tour gap', JSON.stringify(tourGap))
  if (tourGap.open !== true || tourGap.sliders !== 4 || tourGap.gap?.radius !== 30 || tourGap.gap?.offset?.join('|') !== '2|2') {
    throw new Error(`tour gap is wrong: ${JSON.stringify(tourGap)}`)
  }
  await tourClose(6)

  if (!await tourOpen(7, 'Begin Tour Object')) throw new Error('tour style object button missing')
  await page.waitForTimeout(350)
  const tourStyleObject = await page.evaluate(() => {
    const shadow = document.querySelectorAll('antdwc-tour')[7]?.shadowRoot
    const section = shadow?.querySelector('.custom-tour-section')
    return {
      open: document.querySelectorAll('antdwc-tour')[7]?.open,
      root: shadow?.querySelector('.custom-tour-root')?.className,
      border: section ? getComputedStyle(section).border : null,
      boxShadow: section ? getComputedStyle(section).boxShadow : null,
      coverRadius: shadow?.querySelector('.ant-tour-cover') ? getComputedStyle(shadow.querySelector('.ant-tour-cover')).borderRadius : null,
    }
  })
  console.log('tour style object', JSON.stringify(tourStyleObject))
  if (tourStyleObject.open !== true || !tourStyleObject.root?.includes('custom-tour-root')
    || !tourStyleObject.border?.includes('2px solid')
    || !tourStyleObject.boxShadow?.includes('12px') || !tourStyleObject.coverRadius?.startsWith('12px 12px')) {
    throw new Error(`tour style object is wrong: ${JSON.stringify(tourStyleObject)}`)
  }
  await tourClose(7)
  if (!await tourOpen(8, 'Begin Tour Function')) throw new Error('tour style function button missing')
  await page.waitForTimeout(350)
  const tourStyleFunction = await page.evaluate(() => {
    const host = document.querySelectorAll('antdwc-tour')[8]
    const shadow = host?.shadowRoot
    const section = shadow?.querySelector('.custom-tour-section')
    const next = [...(shadow?.querySelectorAll('.ant-tour-actions button') ?? [])].find(node => node.textContent === 'Next')
    return {
      open: host?.open,
      background: section ? getComputedStyle(section).backgroundColor : null,
      nextBorder: next ? getComputedStyle(next).border : null,
    }
  })
  console.log('tour style function', JSON.stringify(tourStyleFunction))
  if (tourStyleFunction.open !== true || !tourStyleFunction.background?.includes('205, 193, 255')
    || !tourStyleFunction.nextBorder?.includes('205, 193, 255')) {
    throw new Error(`tour style function is wrong: ${JSON.stringify(tourStyleFunction)}`)
  }
  await tourClose(8)

  if (!await tourOpen(9, 'Open Tour')) throw new Error('tour semantic open button missing')
  await page.waitForTimeout(350)
  const tourSemantic = await page.evaluate(() => {
    const shadow = document.querySelectorAll('antdwc-tour')[9]?.shadowRoot
    const names = ['root', 'cover', 'mask', 'section', 'footer', 'actions', 'indicator', 'indicators', 'header', 'title', 'description', 'close']
    const section = shadow?.querySelector('.tour-semantic-section')
    return {
      open: document.querySelectorAll('antdwc-tour')[9]?.open,
      classes: Object.fromEntries(names.map(name => [name, shadow?.querySelectorAll(`.tour-semantic-${name}`).length ?? 0])),
      border: section ? getComputedStyle(section).border : null,
    }
  })
  console.log('tour semantic', JSON.stringify(tourSemantic))
  if (tourSemantic.open !== true || Object.values(tourSemantic.classes).some(count => count < 1)
    || !tourSemantic.border?.includes('1px solid')) {
    throw new Error(`tour semantic classes are wrong: ${JSON.stringify(tourSemantic)}`)
  }
  await page.screenshot({path: 'docs/build/tour-semantic.png'})
  await tourClose(9)
  await page.waitForTimeout(250)
  const tourFinal = await page.evaluate(() => ({
    open: [...document.querySelectorAll('antdwc-tour')].map(host => host.open),
    sections: [...document.querySelectorAll('antdwc-tour')].reduce((sum, host) => sum + (host.shadowRoot?.querySelectorAll('.ant-tour').length ?? 0), 0),
  }))
  if (tourFinal.open.some(open => open !== false) || tourFinal.sections !== 0) {
    throw new Error(`tour overlays did not close: ${JSON.stringify(tourFinal)}`)
  }

  const tourRunErrors = []
  for (let index = 0; index < tourPanelCount; index += 1) {
    const panel = tourPanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) tourRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('tour run', JSON.stringify({errors: tourRunErrors}))
  if (tourRunErrors.length) throw new Error(`tour playground failed:\n${tourRunErrors.join('\n')}`)

  await page.goto(`${base}#/components/collapse`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(500)
  const collapsePanels = page.locator('antdwc-card.demo-panel')
  const collapseCount = await collapsePanels.count()
  const collapseState = await page.evaluate(() => ({
    collapses: document.querySelectorAll('.demo-panel antdwc-collapse').length,
    nestedPanels: document.querySelectorAll('.demo-panel antdwc-collapse-panel').length,
    styles: document.querySelectorAll('#root [style]').length,
  }))
  console.log('collapse', JSON.stringify({panels: collapseCount, ...collapseState}))
  if (collapseCount !== 14 || collapseState.collapses !== 20 || collapseState.nestedPanels !== 6
    || collapseState.styles !== 0) {
    throw new Error(`collapse page state is wrong: ${JSON.stringify({panels: collapseCount, ...collapseState})}`)
  }

  const collapseBasic = collapsePanels.first().locator('antdwc-collapse')
  await collapseBasic.locator('.ant-collapse-header').nth(1).click()
  await page.waitForTimeout(200)
  const collapseBasicActive = await collapseBasic.locator('.ant-collapse-item-active').count()
  console.log('collapse basic', JSON.stringify(collapseBasicActive))
  if (collapseBasicActive !== 2) throw new Error(`collapse basic did not expand a second panel: ${collapseBasicActive}`)

  const collapseAccordion = collapsePanels.nth(2).locator('antdwc-collapse')
  await collapseAccordion.locator('.ant-collapse-header').nth(1).click()
  await page.waitForTimeout(200)
  const collapseAccordionActive = await collapseAccordion.locator('.ant-collapse-item-active').count()
  console.log('collapse accordion', JSON.stringify(collapseAccordionActive))
  if (collapseAccordionActive !== 1) throw new Error(`collapse accordion opened more than one panel: ${collapseAccordionActive}`)

  const collapseSfc = collapsePanels.nth(7)
  await collapseSfc.locator('antdwc-collapse .ant-collapse-header').nth(1).click()
  await page.waitForTimeout(250)
  const collapseSfcState = await collapseSfc.evaluate(panel => {
    const host = panel.querySelector('antdwc-collapse')
    return {
      activeKey: host?.activeKey,
      active: host?.shadowRoot?.querySelectorAll('.ant-collapse-item-active').length,
    }
  })
  console.log('collapse sfc', JSON.stringify(collapseSfcState))
  if (collapseSfcState.activeKey?.join(',') !== '1,2' || collapseSfcState.active !== 2) {
    throw new Error(`collapse sfc panel did not write back activeKey: ${JSON.stringify(collapseSfcState)}`)
  }

  const collapseExtra = collapsePanels.nth(9)
  await collapseExtra.evaluate(panel => {
    const select = panel.querySelector('antdwc-select')
    select?.dispatchEvent(new CustomEvent('antdwc-update-value', {detail: 'end', bubbles: true, composed: true}))
  })
  await page.waitForTimeout(200)
  const collapsePlacement = await collapseExtra.evaluate(panel =>
    panel.querySelector('antdwc-collapse')?.expandIconPlacement)
  console.log('collapse extra', JSON.stringify(collapsePlacement))
  if (collapsePlacement !== 'end') throw new Error(`collapse extra placement did not update: ${collapsePlacement}`)

  const collapseIconOnly = collapsePanels.nth(11).locator('antdwc-collapse').nth(1)
  await collapseIconOnly.locator('.ant-collapse-title').click()
  await page.waitForTimeout(150)
  const collapseTitleClick = await collapseIconOnly.locator('.ant-collapse-item-active').count()
  await collapseIconOnly.locator('.ant-collapse-expand-icon').click()
  await page.waitForTimeout(150)
  const collapseIconClick = await collapseIconOnly.locator('.ant-collapse-item-active').count()
  const collapseDisabled = collapsePanels.nth(11).locator('antdwc-collapse').nth(2)
  await collapseDisabled.locator('.ant-collapse-expand-icon').click({force: true})
  await page.waitForTimeout(150)
  const collapseDisabledActive = await collapseDisabled.locator('.ant-collapse-item-active').count()
  console.log('collapse collapsible', JSON.stringify({title: collapseTitleClick, icon: collapseIconClick, disabled: collapseDisabledActive}))
  if (collapseTitleClick !== 1 || collapseIconClick !== 0 || collapseDisabledActive !== 0) {
    throw new Error(`collapse collapsible trigger area is wrong: ${JSON.stringify({title: collapseTitleClick, icon: collapseIconClick, disabled: collapseDisabledActive})}`)
  }

  const collapseSemantic = await collapsePanels.nth(13).evaluate(panel => {
    const root = panel.querySelector('antdwc-collapse')?.shadowRoot
    const style = (selector, prop) => {
      const node = root?.querySelector(selector)
      return node ? getComputedStyle(node)[prop] : ''
    }
    return {
      root: style('.ant-collapse', 'backgroundColor'),
      header: style('.ant-collapse-header', 'backgroundColor'),
      title: style('.ant-collapse-title', 'color'),
      body: style('.ant-collapse-body', 'backgroundColor'),
    }
  })
  console.log('collapse semantic', JSON.stringify(collapseSemantic))
  if (!collapseSemantic.root.includes('230, 244, 255') || !collapseSemantic.header.includes('246, 255, 237')
    || !collapseSemantic.title.includes('167, 170, 225') || !collapseSemantic.body.includes('249, 240, 255')) {
    throw new Error(`collapse semantic styles are wrong: ${JSON.stringify(collapseSemantic)}`)
  }

  const collapseErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (collapseErrors.length) throw new Error(`collapse demos do not parse:\n${collapseErrors.join('\n')}`)
  const collapseRunErrors = []
  for (let index = 0; index < collapseCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) collapseRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('collapse run', JSON.stringify({errors: collapseRunErrors}))
  if (collapseRunErrors.length) throw new Error(`collapse playground failed:\n${collapseRunErrors.join('\n')}`)
  await collapsePanels.first().screenshot({path: 'docs/build/collapse-basic.png'})
  await collapsePanels.nth(5).screenshot({path: 'docs/build/collapse-custom.png'})
  await collapsePanels.nth(9).screenshot({path: 'docs/build/collapse-extra.png'})
  await collapsePanels.nth(13).screenshot({path: 'docs/build/collapse-semantic.png'})

  await page.goto(`${base}#/components/splitter`, {waitUntil: 'networkidle'})
  await page.waitForSelector('antdwc-card.demo-panel')
  await page.waitForTimeout(400)
  const splitterPanels = page.locator('antdwc-card.demo-panel')
  const splitterCount = await splitterPanels.count()
  const splitterCounts = {
    splitters: await page.locator('antdwc-splitter').count(),
    styles: await page.evaluate(() => document.querySelectorAll('#root [style]').length),
  }
  console.log('splitter', JSON.stringify({panels: splitterCount, ...splitterCounts}))
  if (splitterCount !== 12) throw new Error(`expected 12 splitter demos, got ${splitterCount}`)
  if (splitterCounts.splitters < 16) throw new Error(`unexpected splitter host count: ${JSON.stringify(splitterCounts)}`)
  if (splitterCounts.styles !== 0) throw new Error('splitter demos leave light-DOM inline styles')

  const splitterApiTable = await page.evaluate(() => {
    const cells = [...document.querySelectorAll('.markdown-table td')]
    const cell = cells.find(node => node.textContent?.includes('Record'))
    const link = cell?.querySelector('antdwc-typography-link')
    return {
      text: cell?.textContent ?? '',
      href: link?.href ?? '',
      linkText: link?.textContent ?? '',
    }
  })
  console.log('splitter api table', JSON.stringify(splitterApiTable))
  if (splitterApiTable.text.includes('&lt;') || splitterApiTable.text.includes('&#')) {
    throw new Error(`API table entities are not decoded: ${splitterApiTable.text}`)
  }
  if (!splitterApiTable.text.includes('Record<SemanticDOM, string>') || splitterApiTable.linkText !== 'SemanticDOM') {
    throw new Error(`API table type is incomplete: ${JSON.stringify(splitterApiTable)}`)
  }
  if (!splitterApiTable.href.endsWith('#/components/splitter#semantic-dom')) {
    throw new Error(`API table anchor lost the route: ${splitterApiTable.href}`)
  }

  const splitterControl = splitterPanels.nth(2)
  await splitterControl.scrollIntoViewIfNeeded()
  const controlBefore = await splitterControl.evaluate(panel => {
    const host = panel.querySelector('antdwc-splitter')
    const shadow = host?.shadowRoot
    return {
      aria: shadow?.querySelector('.ant-splitter-bar-dragger')?.getAttribute('aria-disabled'),
      widths: [...(shadow?.querySelectorAll('.ant-splitter-panel') ?? [])].map(node => Math.round(node.getBoundingClientRect().width)),
      status: panel.querySelector('.splitter-status')?.textContent,
    }
  })
  const controlDragStart = await splitterControl.evaluate(panel => {
    const dragger = panel.querySelector('antdwc-splitter')?.shadowRoot?.querySelector('.ant-splitter-bar-dragger')
    const box = dragger?.getBoundingClientRect()
    return box ? {x: box.x + box.width / 2, y: box.y + box.height / 2} : null
  })
  if (!controlDragStart) throw new Error('splitter control has no dragger')
  await page.mouse.move(controlDragStart.x, controlDragStart.y)
  await page.mouse.down()
  await page.mouse.move(controlDragStart.x + 120, controlDragStart.y, {steps: 8})
  await page.mouse.up()
  await page.waitForTimeout(200)
  const controlAfterDrag = await splitterControl.evaluate(panel => {
    const shadow = panel.querySelector('antdwc-splitter')?.shadowRoot
    return {
      widths: [...(shadow?.querySelectorAll('.ant-splitter-panel') ?? [])].map(node => Math.round(node.getBoundingClientRect().width)),
      status: panel.querySelector('.splitter-status')?.textContent ?? '',
    }
  })
  console.log('splitter control drag', JSON.stringify({before: controlBefore, after: controlAfterDrag}))
  if (!(controlAfterDrag.widths[0] > controlBefore.widths[0] + 80)) {
    throw new Error(`splitter controlled drag did not write sizes back: ${JSON.stringify({before: controlBefore, after: controlAfterDrag})}`)
  }
  if (!/Resized: \d+% \/ \d+%/.test(controlAfterDrag.status)) {
    throw new Error(`splitter resize status is not a percentage: ${controlAfterDrag.status}`)
  }
  await splitterControl.locator('antdwc-switch').click()
  await page.waitForTimeout(250)
  const controlToggle = await splitterControl.evaluate(panel => ({
    aria: panel.querySelector('antdwc-splitter')?.shadowRoot?.querySelector('.ant-splitter-bar-dragger')?.getAttribute('aria-disabled'),
    checked: panel.querySelector('antdwc-switch')?.checked,
  }))
  console.log('splitter control', JSON.stringify({before: controlBefore.aria, after: controlToggle}))
  if (controlBefore.aria !== 'false' || controlToggle.aria !== 'true' || controlToggle.checked !== false) {
    throw new Error(`splitter resizable toggle failed: ${JSON.stringify({before: controlBefore, after: controlToggle})}`)
  }
  await splitterControl.evaluate(panel => panel.querySelector('antdwc-splitter')?.onResize?.([60, 40]))
  await splitterControl.locator('antdwc-button').filter({hasText: 'Reset'}).locator('button').click()
  await page.waitForTimeout(150)
  const controlStatus = await splitterControl.locator('.splitter-status').textContent()
  console.log('splitter control reset', JSON.stringify(controlStatus))
  if (controlStatus?.trim() !== 'Sizes: 50% / 50%') throw new Error(`splitter reset did not restore status: ${controlStatus}`)

  const splitterGroup = splitterPanels.nth(6)
  const groupState = await splitterGroup.evaluate(panel => {
    const outer = panel.querySelector('antdwc-splitter')
    const inner = outer?.querySelector('antdwc-splitter')
    const title = outer?.querySelector('antdwc-typography-title')
    const rendered = title?.shadowRoot?.querySelector('.ant-typography')
    return {
      hosts: panel.querySelectorAll('antdwc-splitter').length,
      outerPanels: outer?.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0,
      innerPanels: inner?.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0,
      shadowCopy: Boolean(outer?.shadowRoot?.querySelector('antdwc-splitter')),
      outerHeight: Math.round(outer?.getBoundingClientRect().height ?? 0),
      innerHeight: Math.round(inner?.getBoundingClientRect().height ?? 0),
      vertical: inner?.shadowRoot?.querySelector('.ant-splitter')?.classList.contains('ant-splitter-vertical'),
      titleFont: rendered ? getComputedStyle(rendered).fontSize : '',
      titleColor: rendered ? getComputedStyle(rendered).color : '',
    }
  })
  console.log('splitter group', JSON.stringify(groupState))
  if (groupState.hosts !== 2 || groupState.outerPanels !== 2 || groupState.innerPanels !== 2 || groupState.shadowCopy) {
    throw new Error(`nested splitter duplicated or lost panels: ${JSON.stringify(groupState)}`)
  }
  if (groupState.outerHeight !== 300 || groupState.innerHeight !== 300 || !groupState.vertical) {
    throw new Error(`nested splitter layout failed: ${JSON.stringify(groupState)}`)
  }
  if (groupState.titleFont !== '16px' || !groupState.titleColor.includes('0, 0, 0, 0.45')) {
    throw new Error(`splitter panel titles lost typography props: ${JSON.stringify(groupState)}`)
  }

  const splitterTree = await page.evaluate(async () => {
    const style = document.createElement('style')
    style.textContent = '.splitter-e2e-leaf { color: rgb(1, 2, 3); }'
    document.head.append(style)
    const root = document.createElement('div')
    root.className = 'splitter-e2e-root'
    document.body.append(root)

    let parent = root
    const hosts = []
    for (let depth = 1; depth <= 4; depth += 1) {
      const host = document.createElement('antdwc-splitter')
      const left = document.createElement('div')
      const right = document.createElement('div')
      const leaf = document.createElement('div')
      leaf.className = 'splitter-e2e-leaf'
      leaf.textContent = `level-${depth}`
      left.append(leaf)
      host.append(left, right)
      parent.append(host)
      hosts.push(host)
      parent = right
    }
    const leaf = hosts[0].querySelector('.splitter-e2e-leaf')
    let clicks = 0
    leaf.addEventListener('click', () => {
      clicks += 1
    })
    leaf.click()
    const big = document.createElement('div')
    for (let index = 0; index < 200; index += 1) {
      const node = document.createElement('span')
      node.className = 'splitter-e2e-big-node'
      big.append(node)
    }
    leaf.append(big)

    await new Promise(resolve => setTimeout(resolve, 400))

    const deepCount = (node, selector) => {
      let count = node.querySelectorAll(selector).length
      for (const host of node.querySelectorAll('antdwc-splitter')) {
        if (host.shadowRoot) count += deepCount(host.shadowRoot, selector)
      }
      return count
    }

    const shadowCount = (node, selector) => {
      let count = 0
      for (const host of node.querySelectorAll('antdwc-splitter')) {
        const shadow = host.shadowRoot
        if (!shadow) continue
        count += shadow.querySelectorAll(selector).length
        count += shadowCount(shadow, selector)
      }
      return count
    }

    const before = {
      hosts: root.querySelectorAll('antdwc-splitter').length,
      deepHosts: deepCount(root, 'antdwc-splitter'),
      leaves: root.querySelectorAll('.splitter-e2e-leaf').length,
      bigNodes: deepCount(root, '.splitter-e2e-big-node'),
      shadowLeaves: shadowCount(root, '.splitter-e2e-leaf'),
      shadowBigNodes: shadowCount(root, '.splitter-e2e-big-node'),
      panels: hosts.map(host => host.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0),
      color: getComputedStyle(leaf).color,
      clicks,
    }

    const first = hosts[0]
    first.clearPanels()
    await new Promise(resolve => setTimeout(resolve, 200))
    const cleared = first.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0
    first.panels = undefined
    await new Promise(resolve => setTimeout(resolve, 200))
    const restored = first.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0

    const extra = document.createElement('div')
    extra.className = 'splitter-e2e-leaf'
    first.append(extra)
    await new Promise(resolve => setTimeout(resolve, 200))
    const added = first.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0
    extra.remove()
    await new Promise(resolve => setTimeout(resolve, 200))
    const removed = first.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0

    root.remove()
    style.remove()
    return {before, cleared, restored, added, removed}
  })
  console.log('splitter tree', JSON.stringify(splitterTree))
  const tree = splitterTree.before
  if (tree.hosts !== 4 || tree.deepHosts !== 4 || tree.leaves !== 4 || tree.shadowLeaves !== 0) {
    throw new Error(`splitter tree duplicated nodes: ${JSON.stringify(splitterTree)}`)
  }
  if (tree.bigNodes !== 200 || tree.shadowBigNodes !== 0) {
    throw new Error(`splitter tree copied a large subtree: ${JSON.stringify(splitterTree)}`)
  }
  if (tree.panels.some(count => count !== 2) || tree.color !== 'rgb(1, 2, 3)' || tree.clicks !== 1) {
    throw new Error(`splitter tree lost panels, CSS or listeners: ${JSON.stringify(splitterTree)}`)
  }
  if (splitterTree.cleared !== 0 || splitterTree.restored !== 2 || splitterTree.added !== 3 || splitterTree.removed !== 2) {
    throw new Error(`splitter tree dynamic panels failed: ${JSON.stringify(splitterTree)}`)
  }

  const splitterMix = splitterPanels.nth(7)
  const mixBefore = await splitterMix.evaluate(panel => {
    const splitter = panel.querySelector('antdwc-splitter')
    return {
      value: panel.querySelector('antdwc-radio-group')?.value,
      widths: [...(splitter?.shadowRoot?.querySelectorAll('.ant-splitter-panel') ?? [])].map(item => Math.round(item.getBoundingClientRect().width)),
    }
  })
  await splitterMix.getByText('Size Bucket 2', {exact: true}).click()
  await page.waitForTimeout(300)
  const mixAfter = await splitterMix.evaluate(panel => {
    const splitter = panel.querySelector('antdwc-splitter')
    return {
      value: panel.querySelector('antdwc-radio-group')?.value,
      widths: [...(splitter?.shadowRoot?.querySelectorAll('.ant-splitter-panel') ?? [])].map(item => Math.round(item.getBoundingClientRect().width)),
    }
  })
  console.log('splitter size-mix', JSON.stringify({before: mixBefore, after: mixAfter}))
  // Bucket 2 drops the 100px defaultSize on the first panel and sets a 600px
  // minimum on the third; with a wide demo container the third panel can already
  // exceed 600px in bucket 1, so check the first panel growth + third panel min.
  if (mixBefore.value !== 1 || mixAfter.value !== 2 ||
    mixAfter.widths?.[0] <= mixBefore.widths?.[0] || (mixAfter.widths?.[2] ?? 0) < 600) {
    throw new Error(`splitter size buckets did not remount: ${JSON.stringify({before: mixBefore, after: mixAfter})}`)
  }

  const splitterReset = splitterPanels.nth(9)
  await splitterReset.evaluate(panel => panel.querySelector('antdwc-splitter')?.onResize?.([60, 20, 20]))
  await page.waitForTimeout(100)
  const resetBefore = await splitterReset.locator('.splitter-status').textContent()
  await splitterReset.locator('antdwc-splitter').locator('.ant-splitter-bar-dragger').first().dblclick()
  await page.waitForTimeout(250)
  const resetAfter = await splitterReset.locator('.splitter-status').textContent()
  console.log('splitter reset', JSON.stringify({before: resetBefore, after: resetAfter}))
  if (!resetBefore?.startsWith('Resized') || resetAfter?.trim() !== 'Sizes: 30% / 40% / 30%') {
    throw new Error(`splitter double-click reset failed: ${JSON.stringify({before: resetBefore, after: resetAfter})}`)
  }

  const splitterStyles = await splitterPanels.nth(10).evaluate(panel =>
    [...panel.querySelectorAll('antdwc-splitter')].map(splitter => {
      const root = splitter.shadowRoot?.querySelector('.ant-splitter')
      const dragger = splitter.shadowRoot?.querySelector('.ant-splitter-bar-dragger')
      return {
        background: root ? getComputedStyle(root).backgroundColor : '',
        border: root ? `${getComputedStyle(root).borderStyle} ${getComputedStyle(root).borderWidth}` : '',
        dragger: dragger ? getComputedStyle(dragger).backgroundColor : '',
      }
    }),
  )
  console.log('splitter styles', JSON.stringify(splitterStyles))
  if (!splitterStyles[0].background.includes('255, 251, 230') || !splitterStyles[0].dragger.includes('194, 223, 252')
    || splitterStyles[1].border !== 'dashed 2px') {
    throw new Error(`splitter styles are wrong: ${JSON.stringify(splitterStyles)}`)
  }

  const splitterSemantic = await splitterPanels.nth(11).evaluate(panel => {
    const root = panel.querySelector('antdwc-splitter')?.shadowRoot?.querySelector('.splitter-semantic-root')
    return {
      border: root ? getComputedStyle(root).border : '',
      background: root ? getComputedStyle(root).backgroundColor : '',
    }
  })
  console.log('splitter semantic', JSON.stringify(splitterSemantic))
  if (!splitterSemantic.border.includes('1px solid rgb(145, 202, 255)')
    || !splitterSemantic.background.includes('230, 244, 255')) {
    throw new Error(`splitter semantic styles are wrong: ${JSON.stringify(splitterSemantic)}`)
  }

  const splitterErrors = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  )
  if (splitterErrors.length) throw new Error(`splitter demos do not parse:\n${splitterErrors.join('\n')}`)
  const splitterRunErrors = []
  for (let index = 0; index < splitterCount; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(100)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) splitterRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('splitter run', JSON.stringify({errors: splitterRunErrors}))
  if (splitterRunErrors.length) throw new Error(`splitter playground failed:\n${splitterRunErrors.join('\n')}`)
  await splitterPanels.first().screenshot({path: 'docs/build/splitter-basic.png'})
  await splitterPanels.nth(6).screenshot({path: 'docs/build/splitter-group.png'})
  await splitterPanels.nth(10).screenshot({path: 'docs/build/splitter-style.png'})

  await page.goto(`${base}#/components/slider`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const sliders = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    hosts: document.querySelectorAll('antdwc-slider').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('slider', JSON.stringify(sliders))
  const sliderDetails = await page.evaluate(() => {
    const basic = document.querySelectorAll('.demo-panel')[0]
    const hosts = Array.from(basic.querySelectorAll('antdwc-slider'))
    return {
      values: hosts.map(host => host.value),
      disabled: hosts.map(host => host.disabled),
      rails: hosts.map(host => host.shadowRoot?.querySelectorAll('.ant-slider-rail').length ?? 0),
      verticalHeights: Array.from(document.querySelectorAll('.demo-panel')[6].querySelectorAll('antdwc-slider'))
        .map(host => Math.round(host.getBoundingClientRect().height)),
      marks: Array.from(document.querySelectorAll('antdwc-slider'))
        .reduce((sum, host) => sum + (host.shadowRoot?.querySelectorAll('.ant-slider-mark-text').length ?? 0), 0),
    }
  })
  console.log('slider details', JSON.stringify(sliderDetails))
  if (sliders.demos !== 15) throw new Error(`expected 15 slider demos, got ${sliders.demos}`)
  if (sliders.errors.length) throw new Error(`slider demos do not parse:\n${sliders.errors.join('\n')}`)
  if (sliderDetails.rails.some(count => count !== 1)) throw new Error(`slider rails missing: ${JSON.stringify(sliderDetails.rails)}`)
  if (sliderDetails.verticalHeights.some(height => height < 250)) {
    throw new Error(`vertical sliders collapsed: ${JSON.stringify(sliderDetails.verticalHeights)}`)
  }
  if (!sliderDetails.marks) throw new Error('slider marks did not render')
  const sliderRunErrors = []
  for (let index = 0; index < sliders.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) sliderRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('slider run', JSON.stringify({errors: sliderRunErrors}))
  if (sliderRunErrors.length) throw new Error(`slider playground failed:\n${sliderRunErrors.join('\n')}`)
  await page.locator('.demo-panel').nth(0).locator('antdwc-switch .ant-switch').click()
  await page.waitForTimeout(120)
  const sliderDisabled = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.demo-panel')[0].querySelectorAll('antdwc-slider'))
      .every(host => host.disabled === true))
  console.log('slider disabled', sliderDisabled)
  if (!sliderDisabled) throw new Error('slider switch did not disable both sliders')

  await page.goto(`${base}#/components/input-number`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const numbers = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    hosts: document.querySelectorAll('antdwc-input-number').length,
    errors: Array.from(document.querySelectorAll('.demo-code-editor')).flatMap(editor => {
      try {
        new Function('create', 'slot', editor.value)
        return []
      } catch (error) {
        return [String(error)]
      }
    }),
  }))
  console.log('input-number', JSON.stringify(numbers))
  if (numbers.demos !== 17) throw new Error(`expected 17 input-number demos, got ${numbers.demos}`)
  if (numbers.errors.length) throw new Error(`input-number demos do not parse:\n${numbers.errors.join('\n')}`)
  const numberRunErrors = []
  for (let index = 0; index < numbers.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) numberRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('input-number run', JSON.stringify({errors: numberRunErrors}))
  if (numberRunErrors.length) throw new Error(`input-number playground failed:\n${numberRunErrors.join('\n')}`)
  const numberBasic = page.locator('.demo-panel').nth(0).locator('antdwc-input-number')
  const beforeStep = await numberBasic.evaluate(host => host.value)
  await numberBasic.locator('input').hover()
  await page.waitForTimeout(200)
  await numberBasic.locator('.ant-input-number-action-up').click()
  await page.waitForTimeout(120)
  const afterStep = await numberBasic.evaluate(host => host.value)
  console.log('input-number step', JSON.stringify({before: beforeStep, after: afterStep}))
  if (!(afterStep > beforeStep)) throw new Error(`input-number step handler did not update the value: ${beforeStep} -> ${afterStep}`)
  const numberSizes = await page.locator('.demo-panel').nth(1).locator('antdwc-input-number').evaluateAll(hosts =>
    hosts.map(host => Math.round(host.getBoundingClientRect().height)))
  console.log('input-number sizes', JSON.stringify(numberSizes))
  if (numberSizes.join(',') !== '40,32,24') throw new Error(`input-number sizes are wrong: ${numberSizes.join(',')}`)
  await page.screenshot({path: 'docs/build/site-slider-input-number.png', fullPage: false})

  await page.goto(`${base}#/components/mentions`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const mentions = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    hosts: document.querySelectorAll('.demo-panel antdwc-mentions').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('mentions', JSON.stringify(mentions))
  if (mentions.demos !== 15) throw new Error(`expected 15 mentions demos, got ${mentions.demos}`)
  if (mentions.migration !== 0) throw new Error(`mentions still has ${mentions.migration} unmigrated block(s)`)
  if (mentions.errors.length) throw new Error(`mentions demos do not parse:\n${mentions.errors.join('\n')}`)
  const mentionRunErrors = []
  for (let index = 0; index < mentions.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) mentionRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('mentions run', JSON.stringify({errors: mentionRunErrors}))
  if (mentionRunErrors.length) throw new Error(`mentions playground failed:\n${mentionRunErrors.join('\n')}`)
  const mentionBasic = page.locator('.demo-panel').nth(0).locator('antdwc-mentions').first()
  const mentionTextarea = mentionBasic.locator('textarea')
  await mentionTextarea.fill('')
  await mentionTextarea.click()
  await mentionTextarea.pressSequentially('@a', {delay: 40})
  await page.waitForTimeout(300)
  const mentionOptions = await mentionBasic.locator('.ant-mentions-dropdown-menu-item').count()
  if (mentionOptions < 1) throw new Error('mentions popup did not open after typing @a')
  await mentionBasic.locator('.ant-mentions-dropdown-menu-item').first().click()
  await page.waitForTimeout(200)
  const mentionValue = await mentionBasic.evaluate(host => host.value)
  console.log('mentions select', JSON.stringify({options: mentionOptions, value: mentionValue}))
  if (mentionValue !== '@afc163 ') throw new Error(`mentions select produced ${JSON.stringify(mentionValue)}`)
  const mentionSizes = await page.locator('.demo-panel').nth(1).locator('antdwc-mentions').evaluateAll(hosts =>
    hosts.map(host => Math.round(host.getBoundingClientRect().height)))
  console.log('mentions sizes', JSON.stringify(mentionSizes))
  if (mentionSizes.join(',') !== '40,32,24') throw new Error(`mentions sizes are wrong: ${mentionSizes.join(',')}`)
  const mentionPrefix = page.locator('.demo-panel').nth(5).locator('antdwc-mentions').first()
  const prefixTextarea = mentionPrefix.locator('textarea')
  await prefixTextarea.click()
  await prefixTextarea.pressSequentially('#', {delay: 40})
  await page.waitForTimeout(300)
  const prefixOptions = await mentionPrefix.locator('.ant-mentions-dropdown-menu-item').allTextContents()
  console.log('mentions prefix', JSON.stringify(prefixOptions))
  if (prefixOptions.join(',') !== '1.0,2.0,3.0') throw new Error(`mentions prefix options are wrong: ${prefixOptions.join(',')}`)
  const mentionForm = page.locator('.demo-panel').nth(4).locator('antdwc-form')
  await mentionForm.locator('antdwc-button').first().click()
  await page.waitForTimeout(500)
  const mentionFormState = await page.locator('.demo-panel').nth(4).locator('.mentions-demo-state').textContent()
  console.log('mentions form', JSON.stringify({state: mentionFormState}))
  if (!mentionFormState?.includes('finish-failed')) throw new Error(`mentions form validation did not fail: ${mentionFormState}`)
  await mentionForm.locator('antdwc-button').nth(1).click()
  await page.waitForTimeout(300)
  const mentionFormValues = await mentionForm.evaluate(host => host.getFieldsValue())
  if (mentionFormValues.coders !== '' || mentionFormValues.bio !== '') throw new Error(`mentions form reset left ${JSON.stringify(mentionFormValues)}`)
  const mentionStatus = await page.locator('.demo-panel').nth(11).locator('antdwc-mentions').first()
    .evaluate(host => host.shadowRoot.querySelector('.ant-mentions')?.className)
  if (!mentionStatus?.includes('ant-mentions-status-error')) throw new Error(`mentions status class missing: ${mentionStatus}`)
  await page.screenshot({path: 'docs/build/site-mentions.png', fullPage: false})

  await page.goto(`${base}#/components/dropdown`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const dropdown = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    hosts: document.querySelectorAll('.demo-panel antdwc-dropdown').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('dropdown', JSON.stringify(dropdown))
  if (dropdown.demos !== 17) throw new Error(`expected 17 dropdown demos, got ${dropdown.demos}`)
  if (dropdown.migration !== 0) throw new Error(`dropdown still has ${dropdown.migration} unmigrated block(s)`)
  if (dropdown.errors.length) throw new Error(`dropdown demos do not parse:\n${dropdown.errors.join('\n')}`)
  const dropdownRunErrors = []
  for (let index = 0; index < dropdown.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) dropdownRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('dropdown run', JSON.stringify({errors: dropdownRunErrors}))
  if (dropdownRunErrors.length) throw new Error(`dropdown playground failed:\n${dropdownRunErrors.join('\n')}`)
  const dropdownBasic = page.locator('.demo-panel').nth(0).locator('antdwc-dropdown').first()
  await dropdownBasic.locator('antdwc-button').hover()
  await page.waitForTimeout(300)
  const dropdownItems = await dropdownBasic.locator('.ant-dropdown-menu-item').count()
  await dropdownBasic.locator('.ant-dropdown-menu-item').first().click()
  await page.waitForTimeout(200)
  const dropdownState = await page.locator('.demo-panel').nth(0).locator('.dropdown-demo-state').textContent()
  console.log('dropdown click', JSON.stringify({items: dropdownItems, state: dropdownState}))
  if (!(dropdownItems >= 4)) throw new Error(`dropdown menu did not open with items: ${dropdownItems}`)
  if (dropdownState !== 'menuClick: 1') throw new Error(`dropdown menuClick state is wrong: ${dropdownState}`)
  const dropdownArrow = page.locator('.demo-panel').nth(3).locator('antdwc-dropdown').first()
  await dropdownArrow.locator('antdwc-button').hover()
  await page.waitForTimeout(300)
  const arrowCount = await dropdownArrow.locator('.ant-dropdown-arrow').count()
  if (arrowCount !== 1) throw new Error(`dropdown arrow missing: ${arrowCount}`)
  const dropdownContext = page.locator('.demo-panel').nth(12).locator('antdwc-dropdown').first()
  await dropdownContext.locator('.dropdown-demo-context').click({button: 'right'})
  await page.waitForTimeout(300)
  const contextItems = await dropdownContext.locator('.ant-dropdown-menu-item').count()
  if (contextItems !== 3) throw new Error(`dropdown context menu items are wrong: ${contextItems}`)
  const dropdownOverlay = page.locator('.demo-panel').nth(11).locator('antdwc-dropdown').first()
  await dropdownOverlay.locator('antdwc-button').hover()
  await page.waitForTimeout(300)
  await dropdownOverlay.locator('.ant-dropdown-menu-item').nth(2).click()
  await page.waitForTimeout(300)
  const overlayOpen = await dropdownOverlay.evaluate(host => host.open)
  if (overlayOpen !== false) throw new Error(`dropdown overlay-open stayed open: ${overlayOpen}`)
  const dropdownSemantic = await page.locator('.demo-panel').nth(16).locator('antdwc-dropdown').first()
    .evaluate(host => ({
      open: host.open,
      items: host.shadowRoot.querySelector('[data-antdwc-popup]')?.querySelectorAll('.ant-dropdown-menu-item').length,
    }))
  console.log('dropdown semantic', JSON.stringify(dropdownSemantic))
  if (!dropdownSemantic.open || dropdownSemantic.items !== 3) throw new Error(`dropdown semantic panel is wrong: ${JSON.stringify(dropdownSemantic)}`)
  await page.screenshot({path: 'docs/build/site-dropdown.png', fullPage: false})

  await page.goto(`${base}#/components/drawer`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const drawers = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    hosts: document.querySelectorAll('.demo-panel antdwc-drawer').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('drawer', JSON.stringify(drawers))
  if (drawers.demos !== 14) throw new Error(`expected 14 drawer demos, got ${drawers.demos}`)
  if (drawers.migration !== 0) throw new Error(`drawer still has ${drawers.migration} unmigrated block(s)`)
  if (drawers.errors.length) throw new Error(`drawer demos do not parse:\n${drawers.errors.join('\n')}`)
  const drawerRunErrors = []
  for (let index = 0; index < drawers.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) drawerRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('drawer run', JSON.stringify({errors: drawerRunErrors}))
  if (drawerRunErrors.length) throw new Error(`drawer playground failed:\n${drawerRunErrors.join('\n')}`)
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForTimeout(500)
  const closeDrawers = () => page.evaluate(() => {
    for (const host of document.querySelectorAll('antdwc-drawer')) host.open = false
  })
  const drawerBasic = page.locator('.demo-panel').nth(0).locator('antdwc-drawer').first()
  await page.locator('.demo-panel').nth(0).locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(350)
  const drawerOpenClass = await drawerBasic.evaluate(host => host.shadowRoot.querySelector('.ant-drawer')?.className ?? '')
  if (!drawerOpenClass.includes('ant-drawer-open')) throw new Error(`drawer did not open: ${drawerOpenClass}`)
  await drawerBasic.locator('.ant-drawer-close').click()
  await page.waitForTimeout(350)
  if (await drawerBasic.evaluate(host => host.open)) throw new Error('drawer close button did not write open=false')
  await closeDrawers()
  const drawerPlacement = page.locator('.demo-panel').nth(1).locator('antdwc-drawer').first()
  await page.locator('.demo-panel').nth(1).locator('.demo-panel-preview antdwc-button', {hasText: 'bottom'}).click()
  await page.locator('.demo-panel').nth(1).locator('.demo-panel-preview antdwc-button', {hasText: 'Open'}).click()
  await page.waitForTimeout(350)
  const drawerPlacementClass = await drawerPlacement.evaluate(host => host.shadowRoot.querySelector('.ant-drawer')?.className ?? '')
  console.log('drawer placement', JSON.stringify({cls: drawerPlacementClass}))
  if (!drawerPlacementClass.includes('ant-drawer-bottom')) throw new Error(`drawer placement is not bottom: ${drawerPlacementClass}`)
  await closeDrawers()
  const drawerMask = page.locator('.demo-panel').nth(10).locator('antdwc-drawer').first()
  await page.locator('.demo-panel').nth(10).locator('.demo-panel-preview antdwc-button', {hasText: 'No mask'}).click()
  await page.waitForTimeout(350)
  const drawerMaskCount = await drawerMask.evaluate(host => host.shadowRoot.querySelectorAll('.ant-drawer-mask').length)
  if (drawerMaskCount !== 0) throw new Error(`drawer no-mask still renders ${drawerMaskCount} mask(s)`)
  await closeDrawers()
  const drawerForm = page.locator('.demo-panel').nth(6)
  await drawerForm.locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(400)
  await drawerForm.locator('.demo-panel-preview antdwc-button', {hasText: 'Submit'}).click()
  await page.waitForTimeout(500)
  const drawerFormState = await drawerForm.locator('.drawer-demo-state').textContent()
  const drawerFormOpen = await drawerForm.locator('antdwc-drawer').evaluate(host => host.open)
  console.log('drawer form', JSON.stringify({state: drawerFormState, open: drawerFormOpen}))
  if (!drawerFormState?.includes('finish-failed')) throw new Error(`drawer form validation did not fail: ${drawerFormState}`)
  if (drawerFormOpen !== true) throw new Error('drawer form closed on invalid submit')
  await closeDrawers()
  await page.screenshot({path: 'docs/build/site-drawer.png', fullPage: false})

  await page.goto(`${base}#/components/color-picker`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const colorPicker = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    hosts: document.querySelectorAll('.demo-panel antdwc-color-picker').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('color-picker', JSON.stringify(colorPicker))
  if (colorPicker.demos !== 16) throw new Error(`expected 16 color-picker demos, got ${colorPicker.demos}`)
  if (colorPicker.migration !== 0) throw new Error(`color-picker still has ${colorPicker.migration} unmigrated block(s)`)
  if (colorPicker.errors.length) throw new Error(`color-picker demos do not parse:\n${colorPicker.errors.join('\n')}`)
  const colorRunErrors = []
  for (let index = 0; index < colorPicker.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) colorRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('color-picker run', JSON.stringify({errors: colorRunErrors}))
  if (colorRunErrors.length) throw new Error(`color-picker playground failed:\n${colorRunErrors.join('\n')}`)
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForTimeout(500)
  const colorBasic = page.locator('.demo-panel').nth(0).locator('antdwc-color-picker').first()
  await colorBasic.locator('.ant-color-picker-trigger').click()
  await page.waitForTimeout(300)
  if (!await colorBasic.evaluate(host => host.shadowRoot.querySelector('.ant-color-picker-panel'))) {
    throw new Error('color-picker panel did not open')
  }
  const colorControlled = page.locator('.demo-panel').nth(2).locator('antdwc-color-picker').first()
  await colorControlled.locator('.ant-color-picker-trigger').click()
  await page.waitForTimeout(300)
  const colorEdit = await colorControlled.evaluate((host) => {
    const input = host.shadowRoot.querySelector('input.ant-input')
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
    setter?.call(input, 'ff0000')
    input.dispatchEvent(new Event('input', {bubbles: true}))
    input.dispatchEvent(new KeyboardEvent('keydown', {key: 'Enter', code: 'Enter', bubbles: true}))
    return {host: host.value, state: host.closest('.demo-panel').querySelector('.color-picker-demo-state')?.textContent}
  })
  console.log('color-picker controlled', JSON.stringify(colorEdit))
  if (colorEdit.host !== '#ff0000' || !colorEdit.state?.includes('#ff0000')) throw new Error(`color-picker controlled did not sync: ${JSON.stringify(colorEdit)}`)
  const colorPresets = page.locator('.demo-panel').nth(12).locator('antdwc-color-picker').first()
  await colorPresets.locator('.ant-color-picker-trigger').click()
  await page.waitForTimeout(300)
  const colorSwatches = await colorPresets.locator('.ant-color-picker-presets-color').count()
  await colorPresets.locator('.ant-color-picker-presets-color').nth(1).click()
  await page.waitForTimeout(250)
  const colorPresetState = await page.locator('.demo-panel').nth(12).locator('.color-picker-demo-state').textContent()
  console.log('color-picker presets', JSON.stringify({swatches: colorSwatches, state: colorPresetState}))
  if (colorSwatches !== 21) throw new Error(`color-picker presets swatches are wrong: ${colorSwatches}`)
  if (colorPresetState !== 'value=#bae0ff') throw new Error(`color-picker preset state is wrong: ${colorPresetState}`)
  const colorTrigger = page.locator('.demo-panel').nth(8).locator('antdwc-color-picker').first()
  await page.locator('.demo-panel').nth(8).locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(300)
  if (!await colorTrigger.evaluate(host => host.shadowRoot.querySelector('.ant-color-picker-panel'))) {
    throw new Error('color-picker custom trigger did not open the panel')
  }
  const colorClear = page.locator('.demo-panel').nth(7).locator('antdwc-color-picker').first()
  await colorClear.locator('.ant-color-picker-trigger').click()
  await page.waitForTimeout(300)
  await colorClear.locator('.ant-color-picker-clear').click()
  await page.waitForTimeout(300)
  const colorClearState = await page.locator('.demo-panel').nth(7).locator('.color-picker-demo-state').textContent()
  if (colorClearState !== 'cleared') throw new Error(`color-picker clear state is wrong: ${colorClearState}`)
  const colorDisabled = page.locator('.demo-panel').nth(5).locator('antdwc-color-picker').first()
  await colorDisabled.locator('.ant-color-picker-trigger').click()
  await page.waitForTimeout(250)
  if (await colorDisabled.evaluate(host => Boolean(host.shadowRoot.querySelector('.ant-color-picker-panel')))) {
    throw new Error('disabled color-picker opened its panel')
  }
  const colorSemantic = page.locator('.demo-panel').nth(15).locator('antdwc-color-picker').first()
  const colorSemanticStyle = await colorSemantic.evaluate(host => ({
    radius: getComputedStyle(host.shadowRoot.querySelector('.ant-color-picker-trigger')).borderRadius,
    block: getComputedStyle(host.shadowRoot.querySelector('.ant-color-picker-color-block')).backgroundColor,
    text: getComputedStyle(host.shadowRoot.querySelector('.ant-color-picker-trigger-text')).color,
  }))
  console.log('color-picker semantic', JSON.stringify(colorSemanticStyle))
  if (colorSemanticStyle.radius !== '8px' || colorSemanticStyle.block !== 'rgb(246, 255, 237)' || colorSemanticStyle.text !== 'rgb(56, 158, 13)') {
    throw new Error(`color-picker semantic styles are wrong: ${JSON.stringify(colorSemanticStyle)}`)
  }
  await page.evaluate(() => {
    for (const host of document.querySelectorAll('antdwc-color-picker')) host.open = false
  })
  await page.mouse.click(10, 10)
  await page.screenshot({path: 'docs/build/site-color-picker.png', fullPage: false})

  await page.goto(`${base}#/components/message`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const messages = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('message', JSON.stringify(messages))
  if (messages.demos !== 11) throw new Error(`expected 11 message demos, got ${messages.demos}`)
  if (messages.migration !== 0) throw new Error(`message still has ${messages.migration} unmigrated block(s)`)
  if (messages.errors.length) throw new Error(`message demos do not parse:\n${messages.errors.join('\n')}`)
  const messageRunErrors = []
  for (let index = 0; index < messages.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) messageRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('message run', JSON.stringify({errors: messageRunErrors}))
  if (messageRunErrors.length) throw new Error(`message playground failed:\n${messageRunErrors.join('\n')}`)
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForTimeout(400)
  await page.locator('.demo-panel').nth(0).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const messageBasic = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-message-notice').length,
    text: document.querySelector('.ant-message-notice')?.textContent,
  }))
  console.log('message basic', JSON.stringify(messageBasic))
  if (messageBasic.count !== 1 || messageBasic.text !== 'Hello, Antdv Next!') throw new Error(`message basic is wrong: ${JSON.stringify(messageBasic)}`)
  await page.evaluate(() => window.antdwcMessage.destroy())
  await page.locator('.demo-panel').nth(6).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const messageCustom = await page.evaluate(() => {
    const notice = document.querySelector('.ant-message-notice')
    return {className: notice?.className, marginTop: notice ? getComputedStyle(notice).marginTop : ''}
  })
  console.log('message custom', JSON.stringify(messageCustom))
  if (!messageCustom.className?.includes('custom-message') || messageCustom.marginTop !== '200px') {
    throw new Error(`message custom style is wrong: ${JSON.stringify(messageCustom)}`)
  }
  await page.evaluate(() => window.antdwcMessage.destroy())
  await page.locator('.demo-panel').nth(7).locator('.demo-panel-preview antdwc-button').nth(1).click()
  await page.waitForTimeout(250)
  const messageErrorStyle = await page.evaluate(() => {
    const notice = document.querySelector('.ant-message-notice')
    return {background: notice ? getComputedStyle(notice).backgroundColor : '', border: notice ? getComputedStyle(notice).border : ''}
  })
  if (messageErrorStyle.background !== 'rgb(255, 242, 240)' || !messageErrorStyle.border.includes('rgb(255, 204, 199)')) {
    throw new Error(`message error semantic style is wrong: ${JSON.stringify(messageErrorStyle)}`)
  }
  await page.evaluate(() => window.antdwcMessage.destroy())
  await page.locator('.demo-panel').nth(3).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const messageStack = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-message-notice').length,
    stack: document.querySelector('.ant-message')?.className.includes('ant-message-stack'),
    collapsed: document.querySelectorAll('.ant-message-notice-stack-in-threshold').length,
  }))
  console.log('message stack', JSON.stringify(messageStack))
  if (messageStack.count !== 6 || !messageStack.stack || messageStack.collapsed !== 3) {
    throw new Error(`message stack is wrong: ${JSON.stringify(messageStack)}`)
  }
  await page.evaluate(() => window.antdwcMessage.destroy())
  await page.locator('.demo-panel').nth(8).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(2300)
  const messageUpdate = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-message-notice').length,
    text: document.querySelector('.ant-message-notice')?.textContent,
  }))
  console.log('message update', JSON.stringify(messageUpdate))
  if (messageUpdate.count !== 1 || messageUpdate.text !== 'Loaded!') throw new Error(`message update is wrong: ${JSON.stringify(messageUpdate)}`)
  await page.evaluate(() => window.antdwcMessage.destroy())
  await page.locator('.demo-panel').nth(10).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const messageSemantic = await page.evaluate(() => Array.from(document.querySelectorAll('.ant-message-notice')).map(notice => ({
    text: notice.textContent,
    background: getComputedStyle(notice).backgroundColor,
  })))
  console.log('message semantic', JSON.stringify(messageSemantic))
  if (messageSemantic.length !== 2 || messageSemantic[0].background !== 'rgb(246, 255, 237)' || messageSemantic[1].background !== 'rgb(255, 242, 240)') {
    throw new Error(`message semantic styles are wrong: ${JSON.stringify(messageSemantic)}`)
  }
  await page.evaluate(() => window.antdwcMessage.destroy())
  await page.screenshot({path: 'docs/build/site-message.png', fullPage: false})

  await page.goto(`${base}#/components/notification`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const notifications = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('notification', JSON.stringify(notifications))
  if (notifications.demos !== 14) throw new Error(`expected 14 notification demos, got ${notifications.demos}`)
  if (notifications.migration !== 0) throw new Error(`notification still has ${notifications.migration} unmigrated block(s)`)
  if (notifications.errors.length) throw new Error(`notification demos do not parse:\n${notifications.errors.join('\n')}`)
  const notificationRunErrors = []
  for (let index = 0; index < notifications.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) notificationRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('notification run', JSON.stringify({errors: notificationRunErrors}))
  if (notificationRunErrors.length) throw new Error(`notification playground failed:\n${notificationRunErrors.join('\n')}`)
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForTimeout(400)
  await page.locator('.demo-panel').nth(10).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const notificationBasic = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-notification-notice').length,
    text: document.querySelector('.ant-notification-notice')?.textContent,
  }))
  console.log('notification basic', JSON.stringify(notificationBasic))
  if (notificationBasic.count !== 1 || !notificationBasic.text?.includes('Notification Title')) {
    throw new Error(`notification basic is wrong: ${JSON.stringify(notificationBasic)}`)
  }
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.locator('.demo-panel').nth(3).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const notificationActions = await page.evaluate(() => Array.from(document.querySelectorAll('.ant-notification-notice button')).map(button => button.textContent))
  console.log('notification actions', JSON.stringify(notificationActions))
  if (!notificationActions.includes('Destroy All') || !notificationActions.includes('Close')) {
    throw new Error(`notification actions are wrong: ${JSON.stringify(notificationActions)}`)
  }
  await page.getByText('Destroy All', {exact: true}).click()
  await page.waitForTimeout(250)
  if (await page.locator('.ant-notification-notice').count()) throw new Error('notification Destroy All did not close the notice')
  await page.locator('.demo-panel').nth(5).locator('.demo-panel-preview antdwc-button', {hasText: 'top'}).first().click()
  await page.waitForTimeout(250)
  const notificationPlacement = await page.evaluate(() => document.querySelector('.ant-notification')?.className ?? '')
  if (!notificationPlacement.includes('ant-notification-top')) throw new Error(`notification placement is wrong: ${notificationPlacement}`)
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.locator('.demo-panel').nth(6).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const notificationCustom = await page.evaluate(() => {
    const notice = document.querySelector('.ant-notification-notice')
    return {className: notice?.className, width: notice ? getComputedStyle(notice).width : ''}
  })
  console.log('notification custom', JSON.stringify(notificationCustom))
  if (!notificationCustom.className?.includes('custom-notification') || notificationCustom.width !== '600px') {
    throw new Error(`notification custom style is wrong: ${JSON.stringify(notificationCustom)}`)
  }
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.locator('.demo-panel').nth(12).locator('.demo-panel-preview antdwc-button').nth(1).click()
  await page.waitForTimeout(250)
  const notificationStyle = await page.evaluate(() => {
    const notice = document.querySelector('.ant-notification-notice')
    return {background: notice ? getComputedStyle(notice).backgroundColor : '', title: notice ? getComputedStyle(notice.querySelector('.ant-notification-notice-title')).color : ''}
  })
  if (notificationStyle.background !== 'rgb(255, 242, 240)' || notificationStyle.title !== 'rgb(207, 19, 34)') {
    throw new Error(`notification style-class is wrong: ${JSON.stringify(notificationStyle)}`)
  }
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.locator('.demo-panel').nth(7).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(1400)
  const notificationUpdate = await page.evaluate(() => document.querySelector('.ant-notification-notice')?.textContent)
  if (!notificationUpdate?.includes('New Title')) throw new Error(`notification update is wrong: ${notificationUpdate}`)
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.locator('.demo-panel').nth(11).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const notificationProgress = await page.evaluate(() => {
    const progress = document.querySelector('.ant-notification-notice-progress')
    return progress ? getComputedStyle(progress).backgroundImage : ''
  })
  console.log('notification progress', notificationProgress)
  if (!notificationProgress.includes('linear-gradient')) throw new Error(`notification progress color is wrong: ${notificationProgress}`)
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.locator('.demo-panel').nth(13).locator('.demo-panel-preview antdwc-button').click()
  await page.waitForTimeout(250)
  const notificationSemantic = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-notification-notice').length,
    text: document.querySelector('.ant-notification-notice')?.textContent,
    buttons: Array.from(document.querySelectorAll('.ant-notification-notice button')).map(button => button.textContent),
    background: getComputedStyle(document.querySelector('.ant-notification-notice')).backgroundColor,
  }))
  console.log('notification semantic', JSON.stringify(notificationSemantic))
  if (notificationSemantic.count !== 2 || !notificationSemantic.buttons.includes('My Button') || notificationSemantic.background !== 'rgb(246, 255, 237)') {
    throw new Error(`notification semantic is wrong: ${JSON.stringify(notificationSemantic)}`)
  }
  await page.evaluate(() => window.antdwcNotification.destroy())
  await page.screenshot({path: 'docs/build/site-notification.png', fullPage: false})

  await page.goto(`${base}#/components/tree-select`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const treeSelects = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('tree-select', JSON.stringify(treeSelects))
  if (treeSelects.demos !== 14) throw new Error(`expected 14 tree-select demos, got ${treeSelects.demos}`)
  if (treeSelects.migration !== 0) throw new Error(`tree-select still has ${treeSelects.migration} unmigrated block(s)`)
  if (treeSelects.errors.length) throw new Error(`tree-select demos do not parse:\n${treeSelects.errors.join('\n')}`)
  const treeSelectRunErrors = []
  for (let index = 0; index < treeSelects.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) treeSelectRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('tree-select run', JSON.stringify({errors: treeSelectRunErrors}))
  if (treeSelectRunErrors.length) throw new Error(`tree-select playground failed:\n${treeSelectRunErrors.join('\n')}`)
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForTimeout(400)
  const treeAsync = page.locator('.demo-panel').nth(4).locator('antdwc-tree-select')
  await treeAsync.locator('.ant-select-content').click()
  await page.waitForTimeout(200)
  await treeAsync.evaluate((host) => {
    host.shadowRoot.querySelector('.ant-select-tree-switcher')?.dispatchEvent(new MouseEvent('click', {bubbles: true}))
  })
  await page.waitForTimeout(100)
  const treeAsyncLoading = await treeAsync.evaluate(host => host.shadowRoot.querySelectorAll('.ant-select-tree-switcher-loading-icon').length)
  await page.waitForTimeout(600)
  const treeAsyncState = await treeAsync.evaluate(host => ({
    nodes: host.treeData?.length,
    rendered: host.shadowRoot.querySelectorAll('.ant-select-tree-treenode[role="treeitem"]').length,
    state: document.querySelectorAll('.demo-panel')[4].querySelector('.tree-select-demo-state')?.textContent,
  }))
  console.log('tree-select async', JSON.stringify({loading: treeAsyncLoading, ...treeAsyncState}))
  if (treeAsyncLoading < 1 || treeAsyncState.nodes !== 5 || treeAsyncState.rendered !== 5 || treeAsyncState.state !== 'nodes: 5') {
    throw new Error(`tree-select async loadData is wrong: ${JSON.stringify({loading: treeAsyncLoading, ...treeAsyncState})}`)
  }
  const treeSuffix = await page.evaluate(() => {
    const hosts = document.querySelectorAll('.demo-panel')[11].querySelectorAll('antdwc-tree-select')
    return {
      suffixSlot: hosts[0].querySelector('[slot="suffix"]')?.textContent,
      prefix: hosts[1].shadowRoot.querySelector('.ant-select-prefix')?.textContent,
    }
  })
  console.log('tree-select suffix', JSON.stringify(treeSuffix))
  if (treeSuffix.suffixSlot !== '☺' || treeSuffix.prefix !== 'Prefix') {
    throw new Error(`tree-select suffix/prefix is wrong: ${JSON.stringify(treeSuffix)}`)
  }
  const treeStyle = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[12].querySelector('antdwc-tree-select')
    const sr = host.shadowRoot
    return {
      root: sr.querySelector('.ant-select')?.className,
      width: Math.round(sr.querySelector('.ant-select').getBoundingClientRect().width),
      inputSize: getComputedStyle(sr.querySelector('.ant-select-content')).fontSize,
      suffix: getComputedStyle(sr.querySelector('.ant-select-suffix')).color,
    }
  })
  console.log('tree-select style-class', JSON.stringify(treeStyle))
  if (!treeStyle.root?.includes('tree-select-demo-root') || treeStyle.width !== 300 || treeStyle.suffix !== 'rgb(24, 144, 255)') {
    throw new Error(`tree-select style-class is wrong: ${JSON.stringify(treeStyle)}`)
  }
  const treeSemantic = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[13].querySelector('antdwc-tree-select')
    const sr = host.shadowRoot
    return {
      root: sr.querySelector('.ant-select')?.className,
      prefix: sr.querySelector('.ant-select-prefix')?.textContent,
      input: sr.querySelector('.ant-select-input')?.className,
      suffix: sr.querySelector('.ant-select-suffix')?.className,
      popup: sr.querySelector('.ant-select-dropdown')?.className,
      open: host.open,
    }
  })
  console.log('tree-select semantic', JSON.stringify(treeSemantic))
  if (
    !treeSemantic.open ||
    !treeSemantic.root?.includes('tree-select-demo-root') ||
    treeSemantic.prefix !== 'prefix' ||
    !treeSemantic.input?.includes('tree-select-demo-input') ||
    !treeSemantic.popup?.includes('tree-select-demo-popup')
  ) {
    throw new Error(`tree-select semantic classes are wrong: ${JSON.stringify(treeSemantic)}`)
  }
  const treeCounts = await page.evaluate(() => ({
    checkable: document.querySelectorAll('.demo-panel')[3].querySelector('.tree-select-demo-state')?.textContent,
    maxCount: document.querySelectorAll('.demo-panel')[9].querySelector('.tree-select-demo-state')?.textContent,
    maxCountIgnored: document.querySelectorAll('.demo-panel')[10].querySelector('.tree-select-demo-state')?.textContent,
  }))
  console.log('tree-select counts', JSON.stringify(treeCounts))
  if (treeCounts.checkable !== "value: ['0-0-0']" || treeCounts.maxCount !== 'selected: 1 / 3' || treeCounts.maxCountIgnored !== 'selected: 0 / 2 (maxCount ignored)') {
    throw new Error(`tree-select counts are wrong: ${JSON.stringify(treeCounts)}`)
  }
  await page.locator('.demo-panel').nth(13).scrollIntoViewIfNeeded()
  await page.screenshot({path: 'docs/build/site-tree-select.png', fullPage: false})

  await page.goto(`${base}#/components/time-picker`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(600)
  const timePickers = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('time-picker', JSON.stringify(timePickers))
  if (timePickers.demos !== 17) throw new Error(`expected 17 time-picker demos, got ${timePickers.demos}`)
  if (timePickers.migration !== 0) throw new Error(`time-picker still has ${timePickers.migration} unmigrated block(s)`)
  if (timePickers.errors.length) throw new Error(`time-picker demos do not parse:\n${timePickers.errors.join('\n')}`)
  const timePickerRunErrors = []
  for (let index = 0; index < timePickers.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(80)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) timePickerRunErrors.push(`#${index + 1}: ${error.trim()}`)
  }
  console.log('time-picker run', JSON.stringify({errors: timePickerRunErrors}))
  if (timePickerRunErrors.length) throw new Error(`time-picker playground failed:\n${timePickerRunErrors.join('\n')}`)
  await page.reload({waitUntil: 'networkidle'})
  await page.waitForSelector('.demo-panel antdwc-time-picker', {state: 'attached'})
  await page.waitForTimeout(800)
  const timeValues = await page.evaluate(() => ({
    basic: document.querySelectorAll('.demo-panel')[0].querySelector('antdwc-time-picker').shadowRoot.querySelector('input')?.value,
    formatted: Array.from(document.querySelectorAll('.demo-panel')[2].querySelectorAll('antdwc-time-picker, antdwc-time-range-picker')).map(host => Array.from(host.shadowRoot.querySelectorAll('input')).map(input => input.value)),
    sizes: Array.from(document.querySelectorAll('.demo-panel')[3].querySelectorAll('antdwc-time-picker')).map(host => Math.round(host.shadowRoot.querySelector('.ant-picker').getBoundingClientRect().height)),
    twelve: document.querySelectorAll('.demo-panel')[9].querySelector('antdwc-time-picker').shadowRoot.querySelector('input')?.value,
  }))
  console.log('time-picker values', JSON.stringify(timeValues))
  if (timeValues.basic !== '12:08:23' || timeValues.twelve !== '12:08:23 PM') {
    throw new Error(`time-picker values are wrong: ${JSON.stringify(timeValues)}`)
  }
  if (JSON.stringify(timeValues.formatted) !== JSON.stringify([['12:08:23'], ['09:30:00', '18:00:00']])) {
    throw new Error(`time-picker value-format is wrong: ${JSON.stringify(timeValues.formatted)}`)
  }
  if (JSON.stringify(timeValues.sizes) !== JSON.stringify([40, 32, 24])) {
    throw new Error(`time-picker sizes are wrong: ${JSON.stringify(timeValues.sizes)}`)
  }
  await page.evaluate(() => {
    for (const index of [4, 6, 7, 9]) {
      const host = document.querySelectorAll('.demo-panel')[index].querySelector('antdwc-time-picker')
      host.open = true
    }
  })
  await page.waitForTimeout(300)
  const timePanels = await page.evaluate(() => {
    const panel = (index) => document.querySelectorAll('.demo-panel')[index]
    const picker = (index) => panel(index).querySelector('antdwc-time-picker').shadowRoot
    return {
      confirmOk: picker(4).querySelectorAll('.ant-picker-ok').length,
      hideColumns: picker(6).querySelectorAll('.ant-picker-time-panel-column').length,
      minuteCells: picker(7).querySelectorAll('.ant-picker-time-panel-column[data-type="minute"] .ant-picker-time-panel-cell').length,
      secondCells: picker(7).querySelectorAll('.ant-picker-time-panel-column[data-type="second"] .ant-picker-time-panel-cell').length,
      twelveColumns: picker(9).querySelectorAll('.ant-picker-time-panel-column').length,
      twelveMeridiem: picker(9).querySelectorAll('.ant-picker-time-panel-column[data-type="meridiem"]').length,
    }
  })
  console.log('time-picker panels', JSON.stringify(timePanels))
  if (
    timePanels.confirmOk !== 1 ||
    timePanels.hideColumns !== 2 ||
    timePanels.minuteCells !== 4 ||
    timePanels.secondCells !== 6 ||
    timePanels.twelveColumns !== 4 ||
    timePanels.twelveMeridiem !== 1
  ) {
    throw new Error(`time-picker panels are wrong: ${JSON.stringify(timePanels)}`)
  }
  await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[8].querySelector('antdwc-time-picker')
    host.open = true
  })
  await page.waitForTimeout(200)
  const addonState = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[8].querySelector('antdwc-time-picker')
    const slot = host.shadowRoot.querySelector('.ant-picker-footer-extra slot')
    const assigned = slot?.assignedElements({flatten: true}) ?? []
    const wasOpen = host.open
    assigned[0]?.querySelector('antdwc-button')?.click()
    return {extra: Boolean(slot), assigned: assigned.length, label: assigned[0]?.textContent, wasOpen}
  })
  await page.waitForTimeout(250)
  const addonClosed = await page.evaluate(() => document.querySelectorAll('.demo-panel')[8].querySelector('antdwc-time-picker').open)
  console.log('time-picker addon', JSON.stringify({...addonState, open: addonClosed}))
  if (!addonState.extra || addonState.label !== 'OK' || !addonState.wasOpen || addonClosed) {
    throw new Error(`time-picker addon footer is wrong: ${JSON.stringify({...addonState, open: addonClosed})}`)
  }
  const timeLook = await page.evaluate(() => {
    const variantPanel = document.querySelectorAll('.demo-panel')[12]
    const variants = Array.from(variantPanel.querySelectorAll('antdwc-time-picker')).map(host => {
      const picker = host.shadowRoot.querySelector('.ant-picker')
      return {border: getComputedStyle(picker).borderColor, bottom: getComputedStyle(picker).borderBottomColor}
    })
    const status = Array.from(document.querySelectorAll('.demo-panel')[13].querySelectorAll('antdwc-time-picker, antdwc-time-range-picker'))
      .map(host => getComputedStyle(host.shadowRoot.querySelector('.ant-picker')).borderColor)
    const suffix = Array.from(document.querySelectorAll('.demo-panel')[14].querySelectorAll('antdwc-time-picker, antdwc-time-range-picker'))
      .map(host => ({
        prefix: host.shadowRoot.querySelector('.ant-picker-prefix')?.querySelector('slot')?.assignedElements({flatten: true})[0]?.textContent ?? '',
        suffix: host.shadowRoot.querySelector('.ant-picker-suffix')?.querySelector('slot')?.assignedElements({flatten: true})[0]?.textContent ?? '',
      }))
    const style = Array.from(document.querySelectorAll('.demo-panel')[15].querySelectorAll('antdwc-time-picker'))
      .map(host => getComputedStyle(host.shadowRoot.querySelector('.ant-picker')).borderColor)
    return {variants, status, suffix, style}
  })
  console.log('time-picker look', JSON.stringify(timeLook))
  if (timeLook.variants.length !== 4 || timeLook.variants[2].border !== 'rgba(0, 0, 0, 0)' || timeLook.variants[3].bottom !== 'rgb(217, 217, 217)') {
    throw new Error(`time-picker variants are wrong: ${JSON.stringify(timeLook.variants)}`)
  }
  if (JSON.stringify(timeLook.status) !== JSON.stringify(['rgb(255, 77, 79)', 'rgb(250, 173, 20)', 'rgb(255, 77, 79)', 'rgb(250, 173, 20)'])) {
    throw new Error(`time-picker status is wrong: ${JSON.stringify(timeLook.status)}`)
  }
  if (JSON.stringify(timeLook.suffix) !== JSON.stringify([{prefix: '', suffix: '☺'}, {prefix: '☺', suffix: ''}, {prefix: '☺', suffix: ''}])) {
    throw new Error(`time-picker suffix slots are wrong: ${JSON.stringify(timeLook.suffix)}`)
  }
  if (JSON.stringify(timeLook.style) !== JSON.stringify(['rgb(22, 119, 255)', 'rgb(82, 196, 26)'])) {
    throw new Error(`time-picker style-class is wrong: ${JSON.stringify(timeLook.style)}`)
  }
  const timeSemantic = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[16].querySelector('antdwc-time-picker')
    const sr = host.shadowRoot
    const popup = sr.querySelector('.ant-picker-dropdown')
    return {
      root: sr.querySelector('.ant-picker')?.className,
      input: sr.querySelector('input')?.className,
      prefix: sr.querySelector('.ant-picker-prefix')?.className,
      suffix: sr.querySelector('.ant-picker-suffix')?.className,
      popup: popup?.className,
      outline: popup ? getComputedStyle(popup).outlineStyle : '',
      italic: getComputedStyle(sr.querySelector('input')).fontStyle,
      border: getComputedStyle(sr.querySelector('.ant-picker')).borderColor,
    }
  })
  console.log('time-picker semantic', JSON.stringify(timeSemantic))
  if (
    !timeSemantic.root?.includes('time-picker-semantic-root') ||
    !timeSemantic.input?.includes('time-picker-semantic-input') ||
    !timeSemantic.prefix?.includes('time-picker-semantic-prefix') ||
    !timeSemantic.popup?.includes('time-picker-semantic-popup') ||
    timeSemantic.outline !== 'dashed' ||
    timeSemantic.italic !== 'italic' ||
    timeSemantic.border !== 'rgb(22, 119, 255)'
  ) {
    throw new Error(`time-picker semantic classes are wrong: ${JSON.stringify(timeSemantic)}`)
  }
  await page.locator('.demo-panel').nth(16).locator('antdwc-segmented').getByText('range', {exact: true}).click()
  await page.waitForTimeout(250)
  const timeModes = await page.evaluate(() => Array.from(document.querySelectorAll('.demo-panel')[16].querySelectorAll('antdwc-time-picker, antdwc-time-range-picker')).map(host => host.open))
  console.log('time-picker modes', JSON.stringify(timeModes))
  if (JSON.stringify(timeModes) !== JSON.stringify([false, true])) throw new Error(`time-picker semantic switch is wrong: ${JSON.stringify(timeModes)}`)
  await page.locator('.demo-panel').nth(16).scrollIntoViewIfNeeded()
  await page.screenshot({path: 'docs/build/site-time-picker.png', fullPage: false})

  await page.goto(`${base}#/components/tabs`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const tabsPage = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('tabs', JSON.stringify(tabsPage))
  if (tabsPage.demos !== 18) throw new Error(`expected 18 tabs demos, got ${tabsPage.demos}`)
  if (tabsPage.migration !== 0) throw new Error(`tabs still has ${tabsPage.migration} unmigrated block(s)`)
  if (tabsPage.errors.length) throw new Error(`tabs demos do not parse:\n${tabsPage.errors.join('\n')}`)
  const tabsRunErrors = []
  for (let index = 0; index < tabsPage.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) tabsRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('tabs run', JSON.stringify({errors: tabsRunErrors}))
  if (tabsRunErrors.length) throw new Error(`tabs playground failed:\n${tabsRunErrors.join('\n')}`)

  const tabsStructure = await page.evaluate(() => {
    const panels = Array.from(document.querySelectorAll('.demo-panel'))
    const host = index => panels[index].querySelector('antdwc-tabs')
    const shadow = index => host(index).shadowRoot
    const text = node => node?.textContent?.trim() ?? ''
    return {
      basic: {
        tabs: shadow(0).querySelectorAll('.ant-tabs-tab').length,
        active: text(shadow(0).querySelector('.ant-tabs-tab-active')),
      },
      disabled: shadow(1).querySelectorAll('.ant-tabs-tab-disabled').length,
      centered: shadow(2).querySelector('.ant-tabs')?.className.includes('ant-tabs-centered'),
      icon: text(shadow(3).querySelector('.ant-tabs-tab-active')),
      card: shadow(11).querySelector('.ant-tabs')?.className.includes('ant-tabs-card'),
      extra: Array.from(panels[7].querySelectorAll('antdwc-tabs')).map(node =>
        Array.from(node.shadowRoot.querySelectorAll('.ant-tabs-extra-content')).map(item => text(item)).filter(Boolean)),
      editableClose: shadow(12).querySelectorAll('.ant-tabs-tab-remove').length,
      hideAdd: shadow(13).querySelectorAll('.ant-tabs-nav-add').length,
      sticky: shadow(14).querySelectorAll('.tabs-demo-sticky').length,
      drag: shadow(15).querySelectorAll('.tabs-demo-drag').length,
      popupHidden: shadow(10).querySelector('.ant-tabs-dropdown')
        ? getComputedStyle(shadow(10).querySelector('.ant-tabs-dropdown')).display
        : null,
    }
  })
  console.log('tabs structure', JSON.stringify(tabsStructure))
  if (tabsStructure.basic.tabs !== 3 || tabsStructure.basic.active !== 'Tab 1') {
    throw new Error(`tabs basic is wrong: ${JSON.stringify(tabsStructure.basic)}`)
  }
  if (tabsStructure.disabled !== 1 || !tabsStructure.centered || !tabsStructure.card) {
    throw new Error(`tabs variants are wrong: ${JSON.stringify(tabsStructure)}`)
  }
  if (!tabsStructure.icon.includes('🤖') || tabsStructure.editableClose !== 2 || tabsStructure.hideAdd !== 0) {
    throw new Error(`tabs editable/icon setup is wrong: ${JSON.stringify(tabsStructure)}`)
  }
  if (JSON.stringify(tabsStructure.extra) !== JSON.stringify([['Extra Action'], ['Left Extra', 'Right Extra']])) {
    throw new Error(`tabs extra content is wrong: ${JSON.stringify(tabsStructure.extra)}`)
  }
  if (tabsStructure.sticky !== 1 || tabsStructure.drag !== 3 || tabsStructure.popupHidden !== null) {
    throw new Error(`tabs custom bar/popup setup is wrong: ${JSON.stringify(tabsStructure)}`)
  }

  await page.evaluate(() => {
    document.querySelectorAll('.demo-panel')[12].querySelector('antdwc-tabs').shadowRoot.querySelector('.ant-tabs-nav-add').click()
  })
  await page.waitForTimeout(250)
  const tabsEditableAdded = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[12]
    const host = panel.querySelector('antdwc-tabs')
    return {tabs: host.shadowRoot.querySelectorAll('.ant-tabs-tab').length, active: host.shadowRoot.querySelector('.ant-tabs-tab-active')?.textContent, state: panel.querySelector('.tabs-demo-state')?.textContent}
  })
  await page.evaluate(() => {
    document.querySelectorAll('.demo-panel')[12].querySelector('antdwc-tabs').shadowRoot.querySelector('.ant-tabs-tab-active .ant-tabs-tab-remove').click()
  })
  await page.waitForTimeout(250)
  const tabsEditableRemoved = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[12]
    return {tabs: panel.querySelector('antdwc-tabs').shadowRoot.querySelectorAll('.ant-tabs-tab').length, state: panel.querySelector('.tabs-demo-state')?.textContent}
  })
  console.log('tabs editable', JSON.stringify({added: tabsEditableAdded, removed: tabsEditableRemoved}))
  if (tabsEditableAdded.tabs !== 4 || tabsEditableAdded.active !== 'New Tab' || tabsEditableAdded.state !== 'active: newTab0') {
    throw new Error(`tabs editable add is wrong: ${JSON.stringify(tabsEditableAdded)}`)
  }
  if (tabsEditableRemoved.tabs !== 3 || tabsEditableRemoved.state !== 'active: 3') {
    throw new Error(`tabs editable remove is wrong: ${JSON.stringify(tabsEditableRemoved)}`)
  }

  await page.locator('.demo-panel').nth(8).locator('antdwc-radio-group').getByText('large', {exact: true}).click()
  await page.waitForTimeout(250)
  const tabsSizes = await page.evaluate(() => Array.from(document.querySelectorAll('.demo-panel')[8].querySelectorAll('antdwc-tabs')).map(host => ({
    className: host.shadowRoot.querySelector('.ant-tabs')?.className,
    height: getComputedStyle(host.shadowRoot.querySelector('.ant-tabs-tab')).height,
  })))
  console.log('tabs sizes', JSON.stringify(tabsSizes))
  if (tabsSizes.length !== 3 || !tabsSizes.every(size => size.className.includes('ant-tabs-large'))) {
    throw new Error(`tabs size switch is wrong: ${JSON.stringify(tabsSizes)}`)
  }

  await page.locator('.demo-panel').nth(9).locator('antdwc-radio-group').getByText('end', {exact: true}).click()
  await page.waitForTimeout(250)
  const tabsPlacement = await page.evaluate(() => document.querySelectorAll('.demo-panel')[9].querySelector('antdwc-tabs').shadowRoot.querySelector('.ant-tabs')?.className)
  console.log('tabs placement', tabsPlacement)
  if (!tabsPlacement.includes('ant-tabs-right')) throw new Error(`tabs placement switch is wrong: ${tabsPlacement}`)

  await page.locator('.demo-panel').nth(5).locator('antdwc-radio-group').getByText('Vertical', {exact: true}).click()
  await page.waitForTimeout(250)
  const tabsScroll = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[5].querySelector('antdwc-tabs')
    return {
      className: host.shadowRoot.querySelector('.ant-tabs')?.className,
      tabs: host.shadowRoot.querySelectorAll('.ant-tabs-tab').length,
      active: host.shadowRoot.querySelector('.ant-tabs-tab-active')?.textContent,
    }
  })
  console.log('tabs scroll', JSON.stringify(tabsScroll))
  if (!tabsScroll.className.includes('ant-tabs-left') || tabsScroll.tabs !== 30 || tabsScroll.active !== 'Tab 6') {
    throw new Error(`tabs scroll position is wrong: ${JSON.stringify(tabsScroll)}`)
  }

  await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[6].querySelector('antdwc-tabs')
    host.shadowRoot.querySelectorAll('.ant-tabs-tab-btn')[1].click()
  })
  await page.waitForTimeout(250)
  const tabsSlide = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[6]
    const host = panel.querySelector('antdwc-tabs')
    return {
      tabs: host.shadowRoot.querySelectorAll('.ant-tabs-tab').length,
      disabled: host.shadowRoot.querySelectorAll('.ant-tabs-tab-disabled').length,
      active: host.shadowRoot.querySelector('.ant-tabs-tab-active')?.textContent,
      state: panel.querySelector('.tabs-demo-state')?.textContent,
    }
  })
  console.log('tabs slide', JSON.stringify(tabsSlide))
  if (tabsSlide.tabs !== 30 || tabsSlide.disabled !== 1 || tabsSlide.active !== 'Tab-1' || tabsSlide.state !== 'active: 1') {
    throw new Error(`tabs slide is wrong: ${JSON.stringify(tabsSlide)}`)
  }

  await page.locator('.demo-panel').nth(13).getByText('ADD', {exact: true}).click()
  await page.waitForTimeout(250)
  const tabsCustomAdd = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[13]
    const host = panel.querySelector('antdwc-tabs')
    return {
      tabs: host.shadowRoot.querySelectorAll('.ant-tabs-tab').length,
      active: host.shadowRoot.querySelector('.ant-tabs-tab-active')?.textContent,
      state: panel.querySelector('.tabs-demo-state')?.textContent,
    }
  })
  console.log('tabs custom add', JSON.stringify(tabsCustomAdd))
  if (tabsCustomAdd.tabs !== 3 || tabsCustomAdd.active !== 'New Tab' || tabsCustomAdd.state !== 'active: newTab0') {
    throw new Error(`tabs custom add trigger is wrong: ${JSON.stringify(tabsCustomAdd)}`)
  }

  await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[15].querySelector('antdwc-tabs')
    const wrappers = Array.from(host.shadowRoot.querySelectorAll('.tabs-demo-drag'))
    const transfer = new DataTransfer()
    wrappers[0].dispatchEvent(new DragEvent('dragstart', {bubbles: true, dataTransfer: transfer}))
    wrappers[2].dispatchEvent(new DragEvent('dragover', {bubbles: true, cancelable: true, dataTransfer: transfer}))
    wrappers[2].dispatchEvent(new DragEvent('drop', {bubbles: true, cancelable: true, dataTransfer: transfer}))
  })
  await page.waitForTimeout(300)
  const tabsDrag = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[15]
    const host = panel.querySelector('antdwc-tabs')
    return {
      labels: Array.from(host.shadowRoot.querySelectorAll('.ant-tabs-tab')).map(node => node.textContent?.trim()),
      state: panel.querySelector('.tabs-demo-state')?.textContent,
    }
  })
  console.log('tabs drag', JSON.stringify(tabsDrag))
  if (JSON.stringify(tabsDrag.labels) !== JSON.stringify(['Tab 2', 'Tab 3', 'Tab 1']) || !tabsDrag.state.startsWith('order: 2, 3, 1')) {
    throw new Error(`tabs drag reorder is wrong: ${JSON.stringify(tabsDrag)}`)
  }

  await page.evaluate(() => {
    document.querySelectorAll('.demo-panel')[10].querySelector('antdwc-tabs').shadowRoot.querySelector('.ant-tabs-nav-more').click()
  })
  await page.waitForTimeout(250)
  const tabsPopupOpen = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[10].querySelector('antdwc-tabs')
    const dropdown = host.shadowRoot.querySelector('.ant-tabs-dropdown')
    return {display: dropdown ? getComputedStyle(dropdown).display : null, items: host.shadowRoot.querySelectorAll('.tabs-demo-more-item').length}
  })
  console.log('tabs popup', JSON.stringify(tabsPopupOpen))
  if (tabsPopupOpen.display !== 'block' || tabsPopupOpen.items < 10) {
    throw new Error(`tabs popup search did not open: ${JSON.stringify(tabsPopupOpen)}`)
  }
  await page.locator('.demo-panel').nth(10).locator('.tabs-demo-more input').fill('Tab-1')
  await page.waitForTimeout(200)
  const tabsFiltered = await page.evaluate(() => Array.from(document.querySelectorAll('.demo-panel')[10].querySelector('antdwc-tabs').shadowRoot.querySelectorAll('.tabs-demo-more-item'))
    .filter(row => getComputedStyle(row).display !== 'none')
    .map(row => row.textContent))
  console.log('tabs filtered', JSON.stringify(tabsFiltered))
  if (tabsFiltered.length < 5 || !tabsFiltered.every(label => label.startsWith('Tab-1'))) {
    throw new Error(`tabs popup search filter is wrong: ${JSON.stringify(tabsFiltered)}`)
  }
  await page.locator('.demo-panel').nth(10).locator('.tabs-demo-more-item').first().click()
  await page.waitForTimeout(250)
  const expectedPopupKey = Number(tabsFiltered[0].replace('Tab-', ''))
  const tabsPopupAfter = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[10]
    const host = panel.querySelector('antdwc-tabs')
    const dropdown = host.shadowRoot.querySelector('.ant-tabs-dropdown')
    return {
      active: host.shadowRoot.querySelector('.ant-tabs-tab-active')?.textContent,
      state: panel.querySelector('.tabs-demo-state')?.textContent,
      display: dropdown ? getComputedStyle(dropdown).display : null,
    }
  })
  console.log('tabs popup after', JSON.stringify(tabsPopupAfter))
  if (tabsPopupAfter.active !== tabsFiltered[0] || tabsPopupAfter.state !== `active: ${expectedPopupKey}` || tabsPopupAfter.display !== 'none') {
    throw new Error(`tabs popup selection is wrong: ${JSON.stringify(tabsPopupAfter)}`)
  }

  const tabsStyles = await page.evaluate(() => Array.from(document.querySelectorAll('.demo-panel')[16].querySelectorAll('antdwc-tabs')).map(host => {
    const shadow = host.shadowRoot
    const style = (selector, property) => getComputedStyle(shadow.querySelector(selector))[property]
    return {
      borderStyle: style('.ant-tabs', 'borderStyle'),
      padding: style('.ant-tabs', 'padding'),
      headerBackground: style('.ant-tabs-nav', 'backgroundColor'),
      itemWeight: style('.ant-tabs-tab', 'fontWeight'),
      inkHeight: style('.ant-tabs-ink-bar', 'height'),
      inkVisible: style('.ant-tabs-ink-bar', 'visibility'),
      bodyBackground: style('.ant-tabs-body', 'backgroundColor'),
      contentPadding: style('.ant-tabs-content', 'padding'),
      rootBackground: style('.ant-tabs', 'backgroundColor'),
    }
  }))
  console.log('tabs styles', JSON.stringify(tabsStyles, null, 1))
  if (tabsStyles.length !== 2) throw new Error(`expected 2 style-class tabs, got ${tabsStyles.length}`)
  if (
    tabsStyles[0].borderStyle !== 'dashed' ||
    tabsStyles[0].padding !== '16px' ||
    tabsStyles[0].headerBackground !== 'rgba(245, 245, 245, 0.5)' ||
    tabsStyles[0].itemWeight !== '700' ||
    tabsStyles[0].inkHeight !== '4px' ||
    tabsStyles[0].inkVisible !== 'visible' ||
    tabsStyles[0].bodyBackground !== 'rgba(230, 247, 255, 0.8)' ||
    tabsStyles[0].contentPadding !== '16px'
  ) {
    throw new Error(`tabs style-class object is wrong: ${JSON.stringify(tabsStyles[0])}`)
  }
  if (tabsStyles[1].rootBackground !== 'rgba(250, 250, 250, 0.8)') {
    throw new Error(`tabs style-class function is wrong: ${JSON.stringify(tabsStyles[1])}`)
  }

  const tabsSemantic = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[17].querySelector('antdwc-tabs')
    const shadow = host.shadowRoot
    return {
      root: shadow.querySelector('.ant-tabs')?.className,
      header: shadow.querySelector('.ant-tabs-nav')?.className,
      body: shadow.querySelector('.ant-tabs-body')?.className,
      content: shadow.querySelector('.ant-tabs-content')?.className,
      popup: shadow.querySelector('.ant-tabs-dropdown')?.className,
      remove: shadow.querySelectorAll('.tabs-semantic-remove').length,
      border: getComputedStyle(shadow.querySelector('.ant-tabs')).border,
      bodyBackground: getComputedStyle(shadow.querySelector('.ant-tabs-body')).backgroundColor,
      contentPadding: getComputedStyle(shadow.querySelector('.ant-tabs-content')).padding,
      popupBackground: getComputedStyle(shadow.querySelector('.ant-tabs-dropdown')).backgroundColor,
    }
  })
  console.log('tabs semantic', JSON.stringify(tabsSemantic))
  if (
    !tabsSemantic.root?.includes('tabs-semantic-root') ||
    !tabsSemantic.header?.includes('tabs-semantic-header') ||
    !tabsSemantic.body?.includes('tabs-semantic-body') ||
    !tabsSemantic.content?.includes('tabs-semantic-content') ||
    !tabsSemantic.popup?.includes('tabs-semantic-popup') ||
    tabsSemantic.remove < 29 ||
    tabsSemantic.border !== '2px solid rgb(22, 119, 255)' ||
    tabsSemantic.bodyBackground !== 'rgba(22, 119, 255, 0.03)' ||
    tabsSemantic.contentPadding !== '12px' ||
    tabsSemantic.popupBackground !== 'rgb(255, 255, 255)'
  ) {
    throw new Error(`tabs semantic classes are wrong: ${JSON.stringify(tabsSemantic)}`)
  }
  await page.locator('.demo-panel').nth(17).scrollIntoViewIfNeeded()
  await page.screenshot({path: 'docs/build/site-tabs.png', fullPage: false})

  await page.goto(`${base}#/components/modal`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const modalPage = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('modal', JSON.stringify(modalPage))
  if (modalPage.demos !== 18) throw new Error(`expected 18 modal demos, got ${modalPage.demos}`)
  if (modalPage.migration !== 0) throw new Error(`modal still has ${modalPage.migration} unmigrated block(s)`)
  if (modalPage.errors.length) throw new Error(`modal demos do not parse:\n${modalPage.errors.join('\n')}`)
  const modalRunErrors = []
  for (let index = 0; index < modalPage.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) modalRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('modal run', JSON.stringify({errors: modalRunErrors}))
  if (modalRunErrors.length) throw new Error(`modal playground failed:\n${modalRunErrors.join('\n')}`)

  const openModal = async (index, hostIndex = 0, buttonIndex = 0) => {
    await page.evaluate(({index, hostIndex, buttonIndex}) => {
      const panel = document.querySelectorAll('.demo-panel')[index]
      const button = panel.querySelectorAll('antdwc-button')[buttonIndex]
      button?.click()
      const host = panel.querySelectorAll('antdwc-modal')[hostIndex]
      if (host) host.open = true
    }, {index, hostIndex, buttonIndex})
    await page.waitForTimeout(300)
  }
  const closeModal = async (index, hostIndex = 0) => {
    await page.evaluate(({index, hostIndex}) => {
      const host = document.querySelectorAll('.demo-panel')[index].querySelectorAll('antdwc-modal')[hostIndex]
      host?.shadowRoot?.querySelector('.ant-modal-close')?.click()
      if (host) host.open = false
    }, {index, hostIndex})
    await page.waitForTimeout(300)
  }
  const modalState = index => page.evaluate(index => {
    const panel = document.querySelectorAll('.demo-panel')[index]
    return panel.querySelector('.modal-demo-state')?.textContent
  }, index)

  await openModal(0)
  const modalBasic = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[0].querySelector('antdwc-modal')
    const shadow = host.shadowRoot
    const slotText = selector => shadow.querySelector(selector)?.assignedNodes().map(node => node.textContent).join('') ?? ''
    const modal = shadow.querySelector('.ant-modal')
    return {
      title: slotText('.ant-modal-title slot'),
      body: slotText('.ant-modal-body slot:not([name])'),
      footer: shadow.querySelector('.ant-modal-footer')?.textContent,
      width: getComputedStyle(modal).width,
    }
  })
  console.log('modal basic', JSON.stringify(modalBasic))
  if (modalBasic.title !== 'Basic Modal' || !modalBasic.body.includes('Some contents') || modalBasic.footer !== 'CancelOK' || modalBasic.width !== '520px') {
    throw new Error(`modal basic is wrong: ${JSON.stringify(modalBasic)}`)
  }
  await closeModal(0)
  if (await modalState(0) !== 'open=false') throw new Error(`modal basic state did not close: ${await modalState(0)}`)

  await openModal(1)
  await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[1].querySelector('antdwc-modal')
    host.shadowRoot.querySelector('.ant-modal-footer .ant-btn-primary').click()
  })
  await page.waitForTimeout(350)
  const modalAsyncLoading = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[1].querySelector('antdwc-modal')
    return {
      loading: host.confirmLoading,
      open: host.open,
      text: host.shadowRoot.querySelector('.ant-modal-body slot')?.assignedNodes().map(node => node.textContent).join(''),
    }
  })
  console.log('modal async', JSON.stringify(modalAsyncLoading))
  if (!modalAsyncLoading.loading || !modalAsyncLoading.open) throw new Error(`modal async did not enter loading: ${JSON.stringify(modalAsyncLoading)}`)
  await page.waitForTimeout(2100)
  if (await modalState(1) !== 'closed after async confirm') throw new Error(`modal async did not close: ${await modalState(1)}`)

  await openModal(2)
  const modalFooter = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[2].querySelector('antdwc-modal')
    const slot = host.shadowRoot.querySelector('.ant-modal-footer slot[name="footer"]')
    return slot?.assignedNodes().map(node => node.textContent).join('')
  })
  console.log('modal footer', JSON.stringify(modalFooter))
  if (modalFooter !== 'ReturnSubmitSearch on Google') throw new Error(`modal footer slot is wrong: ${modalFooter}`)
  await closeModal(2)

  await openModal(3, 0, 0)
  const modalMaskBlur = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[3]
    const mask = panel.querySelector('antdwc-modal').shadowRoot.querySelector('.ant-modal-mask')
    return {className: mask.className, filter: getComputedStyle(mask).backdropFilter}
  })
  console.log('modal mask blur', JSON.stringify(modalMaskBlur))
  if (!modalMaskBlur.className.includes('ant-modal-mask-blur') || !modalMaskBlur.filter.includes('blur')) {
    throw new Error(`modal blur mask is wrong: ${JSON.stringify(modalMaskBlur)}`)
  }
  await closeModal(3)
  await openModal(3, 0, 1)
  const modalMaskDim = await page.evaluate(() => {
    const panel = document.querySelectorAll('.demo-panel')[3]
    const mask = panel.querySelector('antdwc-modal').shadowRoot.querySelector('.ant-modal-mask')
    return {className: mask.className, filter: getComputedStyle(mask).backdropFilter}
  })
  console.log('modal mask dim', JSON.stringify(modalMaskDim))
  if (modalMaskDim.className.includes('ant-modal-mask-blur') || modalMaskDim.filter !== 'none') {
    throw new Error(`modal dim mask is wrong: ${JSON.stringify(modalMaskDim)}`)
  }
  await closeModal(3)
  await openModal(3, 0, 2)
  const modalMaskNone = await page.evaluate(() => Boolean(document.querySelectorAll('.demo-panel')[3].querySelector('antdwc-modal').shadowRoot.querySelector('.ant-modal-mask')))
  console.log('modal mask none', modalMaskNone)
  if (modalMaskNone) throw new Error('modal no-mask still renders a mask')
  await closeModal(3)

  await openModal(4)
  const modalLoading = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[4].querySelector('antdwc-modal')
    return {
      loading: host.loading,
      skeleton: host.shadowRoot.querySelectorAll('.ant-skeleton').length,
      open: host.open,
    }
  })
  console.log('modal loading', JSON.stringify(modalLoading))
  if (!modalLoading.loading || !modalLoading.open || modalLoading.skeleton < 1) throw new Error(`modal loading skeleton is wrong: ${JSON.stringify(modalLoading)}`)
  await page.waitForTimeout(2100)
  const modalLoadingDone = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[4].querySelector('antdwc-modal')
    return {
      loading: host.loading,
      body: host.shadowRoot.querySelector('.ant-modal-body slot')?.assignedNodes().map(node => node.textContent).join(''),
      footer: host.shadowRoot.querySelector('.ant-modal-footer slot')?.assignedNodes().map(node => node.textContent).join(''),
    }
  })
  console.log('modal loading done', JSON.stringify(modalLoadingDone))
  if (modalLoadingDone.loading || !modalLoadingDone.body.includes('Some contents') || modalLoadingDone.footer !== 'Reload') {
    throw new Error(`modal loading did not finish: ${JSON.stringify(modalLoadingDone)}`)
  }
  await closeModal(4)

  await openModal(5)
  const modalFooterRender = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[5].querySelector('antdwc-modal')
    const footer = host.shadowRoot.querySelector('.ant-modal-footer')
    const custom = footer.querySelector('antdwc-button')
    return {
      text: footer.textContent,
      customShadow: Boolean(custom?.shadowRoot),
      customText: custom?.textContent,
    }
  })
  console.log('modal footer render', JSON.stringify(modalFooterRender))
  if (!modalFooterRender.text.includes('Custom Button') || !modalFooterRender.text.includes('CancelOK') || !modalFooterRender.customShadow || modalFooterRender.customText !== 'Custom Button') {
    throw new Error(`modal footer render is wrong: ${JSON.stringify(modalFooterRender)}`)
  }
  await closeModal(5)

  await openModal(7)
  const modalLocale = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[7].querySelector('antdwc-modal')
    const footer = host.shadowRoot.querySelector('.ant-modal-footer')
    return {
      ok: footer.querySelector('slot[name="okText"]')?.assignedNodes().map(node => node.textContent).join(''),
      cancel: footer.querySelector('slot[name="cancelText"]')?.assignedNodes().map(node => node.textContent).join(''),
    }
  })
  console.log('modal locale', JSON.stringify(modalLocale))
  if (modalLocale.ok !== '确定' || modalLocale.cancel !== '取消') throw new Error(`modal locale slots are wrong: ${JSON.stringify(modalLocale)}`)
  await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[7].querySelector('antdwc-modal')
    host.shadowRoot.querySelector('.ant-modal-footer .ant-btn-default').click()
  })
  await page.waitForTimeout(300)
  if (await modalState(7) !== 'closed by cancelText') throw new Error(`modal locale cancel did not update state: ${await modalState(7)}`)

  await page.evaluate(() => {
    document.querySelectorAll('.demo-panel')[8].querySelector('antdwc-button').click()
  })
  await page.waitForTimeout(1200)
  const modalManualMid = await page.evaluate(() => ({
    state: document.querySelectorAll('.demo-panel')[8].querySelector('.modal-demo-state')?.textContent,
    count: document.querySelectorAll('.ant-modal-confirm').length,
  }))
  console.log('modal manual mid', JSON.stringify(modalManualMid))
  if (!modalManualMid.state?.startsWith('destroy after') || modalManualMid.count !== 1) throw new Error(`modal manual update is wrong: ${JSON.stringify(modalManualMid)}`)
  await page.waitForTimeout(4300)
  const modalManualEnd = await page.evaluate(() => ({
    state: document.querySelectorAll('.demo-panel')[8].querySelector('.modal-demo-state')?.textContent,
    count: document.querySelectorAll('.ant-modal-confirm').length,
  }))
  console.log('modal manual end', JSON.stringify(modalManualEnd))
  if (modalManualEnd.state !== 'destroyed' || modalManualEnd.count !== 0) throw new Error(`modal manual destroy is wrong: ${JSON.stringify(modalManualEnd)}`)

  await openModal(9, 0, 0)
  const modalPositionTop = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[9].querySelectorAll('antdwc-modal')[0]
    const container = host.shadowRoot.querySelector('.ant-modal-container')
    return {y: Math.round(container.getBoundingClientRect().y), marginTop: getComputedStyle(container).marginTop}
  })
  console.log('modal position top', JSON.stringify(modalPositionTop))
  if (modalPositionTop.y < 10 || modalPositionTop.y > 40) throw new Error(`modal top position is wrong: ${JSON.stringify(modalPositionTop)}`)
  await closeModal(9, 0)
  await openModal(9, 1, 1)
  const modalPositionCenter = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[9].querySelectorAll('antdwc-modal')[1]
    const modal = host.shadowRoot.querySelector('.ant-modal')
    return {top: getComputedStyle(modal).top, class: modal.className}
  })
  console.log('modal position center', JSON.stringify(modalPositionCenter))
  if (modalPositionCenter.top !== '0px') throw new Error(`modal centered position is wrong: ${JSON.stringify(modalPositionCenter)}`)
  await closeModal(9, 1)

  await openModal(10)
  const modalButtonProps = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[10].querySelector('antdwc-modal')
    return Array.from(host.shadowRoot.querySelectorAll('.ant-modal-footer button')).map(button => button.disabled)
  })
  console.log('modal button props', JSON.stringify(modalButtonProps))
  if (JSON.stringify(modalButtonProps) !== JSON.stringify([true, true])) throw new Error(`modal footer button props are wrong: ${JSON.stringify(modalButtonProps)}`)
  await closeModal(10)

  await openModal(11)
  const modalRender = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[11].querySelector('antdwc-modal')
    const wrapper = host.shadowRoot.querySelector('.ant-modal-render > div')
    return {padding: getComputedStyle(wrapper).padding, background: getComputedStyle(wrapper).backgroundColor}
  })
  console.log('modal render', JSON.stringify(modalRender))
  if (modalRender.padding !== '8px' || modalRender.background !== 'rgba(245, 245, 245, 0.7)') {
    throw new Error(`modal modalRender wrapper is wrong: ${JSON.stringify(modalRender)}`)
  }
  await closeModal(11)

  await openModal(12)
  const modalWidth1000 = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[12].querySelectorAll('antdwc-modal')[0]
    return getComputedStyle(host.shadowRoot.querySelector('.ant-modal')).width
  })
  console.log('modal width 1000', modalWidth1000)
  if (modalWidth1000 !== '1000px') throw new Error(`modal fixed width is wrong: ${modalWidth1000}`)
  await closeModal(12, 0)
  await openModal(12, 1, 1)
  const modalWidthResponsive = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[12].querySelectorAll('antdwc-modal')[1]
    return parseFloat(getComputedStyle(host.shadowRoot.querySelector('.ant-modal')).width)
  })
  console.log('modal width responsive', modalWidthResponsive)
  if (modalWidthResponsive < 500 || modalWidthResponsive >= 1000) throw new Error(`modal responsive width is wrong: ${modalWidthResponsive}`)
  await closeModal(12, 1)

  await page.evaluate(() => document.querySelectorAll('.demo-panel')[13].querySelector('antdwc-button').click())
  await page.waitForTimeout(300)
  const modalStaticInfo = await page.evaluate(() => ({
    className: document.querySelector('.ant-modal-confirm')?.className,
    text: document.querySelector('.ant-modal-confirm')?.textContent,
  }))
  console.log('modal static info', JSON.stringify(modalStaticInfo))
  if (!modalStaticInfo.className?.includes('ant-modal-confirm-info') || !modalStaticInfo.text?.includes('This is a notification message')) {
    throw new Error(`modal static info is wrong: ${JSON.stringify(modalStaticInfo)}`)
  }
  await page.evaluate(() => window.antdwcModal.destroyAll())
  await page.waitForTimeout(400)

  await page.evaluate(() => document.querySelectorAll('.demo-panel')[14].querySelector('antdwc-button').click())
  await page.waitForTimeout(300)
  const modalConfirm = await page.evaluate(() => ({
    text: document.querySelector('.ant-modal-confirm')?.textContent,
    icon: document.querySelector('.modal-demo-warn-icon')?.className,
  }))
  console.log('modal confirm', JSON.stringify(modalConfirm))
  if (!modalConfirm.text?.includes('Do you want to delete these items?') || modalConfirm.icon !== 'modal-demo-warn-icon') {
    throw new Error(`modal confirm is wrong: ${JSON.stringify(modalConfirm)}`)
  }
  await page.evaluate(() => window.antdwcModal.destroyAll())
  await page.waitForTimeout(400)
  await page.evaluate(() => document.querySelectorAll('.demo-panel')[14].querySelectorAll('antdwc-button')[3].click())
  await page.waitForTimeout(300)
  const modalConfirmDisabled = await page.evaluate(() => Array.from(document.querySelectorAll('.ant-modal-confirm-btns button')).map(button => button.disabled))
  console.log('modal confirm disabled', JSON.stringify(modalConfirmDisabled))
  if (JSON.stringify(modalConfirmDisabled) !== JSON.stringify([false, true])) throw new Error(`modal confirm disabled OK is wrong: ${JSON.stringify(modalConfirmDisabled)}`)
  await page.evaluate(() => window.antdwcModal.destroyAll())
  await page.waitForTimeout(400)

  await page.evaluate(() => document.querySelectorAll('.demo-panel')[15].querySelector('antdwc-button').click())
  await page.waitForTimeout(1400)
  const modalRouterOpen = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-modal-confirm').length,
    state: document.querySelectorAll('.demo-panel')[15].querySelector('.modal-demo-state')?.textContent,
  }))
  console.log('modal router', JSON.stringify(modalRouterOpen))
  if (modalRouterOpen.count !== 3 || modalRouterOpen.state !== 'opened 3') throw new Error(`modal destroyAll demo did not open 3 dialogs: ${JSON.stringify(modalRouterOpen)}`)
  await page.evaluate(() => {
    const button = Array.from(document.querySelectorAll('.ant-modal-confirm')).flatMap(node => Array.from(node.querySelectorAll('antdwc-button'))).find(item => item.textContent === 'Click to destroy All')
    button?.click()
  })
  await page.waitForTimeout(500)
  const modalRouterClosed = await page.evaluate(() => ({
    count: document.querySelectorAll('.ant-modal-confirm').length,
    state: document.querySelectorAll('.demo-panel')[15].querySelector('.modal-demo-state')?.textContent,
  }))
  console.log('modal router closed', JSON.stringify(modalRouterClosed))
  if (modalRouterClosed.count !== 0 || modalRouterClosed.state !== 'destroyed all after 3') {
    throw new Error(`modal destroyAll did not close all dialogs: ${JSON.stringify(modalRouterClosed)}`)
  }
  await page.evaluate(() => window.antdwcModal.destroyAll())

  await openModal(16, 0, 0)
  const modalStyleObject = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[16].querySelectorAll('antdwc-modal')[0]
    const shadow = host.shadowRoot
    const container = shadow.querySelector('.ant-modal-container')
    const mask = shadow.querySelector('.ant-modal-mask')
    return {
      className: container.className,
      radius: getComputedStyle(container).borderRadius,
      padding: getComputedStyle(container).padding,
      footer: Boolean(shadow.querySelector('.ant-modal-footer')),
      mask: getComputedStyle(mask).backgroundImage,
    }
  })
  console.log('modal style object', JSON.stringify(modalStyleObject))
  if (!modalStyleObject.className.includes('modal-demo-custom-container') || modalStyleObject.radius !== '10px' || modalStyleObject.padding !== '10px' || modalStyleObject.footer || !modalStyleObject.mask.includes('linear-gradient')) {
    throw new Error(`modal object styles are wrong: ${JSON.stringify(modalStyleObject)}`)
  }
  await closeModal(16, 0)

  await openModal(16, 1, 1)
  const modalStyleFunction = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[16].querySelectorAll('antdwc-modal')[1]
    const shadow = host.shadowRoot
    const container = shadow.querySelector('.ant-modal-container')
    const footer = shadow.querySelector('.ant-modal-footer')
    const mask = shadow.querySelector('.ant-modal-mask')
    return {
      radius: getComputedStyle(container).borderRadius,
      borderColor: getComputedStyle(container).borderColor,
      footerBackground: getComputedStyle(footer).backgroundColor,
      footerPadding: getComputedStyle(footer).padding,
      maskFilter: getComputedStyle(mask).backdropFilter,
    }
  })
  console.log('modal style function', JSON.stringify(modalStyleFunction))
  if (modalStyleFunction.radius !== '14px' || modalStyleFunction.borderColor !== 'rgb(204, 204, 204)' || modalStyleFunction.footerBackground !== 'rgb(250, 250, 250)' || modalStyleFunction.footerPadding !== '16px 10px' || !modalStyleFunction.maskFilter.includes('blur')) {
    throw new Error(`modal function styles are wrong: ${JSON.stringify(modalStyleFunction)}`)
  }
  await closeModal(16, 1)

  await page.locator('.demo-panel').nth(17).scrollIntoViewIfNeeded()
  await page.waitForTimeout(300)
  const modalSemantic = await page.evaluate(() => {
    const host = document.querySelectorAll('.demo-panel')[17].querySelector('antdwc-modal')
    const shadow = host.shadowRoot
    const pick = selector => {
      const node = shadow.querySelector(selector)
      return node ? {
        className: node.className,
        background: getComputedStyle(node).backgroundColor,
        color: getComputedStyle(node).color,
        width: getComputedStyle(node).width,
      } : null
    }
    return {
      root: pick('.modal-semantic-root'),
      mask: pick('.modal-semantic-mask'),
      container: pick('.modal-semantic-container'),
      wrapper: pick('.modal-semantic-wrapper'),
      header: pick('.modal-semantic-header'),
      title: pick('.modal-semantic-title'),
      body: pick('.modal-semantic-body'),
      footer: pick('.modal-semantic-footer'),
      close: pick('.modal-semantic-close'),
    }
  })
  console.log('modal semantic', JSON.stringify(modalSemantic))
  if (
    !modalSemantic.root?.className.includes('modal-semantic-root') ||
    !modalSemantic.mask?.className.includes('modal-semantic-mask') ||
    !modalSemantic.container?.className.includes('modal-semantic-container') ||
    !modalSemantic.wrapper?.className.includes('modal-semantic-wrapper') ||
    !modalSemantic.header?.className.includes('modal-semantic-header') ||
    !modalSemantic.title?.className.includes('modal-semantic-title') ||
    !modalSemantic.body?.className.includes('modal-semantic-body') ||
    !modalSemantic.footer?.className.includes('modal-semantic-footer') ||
    !modalSemantic.close?.className.includes('modal-semantic-close') ||
    modalSemantic.root.background !== 'rgb(250, 250, 250)' ||
    modalSemantic.mask.background !== 'rgba(22, 119, 255, 0.08)' ||
    modalSemantic.header.background !== 'rgb(255, 251, 230)' ||
    modalSemantic.title.color !== 'rgb(9, 88, 217)' ||
    modalSemantic.body.background !== 'rgb(246, 255, 237)' ||
    modalSemantic.footer.background !== 'rgb(255, 240, 246)' ||
    modalSemantic.close.color !== 'rgb(207, 19, 34)' ||
    modalSemantic.container.width !== '300px'
  ) {
    throw new Error(`modal semantic slots are wrong: ${JSON.stringify(modalSemantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-modal.png', fullPage: false})

  await page.goto(`${base}#/components/menu`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const menuPage = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('menu', JSON.stringify(menuPage))
  if (menuPage.demos !== 14) throw new Error(`expected 14 menu demos, got ${menuPage.demos}`)
  if (menuPage.migration !== 0) throw new Error(`menu still has ${menuPage.migration} unmigrated block(s)`)
  if (menuPage.errors.length) throw new Error(`menu demos do not parse:\n${menuPage.errors.join('\n')}`)
  const menuRunErrors = []
  for (let index = 0; index < menuPage.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) menuRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('menu run', JSON.stringify({errors: menuRunErrors}))
  if (menuRunErrors.length) throw new Error(`menu playground failed:\n${menuRunErrors.join('\n')}`)

  const menuDemoPanel = index => page.locator('.demo-panel').nth(index).locator('.demo-panel-preview')
  const menuWidth = index => menuDemoPanel(index).evaluate(root => {
    const host = root.querySelector('antdwc-menu')
    const menu = host?.shadowRoot?.querySelector('.ant-menu')
    return {
      width: menu ? Math.round(menu.getBoundingClientRect().width) : 0,
      classes: menu?.className ?? '',
      inlineCollapsed: host?.inlineCollapsed,
    }
  })

  const collapsedInitial = await menuWidth(2)
  await menuDemoPanel(2).locator('antdwc-button').click()
  await page.waitForTimeout(350)
  const collapsed = await menuWidth(2)
  console.log('menu inline collapsed', JSON.stringify({collapsedInitial, collapsed}))
  if (collapsedInitial.width !== 256) throw new Error(`menu inline width should start at 256, got ${collapsedInitial.width}`)
  if (collapsed.width !== 80 || !collapsed.classes.includes('ant-menu-inline-collapsed') || !collapsed.inlineCollapsed) {
    throw new Error(`menu inline collapsed is wrong: ${JSON.stringify(collapsed)}`)
  }
  await menuDemoPanel(2).locator('antdwc-button').click()
  await page.waitForTimeout(250)

  await menuDemoPanel(3).locator('antdwc-button').click()
  await page.waitForTimeout(350)
  const tooltipWidth = await menuWidth(3)
  await menuDemoPanel(3).scrollIntoViewIfNeeded()
  const tooltipPoint = await menuDemoPanel(3).evaluate(root => {
    const item = root.querySelector('antdwc-menu')?.shadowRoot?.querySelector('.ant-menu-item')
    const box = item?.getBoundingClientRect()
    return box ? {x: box.x + box.width / 2, y: box.y + box.height / 2} : null
  })
  if (!tooltipPoint) throw new Error('menu tooltip item is missing')
  await page.mouse.move(tooltipPoint.x, tooltipPoint.y)
  await page.waitForTimeout(700)
  const tooltipText = await page.evaluate(() => [...document.querySelectorAll('.ant-tooltip')]
    .filter(node => node.getClientRects().length)
    .map(node => node.textContent?.trim())
    .filter(Boolean))
  console.log('menu tooltip', JSON.stringify({width: tooltipWidth.width, tooltipText}))
  if (tooltipWidth.width !== 80 || !tooltipText.some(text => text.includes('Option 1'))) {
    throw new Error(`menu collapsed tooltip is wrong: ${JSON.stringify({tooltipWidth, tooltipText})}`)
  }

  await menuDemoPanel(9).scrollIntoViewIfNeeded()
  const sfcState = () => menuDemoPanel(9).evaluate(root => {
    const host = root.querySelector('antdwc-menu')
    const menu = host?.shadowRoot?.querySelector('.ant-menu')
    return {
      openKeys: host?.openKeys,
      collapsed: host?.inlineCollapsed,
      mode: host?.mode,
      width: menu ? Math.round(menu.getBoundingClientRect().width) : 0,
      switches: [...root.querySelectorAll('antdwc-switch')].map(node => ({checked: node.checked, disabled: node.disabled})),
    }
  })
  const sfcInitial = await sfcState()
  await menuDemoPanel(9).locator('antdwc-switch').nth(1).click()
  await page.waitForTimeout(350)
  const sfcCollapsed = await sfcState()
  await menuDemoPanel(9).locator('antdwc-switch').nth(1).click()
  await page.waitForTimeout(350)
  const sfcExpanded = await sfcState()
  await menuDemoPanel(9).locator('antdwc-switch').nth(2).click()
  await page.waitForTimeout(350)
  const sfcClosedAll = await sfcState()
  await menuDemoPanel(9).locator('antdwc-switch').nth(2).click()
  await page.waitForTimeout(350)
  const sfcOpenAll = await sfcState()
  await menuDemoPanel(9).locator('antdwc-switch').nth(0).click()
  await page.waitForTimeout(350)
  const sfcVertical = await sfcState()
  console.log('menu sfc', JSON.stringify({sfcInitial, sfcCollapsed, sfcExpanded, sfcClosedAll, sfcOpenAll, sfcVertical}))
  if (!sfcInitial.openKeys?.includes('sub1') || !sfcInitial.switches[2]?.checked) {
    throw new Error(`menu sfc initial state is wrong: ${JSON.stringify(sfcInitial)}`)
  }
  if (sfcCollapsed.collapsed !== true || sfcCollapsed.width !== 80 || sfcCollapsed.openKeys?.length) {
    throw new Error(`menu sfc collapse is wrong: ${JSON.stringify(sfcCollapsed)}`)
  }
  if (sfcExpanded.collapsed !== false || sfcExpanded.width !== 256 || !sfcExpanded.openKeys?.includes('sub1') || !sfcExpanded.switches[2]?.checked) {
    throw new Error(`menu sfc expand is wrong: ${JSON.stringify(sfcExpanded)}`)
  }
  if (sfcClosedAll.switches[2]?.checked || sfcClosedAll.openKeys?.length) {
    throw new Error(`menu sfc expand switch did not close: ${JSON.stringify(sfcClosedAll)}`)
  }
  if (!sfcOpenAll.switches[2]?.checked || !['sub1', 'sub1-2', 'sub2'].every(key => sfcOpenAll.openKeys?.includes(key))) {
    throw new Error(`menu sfc expand all is wrong: ${JSON.stringify(sfcOpenAll)}`)
  }
  if (sfcVertical.mode !== 'vertical' || sfcVertical.width !== 256 || sfcVertical.collapsed) {
    throw new Error(`menu sfc vertical mode is wrong: ${JSON.stringify(sfcVertical)}`)
  }

  const slotRender = await menuDemoPanel(10).evaluate(root => {
    const shadow = root.querySelector('antdwc-menu')?.shadowRoot
    const labels = [...(shadow?.querySelectorAll('.ant-menu-title-content') ?? [])].slice(0, 3).map(node => ({
      text: node.textContent?.trim(),
      weight: getComputedStyle(node.querySelector('.ant-menu-item-label span')).fontWeight,
      extra: node.querySelector('.ant-menu-item-extra span')?.textContent,
    }))
    return {icons: shadow?.querySelectorAll('.ant-menu-item-icon').length ?? 0, labels}
  })
  console.log('menu slot render', JSON.stringify(slotRender))
  if (slotRender.icons !== 9 || !slotRender.labels.every(label => label.weight === '500' && label.extra?.startsWith('#'))) {
    throw new Error(`menu slot render is wrong: ${JSON.stringify(slotRender)}`)
  }

  await menuDemoPanel(11).scrollIntoViewIfNeeded()
  await menuDemoPanel(11).locator('[data-menu-id$="SubMenu"]').first().hover()
  await page.waitForTimeout(650)
  const styleClass = await menuDemoPanel(11).evaluate(root => {
    const menus = [...root.querySelectorAll('antdwc-menu')].map(host => {
      const shadow = host.shadowRoot
      const menu = shadow.querySelector('.ant-menu')
      const item = shadow.querySelector('.ant-menu-item')
      return {
        rootClass: menu?.className,
        itemClass: item?.className,
        background: menu ? getComputedStyle(menu).backgroundColor : null,
        itemColor: item ? getComputedStyle(item).color : null,
      }
    })
    const popup = root.querySelectorAll('antdwc-menu')[0].shadowRoot.querySelector('.ant-menu-submenu-popup')
    const subItem = popup?.querySelector('.ant-menu-item')
    return {
      menus,
      subItem: subItem ? {className: subItem.className, color: getComputedStyle(subItem).color} : null,
    }
  })
  console.log('menu style class', JSON.stringify(styleClass))
  if (!styleClass.menus[0].rootClass?.includes('menu-style-root') ||
    !styleClass.menus[0].itemClass?.includes('menu-style-item') ||
    styleClass.menus[0].itemColor !== 'rgb(22, 119, 255)' ||
    styleClass.menus[1].background !== 'rgba(240, 249, 255, 0.6)' ||
    !styleClass.subItem?.className.includes('menu-style-sub-item') ||
    styleClass.subItem.color !== 'rgb(250, 84, 28)') {
    throw new Error(`menu style class is wrong: ${JSON.stringify(styleClass)}`)
  }

  await menuDemoPanel(12).locator('[data-menu-id$="features"]').hover()
  await page.waitForTimeout(450)
  const customPopup = await menuDemoPanel(12).evaluate(root => {
    const popup = root.querySelector('antdwc-menu')?.shadowRoot?.querySelector('[data-antdwc-popup]')
    return popup ? {
      text: popup.textContent?.replace(/\s+/g, ' ').trim(),
      width: popup.querySelector('div')?.getBoundingClientRect().width,
    } : null
  })
  console.log('menu custom popup', JSON.stringify(customPopup))
  if (!customPopup?.text.includes('Getting Started') || customPopup.width !== 480) {
    throw new Error(`menu custom popup is wrong: ${JSON.stringify(customPopup)}`)
  }

  await menuDemoPanel(13).evaluate(async root => {
    const segmented = root.querySelector('antdwc-segmented')
    segmented.value = 'vertical'
    segmented.dispatchEvent(new CustomEvent('antdwc-update-value', {detail: 'vertical'}))
    await new Promise(resolve => setTimeout(resolve, 400))
  })
  const menuSemantic = await menuDemoPanel(13).evaluate(root => {
    const shadow = root.querySelector('antdwc-menu')?.shadowRoot
    const popup = shadow?.querySelector('.ant-menu-submenu-popup')
    const pick = selector => {
      const node = shadow?.querySelector(selector)
      return node ? {className: node.className, color: getComputedStyle(node).color, background: getComputedStyle(node).backgroundColor} : null
    }
    return {
      root: pick('.ant-menu.menu-semantic-root'),
      item: pick('.ant-menu-item.menu-semantic-item'),
      icon: pick('.ant-menu-item-icon.menu-semantic-item-icon'),
      subList: popup ? (() => {
        const node = popup.querySelector('.ant-menu-item-group-list.menu-semantic-sub-list')
        return node ? {className: node.className, background: getComputedStyle(node).backgroundColor} : null
      })() : null,
      popup: popup ? {className: popup.className, background: getComputedStyle(popup).backgroundColor} : null,
      width: shadow?.querySelector('.ant-menu.menu-semantic-root')?.getBoundingClientRect().width,
    }
  })
  console.log('menu semantic', JSON.stringify(menuSemantic))
  if (!menuSemantic.root?.className.includes('menu-semantic-root') ||
    menuSemantic.root.background !== 'rgb(255, 255, 255)' ||
    menuSemantic.item?.background !== 'rgb(230, 244, 255)' ||
    menuSemantic.icon?.color !== 'rgb(250, 84, 28)' ||
    menuSemantic.subList?.background !== 'rgb(246, 255, 237)' ||
    !menuSemantic.popup?.className.includes('menu-semantic-popup') ||
    menuSemantic.width !== 230) {
    throw new Error(`menu semantic classes are wrong: ${JSON.stringify(menuSemantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-menu.png', fullPage: false})

  await page.goto(`${base}#/components/cascader`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const cascaderPage = await page.evaluate(() => ({
    demos: document.querySelectorAll('.demo-panel').length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('cascader', JSON.stringify(cascaderPage))
  if (cascaderPage.demos !== 21) throw new Error(`expected 21 cascader demos, got ${cascaderPage.demos}`)
  if (cascaderPage.migration !== 0) throw new Error(`cascader still has ${cascaderPage.migration} unmigrated block(s)`)
  if (cascaderPage.errors.length) throw new Error(`cascader demos do not parse:\n${cascaderPage.errors.join('\n')}`)
  const cascaderRunErrors = []
  for (let index = 0; index < cascaderPage.demos; index += 1) {
    const panel = page.locator('.demo-panel').nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) cascaderRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('cascader run', JSON.stringify({errors: cascaderRunErrors}))
  if (cascaderRunErrors.length) throw new Error(`cascader playground failed:\n${cascaderRunErrors.join('\n')}`)

  const cascaderDemoPanel = index => page.locator('.demo-panel').nth(index).locator('.demo-panel-preview')
  const cascaderHosts = index => cascaderDemoPanel(index).locator('antdwc-cascader')
  const cascaderHost = index => cascaderHosts(index).first()
  const cascaderState = index => cascaderDemoPanel(index).innerText().then(text => text.replace(/\s+/g, ' '))
  const cascaderFocus = async index => {
    await cascaderDemoPanel(index).evaluate(element => element.scrollIntoView({block: 'center'}))
    await page.waitForTimeout(250)
  }
  const cascaderItem = (host, label) => host.locator('.ant-cascader-menu-item')
    .filter({hasText: new RegExp(`^${label}$`)}).first()
  const openCascader = async index => {
    await cascaderFocus(index)
    // Click the inner select box: the host can be wider than antd's 184px
    // inline-flex select, so the host centre may fall outside the trigger.
    await cascaderHost(index).locator('.ant-select-content').first().click()
    await page.waitForTimeout(300)
  }
  const cascaderSelections = index => cascaderHosts(index).evaluateAll(hosts => hosts.map(host =>
    [...host.shadowRoot.querySelectorAll('.ant-select-content, .ant-select-selection-item')]
      .map(node => ({text: node.textContent, title: node.getAttribute('title')}))))

  await openCascader(0)
  for (const label of ['Zhejiang', 'Hangzhou', 'West Lake']) {
    await cascaderItem(cascaderHost(0), label).click()
    await page.waitForTimeout(220)
  }
  const basicState = await cascaderState(0)
  const basicSelection = (await cascaderSelections(0))[0][0]?.text
  console.log('cascader basic', JSON.stringify({basicState, basicSelection}))
  if (basicState !== 'value: ["zhejiang","hangzhou","xihu"]') throw new Error(`cascader basic state is wrong: ${basicState}`)
  if (basicSelection !== 'Zhejiang / Hangzhou / West Lake') throw new Error(`cascader basic label is wrong: ${basicSelection}`)

  const defaultSelection = (await cascaderSelections(1))[0][0]
  console.log('cascader default', JSON.stringify(defaultSelection))
  if (defaultSelection?.title !== 'Zhejiang / Hangzhou / West Lake') {
    throw new Error(`cascader default value is wrong: ${JSON.stringify(defaultSelection)}`)
  }

  await cascaderFocus(2)
  const triggerLink = cascaderHost(2).locator('a').last()
  await triggerLink.click()
  await page.waitForTimeout(300)
  const triggerGeometry = await cascaderHost(2).evaluate(host => {
    const popup = host.shadowRoot.querySelector('.ant-cascader-menus')
    return {host: host.getBoundingClientRect().x, popup: popup?.getBoundingClientRect().x ?? 0}
  })
  if (Math.abs(triggerGeometry.host - triggerGeometry.popup) > 24) {
    throw new Error(`cascader custom trigger popup is not anchored: ${JSON.stringify(triggerGeometry)}`)
  }
  for (const label of ['Zhejiang', 'Hangzhou']) {
    await cascaderItem(cascaderHost(2), label).click()
    await page.waitForTimeout(220)
  }
  const triggerState = await cascaderState(2)
  console.log('cascader custom trigger', JSON.stringify({triggerGeometry, triggerState}))
  if (triggerState !== 'Zhejiang, Hangzhou') throw new Error(`cascader custom trigger state is wrong: ${triggerState}`)

  await openCascader(4)
  const disabledOption = await cascaderItem(cascaderHost(4), 'Jiangsu').getAttribute('class')
  console.log('cascader disabled option', disabledOption)
  if (!disabledOption?.includes('ant-cascader-menu-item-disabled')) {
    throw new Error(`cascader disabled option lost its class: ${disabledOption}`)
  }

  await openCascader(5)
  await cascaderItem(cascaderHost(5), 'Zhejiang').click()
  await page.waitForTimeout(300)
  const changeOnSelect = await cascaderState(5)
  console.log('cascader change-on-select', changeOnSelect)
  if (changeOnSelect !== 'value: ["zhejiang"]') throw new Error(`cascader changeOnSelect state is wrong: ${changeOnSelect}`)

  await openCascader(6)
  await cascaderItem(cascaderHost(6), 'Light').locator('.ant-cascader-menu-item-content').click()
  await page.waitForTimeout(350)
  for (const label of ['Number 0', 'Number 1']) {
    await cascaderItem(cascaderHost(6), label).locator('.ant-cascader-checkbox').click()
    await page.waitForTimeout(220)
  }
  const multipleState = await cascaderState(6)
  const multipleCheckboxes = await cascaderHost(6).locator('.ant-cascader-checkbox').count()
  console.log('cascader multiple', JSON.stringify({multipleState, multipleCheckboxes}))
  if (multipleCheckboxes !== 22) throw new Error(`cascader multiple checkboxes should be 22, got ${multipleCheckboxes}`)
  if (multipleState !== 'value: [["light",0],["light",1]]') throw new Error(`cascader multiple state is wrong: ${multipleState}`)

  const strategyValues = await cascaderHosts(7).evaluateAll(hosts => hosts.map(host => host.value))
  console.log('cascader checked strategy', JSON.stringify(strategyValues))
  if (JSON.stringify(strategyValues) !== JSON.stringify([
    [['bamboo', 'little', 'fish'], ['bamboo', 'little', 'cards'], ['bamboo', 'little', 'bird']],
    [['bamboo']],
  ])) {
    throw new Error(`cascader showCheckedStrategy values are wrong: ${JSON.stringify(strategyValues)}`)
  }

  const sizeClasses = await cascaderHosts(8).evaluateAll(hosts => hosts.map(host => host.shadowRoot.querySelector('.ant-select')?.className ?? ''))
  console.log('cascader size', JSON.stringify(sizeClasses))
  if (!sizeClasses[0].includes('ant-select-lg') || !sizeClasses[2].includes('ant-select-sm') ||
    sizeClasses[1].includes('ant-select-lg') || sizeClasses[1].includes('ant-select-sm')) {
    throw new Error(`cascader sizes are wrong: ${JSON.stringify(sizeClasses)}`)
  }

  const customRender = (await cascaderSelections(9))[0][0]?.text
  console.log('cascader custom render', customRender)
  if (!customRender?.includes('(752100)')) throw new Error(`cascader custom render label is wrong: ${customRender}`)

  await openCascader(10)
  await cascaderHost(10).locator('input').fill('West')
  await page.waitForTimeout(400)
  const searchPopup = (await cascaderHost(10).locator('.ant-cascader-menus').innerText()).replace(/\s+/g, ' ')
  const searchState = await cascaderState(10)
  console.log('cascader search', JSON.stringify({searchPopup, searchState}))
  if (!searchPopup.includes('Zhejiang / Hangzhou / West Lake')) throw new Error(`cascader search result is wrong: ${searchPopup}`)
  if (searchState !== 'search: West') throw new Error(`cascader search state is wrong: ${searchState}`)

  await openCascader(11)
  await cascaderItem(cascaderHost(11), 'Zhejiang').click()
  await page.waitForTimeout(1400)
  const lazyItems = await cascaderHost(11).locator('.ant-cascader-menu-item').allInnerTexts()
  const lazyState = await cascaderState(11)
  console.log('cascader lazy', JSON.stringify({lazyItems, lazyState}))
  if (lazyItems.length !== 4 || !lazyItems.includes('Zhejiang Dynamic 2')) {
    throw new Error(`cascader lazy options are wrong: ${JSON.stringify(lazyItems)}`)
  }
  if (lazyState !== 'loadData: Zhejiang loaded') throw new Error(`cascader lazy state is wrong: ${lazyState}`)

  await openCascader(12)
  for (const label of ['Zhejiang', 'Hangzhou', 'West Lake']) {
    await cascaderItem(cascaderHost(12), label).click()
    await page.waitForTimeout(220)
  }
  const fieldsState = await cascaderState(12)
  console.log('cascader fields-name', fieldsState)
  if (fieldsState !== 'value: ["zhejiang","hangzhou","xihu"]') throw new Error(`cascader fieldNames state is wrong: ${fieldsState}`)

  const suffixPrefixes = await cascaderDemoPanel(13).locator('antdwc-cascader .ant-select-prefix').allInnerTexts()
  await openCascader(13)
  const expandHost = cascaderHosts(13).nth(2)
  await expandHost.click()
  await page.waitForTimeout(300)
  const expandSlot = await expandHost.evaluate(host => {
    const slot = host.shadowRoot.querySelector('.ant-cascader-menu-item-expand-icon slot')
    return slot?.assignedNodes().map(node => node.textContent).join('') ?? ''
  })
  console.log('cascader suffix', JSON.stringify({suffixPrefixes, expandSlot}))
  if (!suffixPrefixes.includes('☺')) throw new Error(`cascader prefix content is missing: ${JSON.stringify(suffixPrefixes)}`)
  if (expandSlot !== '☺') throw new Error(`cascader expandIcon slot is wrong: ${expandSlot}`)

  await openCascader(14)
  const popupFooter = await cascaderHost(14).evaluate(host => {
    const footer = host.shadowRoot.querySelector('.cascader-demo-popup-footer')
    return footer?.textContent?.trim() ?? ''
  })
  console.log('cascader custom dropdown', popupFooter)
  if (popupFooter !== 'The footer is not very short.') throw new Error(`cascader popupRender footer is wrong: ${popupFooter}`)

  await cascaderFocus(15)
  const placementBefore = await cascaderHost(15).evaluate(host => host.placement)
  await cascaderDemoPanel(15).locator('.ant-radio-wrapper').filter({hasText: 'topRight'}).click()
  await page.waitForTimeout(300)
  const placementAfter = await cascaderHost(15).evaluate(host => host.placement)
  const cascaderPlacementState = await cascaderState(15)
  console.log('cascader placement', JSON.stringify({placementBefore, placementAfter, cascaderPlacementState}))
  if (placementBefore !== 'topLeft' || placementAfter !== 'topRight' || cascaderPlacementState !== 'placement: topRight') {
    throw new Error(`cascader placement is wrong: ${JSON.stringify({placementBefore, placementAfter, cascaderPlacementState})}`)
  }

  const variantClasses = await cascaderHosts(16).evaluateAll(hosts => hosts.map(host => host.shadowRoot.querySelector('.ant-select')?.className ?? ''))
  const statusClasses = await cascaderHosts(17).evaluateAll(hosts => hosts.map(host => host.shadowRoot.querySelector('.ant-select')?.className ?? ''))
  console.log('cascader variant/status', JSON.stringify({variantClasses, statusClasses}))
  for (const variant of ['borderless', 'filled', 'outlined', 'underlined']) {
    if (!variantClasses.some(className => className.includes(`ant-select-${variant}`))) {
      throw new Error(`cascader variant ${variant} is missing: ${JSON.stringify(variantClasses)}`)
    }
  }
  if (!statusClasses[0].includes('ant-select-status-error') || !statusClasses[1].includes('ant-select-status-warning') ||
    !statusClasses[1].includes('ant-select-multiple')) {
    throw new Error(`cascader status classes are wrong: ${JSON.stringify(statusClasses)}`)
  }

  const styleState = await cascaderHosts(18).evaluateAll(hosts => hosts.map(host => {
    const root = host.shadowRoot
    return {
      className: root.querySelector('.ant-select')?.className ?? '',
      prefix: root.querySelector('.ant-select-prefix') ? getComputedStyle(root.querySelector('.ant-select-prefix')).color : '',
      prefixText: root.querySelector('.ant-select-prefix')?.textContent ?? '',
    }
  }))
  await cascaderFocus(18)
  await cascaderHosts(18).nth(1).click()
  await page.waitForTimeout(350)
  const stylePopupColor = await cascaderHosts(18).nth(1).locator('.ant-cascader-menu-item').first()
    .evaluate(node => getComputedStyle(node).color)
  console.log('cascader style-class', JSON.stringify({styleState, stylePopupColor}))
  if (!styleState[0].className.includes('cascader-demo-root') || !styleState[1].className.includes('cascader-demo-root') ||
    styleState[0].prefix !== 'rgb(204, 204, 204)' || styleState[1].prefix !== 'rgb(24, 144, 255)' ||
    stylePopupColor !== 'rgb(24, 144, 255)') {
    throw new Error(`cascader classes/styles are wrong: ${JSON.stringify({styleState, stylePopupColor})}`)
  }

  await cascaderFocus(19)
  const panelCount = await cascaderDemoPanel(19).locator('antdwc-cascader-panel').count()
  await cascaderDemoPanel(19).locator('antdwc-switch').click()
  await page.waitForTimeout(400)
  const panelSwitch = await cascaderDemoPanel(19).locator('antdwc-switch').evaluate(node => node.checked)
  const panelItemClass = await cascaderDemoPanel(19).locator('antdwc-cascader-panel').first()
    .locator('.ant-cascader-menu-item').first().getAttribute('class')
  console.log('cascader panel', JSON.stringify({panelCount, panelSwitch, panelItemClass}))
  if (panelCount !== 3 || !panelSwitch || !panelItemClass?.includes('ant-cascader-menu-item-disabled')) {
    throw new Error(`cascader panel demo is wrong: ${JSON.stringify({panelCount, panelSwitch, panelItemClass})}`)
  }

  await cascaderFocus(20)
  await cascaderDemoPanel(20).locator('antdwc-segmented .ant-segmented-item').filter({hasText: 'multiple'}).click()
  await page.waitForTimeout(500)
  const semantic = await cascaderHost(20).evaluate(host => {
    const root = host.shadowRoot
    const pick = selector => root.querySelector(selector)
    const style = selector => {
      const node = pick(selector)
      return node ? getComputedStyle(node) : null
    }
    return {
      rootClass: pick('.cascader-semantic-root')?.className ?? '',
      rootBorder: style('.cascader-semantic-root')?.borderColor,
      prefix: style('.cascader-semantic-prefix')?.color,
      suffix: style('.cascader-semantic-suffix')?.color,
      itemClass: pick('.cascader-semantic-item')?.className ?? '',
      itemBackground: style('.cascader-semantic-item')?.backgroundColor,
      itemContent: style('.cascader-semantic-item-content')?.color,
      itemRemove: style('.cascader-semantic-item-remove')?.color,
      popupList: style('.cascader-semantic-popup-list')?.backgroundColor,
      popupItem: style('.cascader-semantic-popup-list-item')?.color,
    }
  })
  console.log('cascader semantic', JSON.stringify(semantic))
  if (!semantic.rootClass.includes('cascader-semantic-root') ||
    semantic.rootBorder !== 'rgb(214, 228, 255)' ||
    semantic.prefix !== 'rgb(22, 119, 255)' ||
    semantic.suffix !== 'rgb(19, 194, 194)' ||
    !semantic.itemClass.includes('cascader-semantic-item') ||
    semantic.itemBackground !== 'rgb(255, 247, 230)' ||
    semantic.itemContent !== 'rgb(212, 107, 8)' ||
    semantic.itemRemove !== 'rgb(207, 19, 34)' ||
    semantic.popupList !== 'rgb(246, 255, 237)' ||
    semantic.popupItem !== 'rgb(56, 158, 13)') {
    throw new Error(`cascader semantic classes are wrong: ${JSON.stringify(semantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-cascader.png', fullPage: false})

  await page.goto(`${base}#/components/date-picker`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const datePanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const datePage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('date-picker', JSON.stringify(datePage))
  if (datePage.demos !== 27) throw new Error(`expected 27 date-picker demos, got ${datePage.demos}`)
  if (datePage.migration !== 0) throw new Error(`date-picker still has ${datePage.migration} unmigrated block(s)`)
  if (datePage.errors.length) throw new Error(`date-picker demos do not parse:\n${datePage.errors.join('\n')}`)
  const dateRunErrors = []
  for (let index = 0; index < datePage.demos; index += 1) {
    const panel = datePanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) dateRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('date-picker run', JSON.stringify({errors: dateRunErrors}))
  if (dateRunErrors.length) throw new Error(`date-picker playground failed:\n${dateRunErrors.join('\n')}`)

  const dateDemoPanel = index => datePanels.nth(index).locator('.demo-panel-preview')
  const dateHosts = (index, tag = 'antdwc-date-picker') => dateDemoPanel(index).locator(tag)
  const dateInputValue = host => host.evaluate(element => element.shadowRoot.querySelector('input')?.value)
  const openDate = async index => {
    await dateDemoPanel(index).evaluate(element => element.scrollIntoView({block: 'center'}))
    await page.waitForTimeout(250)
    await dateDemoPanel(index).locator('input').first().click()
    await page.waitForTimeout(500)
  }

  const basicValues = await dateHosts(0).evaluateAll(hosts =>
    hosts.map(host => host.shadowRoot.querySelector('input')?.value))
  console.log('date-picker basic', JSON.stringify(basicValues))
  if (JSON.stringify(basicValues) !== JSON.stringify(['2026-11-25', '2026-48th', '2026-11', '2026-Q4', '2026'])) {
    throw new Error(`date-picker basic values are wrong: ${JSON.stringify(basicValues)}`)
  }

  await openDate(17)
  const cellCount = await dateDemoPanel(17).locator('.date-picker-demo-cell').count()
  const cellBorder = await dateDemoPanel(17).locator('.date-picker-demo-cell').first()
    .evaluate(node => getComputedStyle(node).borderColor)
  console.log('date-picker cell-render', JSON.stringify({cellCount, cellBorder}))
  if (cellCount < 20 || cellBorder !== 'rgb(82, 196, 26)') {
    throw new Error(`date-picker cellRender is wrong: ${JSON.stringify({cellCount, cellBorder})}`)
  }
  await page.keyboard.press('Escape')

  await openDate(18)
  const customPanel = (await dateDemoPanel(18).locator('.ant-picker-dropdown').innerText()).replace(/\s+/g, ' ')
  const customButtons = await dateDemoPanel(18).locator('.ant-picker-dropdown button').count()
  console.log('date-picker components', JSON.stringify({customPanel, customButtons}))
  if (!customPanel.includes('The BEST Picker Panel') || customButtons !== 3) {
    throw new Error(`date-picker components panel is wrong: ${JSON.stringify({customPanel, customButtons})}`)
  }
  await page.keyboard.press('Escape')

  await dateDemoPanel(19).evaluate(element => element.scrollIntoView({block: 'center'}))
  await dateDemoPanel(19).locator('button').first().click()
  await page.waitForTimeout(300)
  await page.getByText('Customize', {exact: true}).last().click()
  await page.waitForTimeout(500)
  const externalPanel = await dateDemoPanel(19).locator('.ant-picker-header-view').first().innerText().catch(() => '')
  console.log('date-picker external', JSON.stringify({externalPanel}))
  if (!externalPanel.trim()) throw new Error('date-picker external panel did not open')
  await page.keyboard.press('Escape')

  const buddhistValues = await dateHosts(20).evaluateAll(hosts =>
    hosts.map(host => host.shadowRoot.querySelector('input')?.value))
  console.log('date-picker buddhist', JSON.stringify(buddhistValues))
  if (JSON.stringify(buddhistValues) !== JSON.stringify([
    '2567-01-01',
    '2567-01-01 00:00:00',
    '2567-01-01',
    '2567-01-01 00:00:00',
  ])) {
    throw new Error(`date-picker buddhist values are wrong: ${JSON.stringify(buddhistValues)}`)
  }

  const dateStatus = await dateDemoPanel(21).locator('antdwc-date-picker,antdwc-range-picker').evaluateAll(hosts =>
    hosts.map(host => host.shadowRoot.querySelector('.ant-picker')?.className))
  const dateVariants = await dateDemoPanel(22).locator('antdwc-date-picker,antdwc-range-picker').evaluateAll(hosts =>
    hosts.map(host => host.shadowRoot.querySelector('.ant-picker')?.className))
  console.log('date-picker status/variant', JSON.stringify({dateStatus, dateVariants}))
  if (!dateStatus[0].includes('ant-picker-status-error') || !dateStatus[1].includes('ant-picker-status-warning') ||
    dateStatus[2].includes('ant-picker-range') === false || dateStatus[3].includes('ant-picker-range') === false) {
    throw new Error(`date-picker status is wrong: ${JSON.stringify(dateStatus)}`)
  }
  for (const variant of ['outlined', 'filled', 'borderless', 'underlined']) {
    if (!dateVariants.some(className => className.includes(`ant-picker-${variant}`))) {
      throw new Error(`date-picker variant ${variant} is missing: ${JSON.stringify(dateVariants)}`)
    }
  }

  const datePrefixes = await dateDemoPanel(25).locator('antdwc-date-picker,antdwc-range-picker').evaluateAll(hosts =>
    hosts.flatMap(host => [...host.shadowRoot.querySelectorAll('.ant-picker-prefix slot')]
      .map(slot => slot.assignedNodes().map(node => node.textContent).join('').trim()).filter(Boolean)))
  console.log('date-picker suffix', JSON.stringify(datePrefixes))
  if (!datePrefixes.includes('☺') || !datePrefixes.includes('Event Period')) {
    throw new Error(`date-picker prefix slots are wrong: ${JSON.stringify(datePrefixes)}`)
  }

  const dateSemantic = await dateHosts(26).first().evaluate(host => {
    const root = host.shadowRoot
    const pick = selector => root.querySelector(selector)
    const style = selector => getComputedStyle(pick(selector))
    return {
      rootClass: pick('.date-picker-semantic-root')?.className ?? '',
      rootBorder: style('.date-picker-semantic-root').borderColor,
      prefix: style('.date-picker-semantic-prefix').color,
      suffix: style('.date-picker-semantic-suffix').color,
    }
  })
  console.log('date-picker semantic', JSON.stringify(dateSemantic))
  if (!dateSemantic.rootClass.includes('date-picker-semantic-root') ||
    dateSemantic.rootBorder !== 'rgb(214, 228, 255)' ||
    dateSemantic.prefix !== 'rgb(22, 119, 255)' ||
    dateSemantic.suffix !== 'rgb(19, 194, 194)') {
    throw new Error(`date-picker semantic classes are wrong: ${JSON.stringify(dateSemantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-date-picker.png', fullPage: false})

  await page.goto(`${base}#/components/select`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const selectPage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('select', JSON.stringify(selectPage))
  if (selectPage.demos !== 29) throw new Error(`expected 29 select demos, got ${selectPage.demos}`)
  if (selectPage.migration !== 0) throw new Error(`select still has ${selectPage.migration} unmigrated block(s)`)
  if (selectPage.errors.length) throw new Error(`select demos do not parse:\n${selectPage.errors.join('\n')}`)

  const selectPanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const selectPreview = index => selectPanels.nth(index).locator('.demo-panel-preview')
  const selectRunErrors = []
  for (let index = 0; index < selectPage.demos; index += 1) {
    const panel = selectPanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) selectRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('select run', JSON.stringify({errors: selectRunErrors}))
  if (selectRunErrors.length) throw new Error(`select playground failed:\n${selectRunErrors.join('\n')}`)

  const openSelect = async index => {
    await selectPreview(index).evaluate(element => element.scrollIntoView({block: 'center'}))
    await page.waitForTimeout(250)
    await selectPreview(index).locator('input').first().click()
    await page.waitForTimeout(500)
  }

  const basic = await selectPreview(0).locator('antdwc-select').evaluateAll(hosts =>
    hosts.map(host => ({
      value: host.shadowRoot.querySelector('.ant-select')?.innerText.trim() ?? '',
      disabled: host.shadowRoot.querySelector('.ant-select-disabled') !== null,
    })))
  console.log('select basic', JSON.stringify(basic))
  if (basic.length !== 2 || basic[0]?.value !== 'Lucy' || basic[0]?.disabled || !basic[1]?.disabled) {
    throw new Error(`select basic is wrong: ${JSON.stringify(basic)}`)
  }

  const prefixes = await selectPreview(15).locator('antdwc-select').evaluateAll(hosts =>
    hosts.map(host => ({
      prefix: host.shadowRoot.querySelector('.ant-select-prefix')?.textContent ?? '',
      suffix: [...host.shadowRoot.querySelectorAll('.ant-select-suffix slot')]
        .flatMap(slot => slot.assignedNodes().map(node => node.textContent)).join('').trim(),
    })))
  console.log('select suffix', JSON.stringify(prefixes))
  if (!prefixes.some(item => item.prefix === 'User') ||
    !prefixes.some(item => item.suffix === '☺') ||
    !prefixes.some(item => item.suffix === '☹')) {
    throw new Error(`select prefix / suffix slots are wrong: ${JSON.stringify(prefixes)}`)
  }

  await openSelect(6)
  const optionRender = (await selectPreview(6).locator('.ant-select-dropdown').innerText()).replace(/\s+/g, ' ')
  console.log('select optionRender', JSON.stringify({optionRender}))
  if (!optionRender.includes('China (中国)') || !optionRender.includes('🇨🇳')) {
    throw new Error(`select optionRender is wrong: ${optionRender}`)
  }
  await page.keyboard.press('Escape')

  const labelRender = await selectPreview(21).locator('antdwc-select').first().evaluate(host =>
    host.shadowRoot.querySelector('.ant-select')?.innerText.trim() ?? '')
  console.log('select labelRender', JSON.stringify({labelRender}))
  if (labelRender.trim() !== 'No option match') {
    throw new Error(`select labelRender is wrong: ${labelRender}`)
  }

  await openSelect(14)
  await selectPreview(14).locator('input').first().fill('Ava')
  await page.waitForTimeout(500)
  const userSearch = (await selectPreview(14).locator('.ant-select-dropdown').innerText()).replace(/\s+/g, ' ')
  console.log('select search-users', JSON.stringify({userSearch}))
  if (!userSearch.includes('Ava Swift') || !userSearch.includes('A')) {
    throw new Error(`select search-users is wrong: ${userSearch}`)
  }
  await page.keyboard.press('Escape')

  await openSelect(16)
  const customMenu = (await selectPreview(16).locator('.select-demo-popup').innerText()).replace(/\s+/g, ' ')
  console.log('select custom-dropdown', JSON.stringify({customMenu}))
  if (!customMenu.includes('Add item') || !customMenu.includes('jack')) {
    throw new Error(`select custom dropdown is wrong: ${customMenu}`)
  }
  await page.keyboard.press('Escape')

  const maxCount = await selectPreview(26).locator('antdwc-select').first().evaluate(host =>
    [...host.shadowRoot.querySelectorAll('.ant-select-suffix slot')]
      .flatMap(slot => slot.assignedNodes().map(node => node.textContent)).join('').trim())
  console.log('select maxCount', JSON.stringify({maxCount}))
  if (maxCount !== '1 / 3') throw new Error(`select maxCount suffix is wrong: ${maxCount}`)

  const selectStatus = await selectPreview(24).locator('antdwc-select').evaluateAll(hosts =>
    hosts.map(host => host.shadowRoot.querySelector('.ant-select')?.className ?? ''))
  const selectVariant = await selectPreview(18).locator('antdwc-select').evaluateAll(hosts =>
    hosts.map(host => host.shadowRoot.querySelector('.ant-select')?.className ?? ''))
  console.log('select status/variant', JSON.stringify({selectStatus, selectVariant}))
  if (!selectStatus[0].includes('ant-select-status-error') || !selectStatus[1].includes('ant-select-status-warning')) {
    throw new Error(`select status is wrong: ${JSON.stringify(selectStatus)}`)
  }
  for (const variant of ['outlined', 'filled', 'borderless', 'underlined']) {
    if (!selectVariant.some(className => className.includes(`ant-select-${variant}`))) {
      throw new Error(`select variant ${variant} is missing: ${JSON.stringify(selectVariant)}`)
    }
  }

  await selectPreview(25).evaluate(element => element.scrollIntoView({block: 'center'}))
  await page.waitForTimeout(250)
  await selectPreview(25).locator('antdwc-select input').first().click()
  await page.waitForTimeout(500)
  await selectPreview(25).getByText('topRight', {exact: true}).evaluate(element => element.click())
  await page.waitForTimeout(300)
  const placement = await selectPreview(25).locator('antdwc-select').first().evaluate(host => ({
    placement: host.placement,
    popup: host.shadowRoot.querySelector('.ant-select-dropdown')?.className ?? '',
  }))
  console.log('select placement', JSON.stringify(placement))
  if (placement.placement !== 'topRight' || !placement.popup.includes('ant-select-dropdown-placement-topRight')) {
    throw new Error(`select placement is wrong: ${JSON.stringify(placement)}`)
  }
  await page.keyboard.press('Escape')

  const selectStyle = await selectPreview(27).locator('antdwc-select').evaluateAll(hosts =>
    hosts.map(host => ({
      root: host.shadowRoot.querySelector('.ant-select')?.className ?? '',
      width: getComputedStyle(host.shadowRoot.querySelector('.ant-select')).width,
      prefix: getComputedStyle(host.shadowRoot.querySelector('.ant-select-prefix')).color,
      suffix: getComputedStyle(host.shadowRoot.querySelector('.ant-select-suffix')).color,
    })))
  console.log('select style-class', JSON.stringify(selectStyle))
  if (selectStyle.length !== 2 || selectStyle[0].width !== '300px' || !selectStyle[0].root.includes('select-demo-custom') ||
    selectStyle[0].prefix !== 'rgb(24, 144, 255)' || selectStyle[1].prefix !== 'rgb(114, 46, 209)') {
    throw new Error(`select style-class is wrong: ${JSON.stringify(selectStyle)}`)
  }

  const selectSemantic = await selectPreview(28).locator('antdwc-select').first().evaluate(host => {
    const root = host.shadowRoot
    const pick = selector => root.querySelector(selector)
    return {
      root: pick('.ant-select')?.className ?? '',
      border: getComputedStyle(pick('.select-demo-semantic-root')).borderColor,
      prefix: getComputedStyle(pick('.select-demo-semantic-prefix')).color,
      list: pick('.select-demo-semantic-list')?.className ?? '',
      listBackground: pick('.select-demo-semantic-list') ? getComputedStyle(pick('.select-demo-semantic-list')).backgroundColor : '',
      items: root.querySelectorAll('.select-demo-semantic-item').length,
    }
  })
  console.log('select semantic', JSON.stringify(selectSemantic))
  if (!selectSemantic.root.includes('select-demo-semantic-root') ||
    selectSemantic.border !== 'rgb(214, 228, 255)' ||
    selectSemantic.prefix !== 'rgb(22, 119, 255)' ||
    !selectSemantic.list.includes('select-demo-semantic-list') ||
    selectSemantic.listBackground !== 'rgb(246, 255, 237)' ||
    selectSemantic.items < 3) {
    throw new Error(`select semantic classes are wrong: ${JSON.stringify(selectSemantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-select.png', fullPage: false})

  await page.goto(`${base}#/components/icon`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(900)
  const iconPage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('icon', JSON.stringify(iconPage))
  if (iconPage.demos !== 5) throw new Error(`expected 5 icon demos, got ${iconPage.demos}`)
  if (iconPage.migration !== 0) throw new Error(`icon still has ${iconPage.migration} unmigrated block(s)`)
  if (iconPage.errors.length) throw new Error(`icon demos do not parse:\n${iconPage.errors.join('\n')}`)

  const iconPanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const iconPreview = index => iconPanels.nth(index).locator('.demo-panel-preview')
  const iconRunErrors = []
  for (let index = 0; index < iconPage.demos; index += 1) {
    const panel = iconPanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) iconRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
  }
  console.log('icon run', JSON.stringify({errors: iconRunErrors}))
  if (iconRunErrors.length) throw new Error(`icon code snippets do not run:\n${iconRunErrors.join('\n')}`)

  const iconBasic = await iconPreview(0).evaluate(element => {
    const glyphs = [...element.querySelectorAll('.icon-demo-glyph')]
    return {
      glyphs: glyphs.length,
      labels: glyphs.map(glyph => glyph.getAttribute('aria-label')),
      spin: glyphs.filter(glyph => getComputedStyle(glyph).animationName === 'icon-demo-spin').length,
      rotated: glyphs.filter(glyph => glyph.style.transform === 'rotate(180deg)').length,
    }
  })
  console.log('icon basic', JSON.stringify(iconBasic))
  if (iconBasic.glyphs !== 6 || iconBasic.spin !== 1 || iconBasic.rotated !== 1 ||
    !iconBasic.labels.includes('sync') || !iconBasic.labels.includes('smile rotated')) {
    throw new Error(`icon basic is wrong: ${JSON.stringify(iconBasic)}`)
  }

  const iconTwoTone = await iconPreview(1).evaluate(element => ({
    glyphs: [...element.querySelectorAll('.icon-demo-glyph')].map(glyph => ({
      label: glyph.getAttribute('aria-label'),
      primary: glyph.style.getPropertyValue('--icon-two-tone'),
      background: getComputedStyle(glyph).backgroundImage,
    })),
  }))
  console.log('icon two-tone', JSON.stringify(iconTwoTone))
  if (iconTwoTone.glyphs.length !== 3 ||
    iconTwoTone.glyphs[0].primary !== '#1677ff' ||
    iconTwoTone.glyphs[1].primary !== '#eb2f96' ||
    !iconTwoTone.glyphs[2].background.includes('linear-gradient')) {
    throw new Error(`icon two-tone is wrong: ${JSON.stringify(iconTwoTone)}`)
  }

  const iconCustom = await iconPreview(2).evaluate(element => ({
    glyphs: element.querySelectorAll('.icon-demo-glyph').length,
    svgs: [...element.querySelectorAll('svg')].map(svg => ({
      viewBox: svg.getAttribute('viewBox'),
      title: svg.querySelector('title')?.textContent ?? '',
    })),
  }))
  console.log('icon custom', JSON.stringify(iconCustom))
  if (iconCustom.glyphs !== 2 || iconCustom.svgs.length !== 2 ||
    iconCustom.svgs.some(svg => svg.viewBox !== '0 0 1024 1024') ||
    !iconCustom.svgs.some(svg => svg.title === 'heart icon') ||
    !iconCustom.svgs.some(svg => svg.title === 'smile icon')) {
    throw new Error(`icon custom is wrong: ${JSON.stringify(iconCustom)}`)
  }

  const iconfont = await iconPreview(3).evaluate(element => ({
    glyphs: [...element.querySelectorAll('.icon-demo-glyph')].map(glyph => ({
      label: glyph.getAttribute('aria-label'),
      color: getComputedStyle(glyph).color,
      text: glyph.textContent,
    })),
  }))
  console.log('icon iconfont', JSON.stringify(iconfont))
  if (iconfont.glyphs.length !== 3 ||
    !iconfont.glyphs.some(glyph => glyph.label === 'facebook' && glyph.color === 'rgb(24, 119, 242)') ||
    !iconfont.glyphs.some(glyph => glyph.label === 'twitter' && glyph.color === 'rgb(29, 161, 242)')) {
    throw new Error(`icon iconfont is wrong: ${JSON.stringify(iconfont)}`)
  }

  const scriptUrl = await iconPreview(4).evaluate(element => ({
    glyphs: [...element.querySelectorAll('.icon-demo-glyph')].map(glyph => ({
      label: glyph.getAttribute('aria-label'),
      text: glyph.textContent,
      width: glyph.getBoundingClientRect().width,
    })),
  }))
  console.log('icon scriptUrl', JSON.stringify(scriptUrl))
  if (scriptUrl.glyphs.length !== 4 ||
    scriptUrl.glyphs[0].label !== 'icon-javascript' ||
    scriptUrl.glyphs[0].width < 24 ||
    !scriptUrl.glyphs.some(glyph => glyph.label === 'icon-python')) {
    throw new Error(`icon scriptUrl is wrong: ${JSON.stringify(scriptUrl)}`)
  }
  await page.screenshot({path: 'docs/build/site-icon.png', fullPage: false})

  await page.goto(`${base}#/components/tree`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(1200)
  const treePage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('tree', JSON.stringify(treePage))
  if (treePage.demos !== 16) throw new Error(`expected 16 tree demos, got ${treePage.demos}`)
  if (treePage.migration !== 0) throw new Error(`tree still has ${treePage.migration} unmigrated block(s)`)
  if (treePage.errors.length) throw new Error(`tree demos do not parse:\n${treePage.errors.join('\n')}`)

  {
  const treePanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const treePreview = index => treePanels.nth(index).locator('.demo-panel-preview')
  const treeRunErrors = []
  for (let index = 0; index < treePage.demos; index += 1) {
    const panel = treePanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(150)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) treeRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 500)}`)
    await panel.getByText('重置', {exact: true}).click()
    await page.waitForTimeout(120)
  }
  console.log('tree run', JSON.stringify({errors: treeRunErrors}))
  if (treeRunErrors.length) throw new Error(`tree code snippets do not run:\n${treeRunErrors.join('\n')}`)

  const treeState = async index => treePreview(index).locator('antdwc-tree').evaluateAll(hosts =>
    hosts.map((host) => {
      const root = host.shadowRoot
      return {
        nodes: root.querySelectorAll('.ant-tree-treenode').length,
        checked: root.querySelectorAll('.ant-tree-treenode-checkbox-checked').length,
        selected: root.querySelectorAll('.ant-tree-treenode-selected').length,
        disabled: root.querySelectorAll('.ant-tree-treenode-disabled').length,
        draggable: root.querySelectorAll('.ant-tree-treenode-draggable').length,
        icons: root.querySelectorAll('.ant-tree-iconEle').length,
        text: [...root.querySelectorAll('.ant-tree-title')].map(node => node.textContent).join(' ').replace(/\s+/g, ' ').trim().slice(0, 200),
        width: getComputedStyle(host).width,
      }
    }))

  const basic = await treeState(0)
  console.log('tree basic', JSON.stringify(basic))
  if (basic[0]?.nodes !== 7 || basic[0]?.checked < 2 || basic[0]?.selected !== 1 || basic[0]?.disabled !== 1) {
    throw new Error(`tree basic is wrong: ${JSON.stringify(basic)}`)
  }

  const controlled = await treeState(1)
  console.log('tree controlled', JSON.stringify(controlled))
  if (controlled[0]?.nodes !== 13 || controlled[0]?.checked < 1) {
    throw new Error(`tree controlled is wrong: ${JSON.stringify(controlled)}`)
  }

  const block = await treeState(11)
  console.log('tree block-node', JSON.stringify(block))
  if (block[0]?.nodes !== 4 || block[0]?.selected !== 1) {
    throw new Error(`tree block-node is wrong: ${JSON.stringify(block)}`)
  }

  const multipleLine = await treeState(13)
  console.log('tree multiple-line', JSON.stringify(multipleLine))
  if (multipleLine[0]?.nodes !== 7 || multipleLine[0]?.width !== '200px' ||
    !multipleLine[0]?.text.includes('very very very very long')) {
    throw new Error(`tree multiple-line is wrong: ${JSON.stringify(multipleLine)}`)
  }

  const search = treePanels.nth(4)
  await search.locator('antdwc-input-search input').fill('0-0')
  await page.waitForTimeout(400)
  const searchState = await search.locator('.tree-demo-state').textContent()
  const searchHighlight = await treePreview(4).locator('antdwc-tree').evaluate(host => ({
    highlights: [...host.shadowRoot.querySelectorAll('span')].filter(span => getComputedStyle(span).color === 'rgb(255, 85, 0)').length,
    text: (host.shadowRoot.textContent ?? '').replace(/\s+/g, ' ').slice(0, 160),
  }))
  console.log('tree search', JSON.stringify({searchState, searchHighlight}))
  if (searchState?.trim() !== 'expanded: 0-0' || searchHighlight.highlights < 1) {
    throw new Error(`tree search is wrong: ${JSON.stringify({searchState, searchHighlight})}`)
  }

  const line = treePanels.nth(5)
  const lineState = await treePreview(5).locator('antdwc-tree').evaluate(host => ({
    showLine: host.shadowRoot.querySelectorAll('.ant-tree-show-line').length,
    icons: host.shadowRoot.querySelectorAll('.ant-tree-iconEle .anticon, .ant-tree-iconEle').length,
    text: (host.shadowRoot.textContent ?? '').replace(/\s+/g, ' ').slice(0, 160),
  }))
  console.log('tree line', JSON.stringify(lineState))
  if (lineState.showLine < 1) throw new Error(`tree line is missing: ${JSON.stringify(lineState)}`)
  await line.locator('antdwc-switch').nth(1).click()
  await page.waitForTimeout(300)
  const lineIcons = await treePreview(5).locator('antdwc-tree').evaluate(host =>
    (host.shadowRoot.textContent ?? '').includes('☺'))
  console.log('tree line icons', JSON.stringify({lineIcons}))
  if (!lineIcons) throw new Error('tree line showIcon did not add icons')
  await line.locator('antdwc-select input').click()
  await page.waitForTimeout(300)
  await line.locator('.ant-select-dropdown .ant-select-item-option').filter({hasText: 'Custom icon'}).click()
  await page.waitForTimeout(300)
  const lineLeaf = await treePreview(5).locator('antdwc-tree').evaluate(host =>
    (host.shadowRoot.textContent ?? '').includes('✓'))
  console.log('tree line custom leaf', JSON.stringify({lineLeaf}))
  if (!lineLeaf) throw new Error('tree line custom leaf icon did not render')

  const customized = await treeState(6)
  console.log('tree customized-icon', JSON.stringify(customized))
  if (customized[0]?.nodes !== 4 || customized[0]?.selected !== 1 || customized[0]?.icons < 3) {
    throw new Error(`tree customized-icon is wrong: ${JSON.stringify(customized)}`)
  }

  const directory = await treeState(7)
  console.log('tree directory', JSON.stringify(directory))
  if (directory[0]?.nodes !== 7 || directory[0]?.draggable < 1 || !directory[0]?.text.includes('▣')) {
    throw new Error(`tree directory is wrong: ${JSON.stringify(directory)}`)
  }

  const switcher = await treeState(8)
  const switcherText = await treePreview(8).locator('antdwc-tree').evaluate(host =>
    [...host.shadowRoot.querySelectorAll('.ant-tree-switcher')].map(node => node.textContent).join(''))
  console.log('tree switcher-icon', JSON.stringify({switcher, switcherText}))
  if (switcher[0]?.nodes !== 7 || !switcherText.includes('⌄')) {
    throw new Error(`tree switcher-icon is wrong: ${JSON.stringify({switcher, switcherText})}`)
  }

  const virtual = await treeState(9)
  console.log('tree virtual-scroll', JSON.stringify(virtual))
  if (!virtual[0] || virtual[0].nodes < 5 || virtual[0].nodes >= 10000) {
    throw new Error(`tree virtual-scroll is wrong: ${JSON.stringify(virtual)}`)
  }

  const scroll = treePanels.nth(10)
  await scroll.locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(500)
  const scrollText = await treePreview(10).locator('antdwc-tree').evaluate(host =>
    (host.shadowRoot.textContent ?? '').replace(/\s+/g, ' '))
  console.log('tree scroll-to', JSON.stringify({scrollText: scrollText.slice(-60)}))
  if (!scrollText.includes('0-1-1-1-1')) throw new Error('tree scroll-to did not reveal the target')

  const bigData = await treeState(12)
  console.log('tree big-data', JSON.stringify(bigData))
  if (!bigData[0] || bigData[0].nodes < 10 || bigData[0].nodes >= 10000) {
    throw new Error(`tree big-data is wrong: ${JSON.stringify(bigData)}`)
  }

  const draggable = await treeState(2)
  console.log('tree draggable', JSON.stringify(draggable))
  if (draggable[0]?.nodes !== 10 || draggable[0]?.draggable < 1) {
    throw new Error(`tree draggable is wrong: ${JSON.stringify(draggable)}`)
  }

  const styleClass = await treePreview(14).locator('antdwc-tree').evaluateAll(hosts =>
    hosts.map(host => ({
      border: getComputedStyle(host.shadowRoot.querySelector('.ant-tree')).borderColor,
      items: host.shadowRoot.querySelectorAll('.tree-demo-item').length,
      nodes: host.shadowRoot.querySelectorAll('.ant-tree-treenode').length,
    })))
  console.log('tree style-class', JSON.stringify(styleClass))
  if (styleClass.length !== 2 || styleClass[0].border !== 'rgb(217, 217, 217)' ||
    styleClass[1].border !== 'rgb(229, 217, 242)' || styleClass[1].items < 1) {
    throw new Error(`tree style-class is wrong: ${JSON.stringify(styleClass)}`)
  }

  const semantic = await treePreview(15).locator('antdwc-tree').evaluate(host => {
    const root = host.shadowRoot
    const item = root.querySelector('.tree-demo-semantic-item')
    return {
      border: getComputedStyle(root.querySelector('.ant-tree')).borderColor,
      itemBackground: item ? getComputedStyle(item).backgroundColor : '',
      icon: root.querySelector('.tree-demo-semantic-icon')?.getBoundingClientRect().width ?? 0,
      title: root.querySelector('.tree-demo-semantic-title')?.getBoundingClientRect().width ?? 0,
      switcher: root.querySelector('.tree-demo-semantic-switcher')?.getBoundingClientRect().width ?? 0,
    }
  })
  console.log('tree semantic', JSON.stringify(semantic))
  if (semantic.border !== 'rgb(145, 202, 255)' || semantic.itemBackground !== 'rgb(246, 255, 237)' ||
    semantic.icon < 1 || semantic.title < 1 || semantic.switcher < 1) {
    throw new Error(`tree semantic classes are wrong: ${JSON.stringify(semantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-tree.png', fullPage: false})
  }

  await page.goto(`${base}#/components/image`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(1000)
  const imagePage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('image', JSON.stringify(imagePage))
  if (imagePage.demos !== 13) throw new Error(`expected 13 image demos, got ${imagePage.demos}`)
  if (imagePage.migration !== 0) throw new Error(`image still has ${imagePage.migration} unmigrated block(s)`)
  if (imagePage.errors.length) throw new Error(`image demos do not parse:\n${imagePage.errors.join('\n')}`)

  {
  const imagePanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const imagePreview = index => imagePanels.nth(index).locator('.demo-panel-preview')
  const closeImagePreview = async () => {
    const close = page.locator('.ant-image-preview .ant-image-preview-close').last()
    if (await close.count()) await close.click()
    else await page.keyboard.press('Escape')
    await page.waitForTimeout(350)
  }

  const imageRunErrors = []
  for (let index = 0; index < imagePage.demos; index += 1) {
    const panel = imagePanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(140)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) imageRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 400)}`)
    await panel.getByText('重置', {exact: true}).click()
    await page.waitForTimeout(100)
  }
  console.log('image run', JSON.stringify({errors: imageRunErrors}))
  if (imageRunErrors.length) throw new Error(`image code snippets do not run:\n${imageRunErrors.join('\n')}`)

  const basic = await imagePreview(0).locator('antdwc-image').evaluate(host => {
    const img = host.shadowRoot.querySelector('img')
    return {src: img?.getAttribute('src')?.slice(0, 30), complete: img?.complete, naturalWidth: img?.naturalWidth, width: host.width}
  })
  console.log('image basic', JSON.stringify(basic))
  if (!basic.complete || basic.naturalWidth !== 640 || basic.width !== 200) {
    throw new Error(`image basic did not load: ${JSON.stringify(basic)}`)
  }
  await imagePreview(0).locator('antdwc-image').click()
  await page.waitForTimeout(400)
  const basicPreview = await page.evaluate(() => {
    const previews = Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none')
    return {previews: previews.length, imgs: previews.flatMap(preview => Array.from(preview.querySelectorAll('img'))).length}
  })
  console.log('image preview', JSON.stringify(basicPreview))
  if (basicPreview.previews < 1 || basicPreview.imgs < 1) throw new Error(`image basic preview did not open: ${JSON.stringify(basicPreview)}`)
  await closeImagePreview()

  const fallback = await imagePreview(1).locator('antdwc-image').evaluate(host => {
    const img = host.shadowRoot.querySelector('img')
    return {src: img?.getAttribute('src')?.slice(0, 30), complete: img?.complete, naturalWidth: img?.naturalWidth}
  })
  console.log('image fallback', JSON.stringify(fallback))
  if (!fallback.complete || fallback.naturalWidth !== 640) throw new Error(`image fallback did not load: ${JSON.stringify(fallback)}`)

  const placeholder = await imagePreview(2).evaluate(panel => {
    const outer = panel.querySelector('antdwc-image')
    const inner = outer?.querySelector('[slot="placeholder"]')
    return {
      images: panel.querySelectorAll('antdwc-image').length,
      slot: inner?.getAttribute('slot'),
      width: inner?.width,
      preview: inner?.preview,
    }
  })
  console.log('image placeholder', JSON.stringify(placeholder))
  if (placeholder.images !== 2 || placeholder.slot !== 'placeholder' || placeholder.width !== 200 || placeholder.preview !== false) {
    throw new Error(`image placeholder is wrong: ${JSON.stringify(placeholder)}`)
  }

  const group = await imagePreview(3).evaluate(panel => ({
    groups: panel.querySelectorAll('antdwc-image-preview-group').length,
    images: panel.querySelectorAll('antdwc-image').length,
  }))
  console.log('image preview-group', JSON.stringify(group))
  if (group.groups !== 1 || group.images !== 2) throw new Error(`image preview-group is wrong: ${JSON.stringify(group)}`)
  await imagePreview(3).locator('antdwc-image').first().click()
  await page.waitForTimeout(400)
  const groupPreview = await page.evaluate(() => {
    const previews = Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none')
    return {
      previews: previews.length,
      text: previews[0]?.textContent?.replace(/s+/g, ' ').slice(0, 20),
      imgs: previews.flatMap(preview => Array.from(preview.querySelectorAll('img'))).length,
    }
  })
  console.log('image preview-group open', JSON.stringify(groupPreview))
  if (groupPreview.previews !== 1 || !groupPreview.text.includes('1 / 2') || groupPreview.imgs < 1) {
    throw new Error(`image preview-group did not open: ${JSON.stringify(groupPreview)}`)
  }
  await closeImagePreview()

  await imagePreview(4).locator('antdwc-image').click()
  await page.waitForTimeout(400)
  const album = await page.evaluate(() => {
    const previews = Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none')
    return {
      text: previews[0]?.textContent?.replace(/s+/g, ' ').slice(0, 20),
      imgs: previews.flatMap(preview => Array.from(preview.querySelectorAll('img'))).length,
    }
  })
  console.log('image album', JSON.stringify(album))
  if (!album.text.includes('1 / 3') || album.imgs < 1) throw new Error(`image album is wrong: ${JSON.stringify(album)}`)
  await closeImagePreview()

  await imagePreview(5).locator('antdwc-image').click()
  await page.waitForTimeout(400)
  const previewSrcState = await page.evaluate(() => {
    const previews = Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none')
    return {srcs: previews.flatMap(preview => Array.from(preview.querySelectorAll('img'))).map(img => decodeURIComponent(img.getAttribute('src') ?? ''))}
  })
  console.log('image previewSrc', JSON.stringify(previewSrcState))
  if (!previewSrcState.srcs.some(src => src.includes('Preview HD'))) {
    throw new Error(`image previewSrc did not switch the preview image: ${JSON.stringify(previewSrcState)}`)
  }
  await closeImagePreview()

  await imagePreview(6).locator('antdwc-button').first().click()
  await page.waitForTimeout(400)
  const controlled = await page.evaluate(() => ({
    previews: Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none').length,
    state: Array.from(document.querySelectorAll('.image-demo-state')).map(node => node.textContent).find(text => text?.includes('preview:')),
  }))
  console.log('image controlled', JSON.stringify(controlled))
  if (controlled.previews < 1 || !controlled.state?.includes('preview: open')) {
    throw new Error(`image controlled preview did not open: ${JSON.stringify(controlled)}`)
  }
  await closeImagePreview()

  await imagePreview(7).locator('antdwc-image').click()
  await page.waitForTimeout(400)
  const toolbar = await page.evaluate(() => {
    const previews = Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none')
    return {toolbar: previews[0]?.querySelector('[aria-label="custom toolbar"]')?.textContent, text: previews[0]?.textContent?.slice(0, 80)}
  })
  console.log('image toolbar', JSON.stringify(toolbar))
  if (!toolbar.toolbar?.includes('1')) throw new Error(`image toolbar is missing: ${JSON.stringify(toolbar)}`)
  await closeImagePreview()

  await imagePreview(8).locator('antdwc-image').click()
  await page.waitForTimeout(400)
  const customRender = await page.evaluate(() => {
    const previews = Array.from(document.querySelectorAll('.ant-image-preview')).filter(element => getComputedStyle(element).display !== 'none')
    return {
      text: previews[0]?.textContent?.slice(0, 80),
      imgs: previews.flatMap(preview => Array.from(preview.querySelectorAll('img'))).length,
    }
  })
  console.log('image imageRender', JSON.stringify(customRender))
  if (!customRender.text?.includes('VIDEO PREVIEW')) throw new Error(`image imageRender is wrong: ${JSON.stringify(customRender)}`)
  await closeImagePreview()

  const mask = await imagePreview(9).evaluate(panel => ({
    images: panel.querySelectorAll('antdwc-image').length,
    covers: [...panel.querySelectorAll('antdwc-image')].map(host => host.querySelector('[slot="cover"]')?.textContent),
    masks: [...panel.querySelectorAll('antdwc-image')].map(host => JSON.stringify(host.preview)),
  }))
  console.log('image mask', JSON.stringify(mask))
  if (mask.images !== 3 || mask.covers.join('|') !== 'Default blur|Dimmed mask|No mask' || !mask.masks[0].includes('mask') || !mask.masks[2].includes('false')) {
    throw new Error(`image mask is wrong: ${JSON.stringify(mask)}`)
  }

  const style = await imagePreview(10).locator('antdwc-image').evaluateAll(hosts => hosts.map(host => {
    const root = host.shadowRoot.querySelector('.ant-image')
    const img = host.shadowRoot.querySelector('img')
    return {
      border: root ? getComputedStyle(root).borderColor : '',
      padding: root ? getComputedStyle(root).padding : '',
      filter: img ? getComputedStyle(img).filter : '',
      width: host.width,
    }
  }))
  console.log('image style-class', JSON.stringify(style))
  if (style.length !== 2 || style[0]?.padding !== '4px' || style[1]?.border !== 'rgb(165, 148, 249)' || style[1]?.filter !== 'grayscale(0.5)') {
    throw new Error(`image style-class is wrong: ${JSON.stringify(style)}`)
  }

  const nestedPanel = imagePanels.nth(11)
  await nestedPanel.locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(400)
  const nestedFirst = await nestedPanel.evaluate(panel => {
    const modal = panel.querySelectorAll('antdwc-modal')[0]
    return {open: modal?.open, titles: [...(modal?.shadowRoot.querySelectorAll('.ant-modal-title') ?? [])].map(node => node.textContent)}
  })
  console.log('image nested 1', JSON.stringify(nestedFirst))
  if (!nestedFirst.open || nestedFirst.titles[0] !== 'test1') throw new Error(`image nested level 1 failed: ${JSON.stringify(nestedFirst)}`)
  await nestedPanel.locator('antdwc-modal').nth(0).locator('.ant-modal-footer antdwc-button').click()
  await page.waitForTimeout(400)
  const nestedSecond = await nestedPanel.evaluate(panel => {
    const modal = panel.querySelectorAll('antdwc-modal')[1]
    return {open: modal?.open, titles: [...(modal?.shadowRoot.querySelectorAll('.ant-modal-title') ?? [])].map(node => node.textContent)}
  })
  console.log('image nested 2', JSON.stringify(nestedSecond))
  if (!nestedSecond.open || nestedSecond.titles[0] !== 'test2') throw new Error(`image nested level 2 failed: ${JSON.stringify(nestedSecond)}`)
  await nestedPanel.locator('antdwc-modal').nth(1).locator('.ant-modal-footer antdwc-button').click()
  await page.waitForTimeout(450)
  const nestedThird = await nestedPanel.evaluate(panel => {
    const modal = panel.querySelectorAll('antdwc-modal')[2]
    return {
      open: modal?.open,
      titles: [...(modal?.shadowRoot.querySelectorAll('.ant-modal-title') ?? [])].map(node => node.textContent),
      images: modal?.shadowRoot.querySelectorAll('antdwc-image').length,
    }
  })
  console.log('image nested 3', JSON.stringify(nestedThird))
  if (!nestedThird.open || nestedThird.titles[0] !== 'test3' || nestedThird.images !== 2) {
    throw new Error(`image nested level 3 failed: ${JSON.stringify(nestedThird)}`)
  }
  await nestedPanel.evaluate(panel => {
    for (const modal of panel.querySelectorAll('antdwc-modal')) modal.open = false
  })
  await page.waitForTimeout(300)

  const semanticPanel = imagePanels.nth(12)
  const semanticBefore = await semanticPanel.evaluate(panel => ({
    overlay: document.querySelectorAll('.image-semantic-popup-root').length,
    trigger: panel.querySelector('.demo-panel-preview antdwc-button')?.textContent,
  }))
  console.log('image semantic before', JSON.stringify(semanticBefore))
  if (semanticBefore.overlay !== 0 || semanticBefore.trigger !== 'show grouped preview') {
    throw new Error(`image semantic did not start closed: ${JSON.stringify(semanticBefore)}`)
  }
  await semanticPanel.locator('.demo-panel-preview antdwc-button').first().click()
  await page.waitForTimeout(450)
  const semantic = await semanticPanel.evaluate(panel => ({
    overlay: panel.querySelectorAll('.image-semantic-popup-root').length,
    border: getComputedStyle(panel.querySelector('antdwc-image').shadowRoot.querySelector('.ant-image')).borderColor,
    text: panel.querySelector('.image-semantic-popup-root')?.textContent?.replace(/s+/g, ' ').slice(0, 20),
  }))
  console.log('image semantic', JSON.stringify(semantic))
  if (semantic.overlay !== 1 || semantic.border !== 'rgb(22, 119, 255)' || !semantic.text?.includes('1 / 2')) {
    throw new Error(`image semantic is wrong: ${JSON.stringify(semantic)}`)
  }
  await semanticPanel.locator('antdwc-image-preview-group').evaluate(host => {
    host.preview = {...host.preview, open: false}
  })
  await page.waitForTimeout(250)
  await page.screenshot({path: 'docs/build/site-image.png', fullPage: false})
  }

  await page.goto(`${base}#/components/space`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(1000)
  const spacePage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('space', JSON.stringify(spacePage))
  if (spacePage.demos !== 11) throw new Error(`expected 11 space demos, got ${spacePage.demos}`)
  if (spacePage.migration !== 0) throw new Error(`space still has ${spacePage.migration} unmigrated block(s)`)
  if (spacePage.errors.length) throw new Error(`space demos do not parse:\n${spacePage.errors.join('\n')}`)

  {
  const spacePanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const spacePreview = index => spacePanels.nth(index).locator('.demo-panel-preview')

  const spaceRunErrors = []
  for (let index = 0; index < spacePage.demos; index += 1) {
    const panel = spacePanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(140)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) spaceRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 400)}`)
    await panel.getByText('重置', {exact: true}).click()
    await page.waitForTimeout(100)
  }
  console.log('space run', JSON.stringify({errors: spaceRunErrors}))
  if (spaceRunErrors.length) throw new Error(`space code snippets do not run:\n${spaceRunErrors.join('\n')}`)

  const spaceBasic = await spacePreview(0).locator('antdwc-space').first().evaluate(host => {
    const root = host.shadowRoot.querySelector('.ant-space')
    return {
      children: host.children.length,
      direction: getComputedStyle(root).flexDirection,
      columnGap: getComputedStyle(root).columnGap,
    }
  })
  console.log('space basic', JSON.stringify(spaceBasic))
  if (spaceBasic.children !== 4 || spaceBasic.direction !== 'row' || spaceBasic.columnGap !== '8px') {
    throw new Error(`space basic gap is wrong: ${JSON.stringify(spaceBasic)}`)
  }

  const spaceVertical = await spacePreview(1).locator('antdwc-space').first().evaluate(host => {
    const root = host.shadowRoot.querySelector('.ant-space')
    const cards = [...host.querySelectorAll('antdwc-card')]
    return {
      cards: cards.length,
      direction: getComputedStyle(root).flexDirection,
      rowGap: getComputedStyle(root).rowGap,
      widths: cards.map(card => Math.round(card.getBoundingClientRect().width)),
    }
  })
  console.log('space vertical', JSON.stringify(spaceVertical))
  if (spaceVertical.cards !== 3 || spaceVertical.direction !== 'column' || spaceVertical.rowGap !== '16px' ||
    Math.min(...spaceVertical.widths) < 700) {
    throw new Error(`space vertical layout is wrong: ${JSON.stringify(spaceVertical)}`)
  }

  const spaceSize = await spacePreview(2).locator('antdwc-space').first().evaluate(host => {
    const root = host.shadowRoot.querySelector('.ant-space')
    return {columnGap: getComputedStyle(root).columnGap, buttons: [...host.querySelectorAll('antdwc-button')].length}
  })
  console.log('space size', JSON.stringify(spaceSize))
  if (spaceSize.buttons !== 4 || spaceSize.columnGap !== '8px') throw new Error(`space size small gap is wrong: ${JSON.stringify(spaceSize)}`)

  const spaceAlign = await spacePreview(3).evaluate(panel => [...panel.querySelectorAll('antdwc-space')].map(host => ({
    align: host.align,
    alignItems: getComputedStyle(host.shadowRoot.querySelector('.ant-space')).alignItems,
  })))
  console.log('space align', JSON.stringify(spaceAlign))
  if (spaceAlign.length !== 5 || spaceAlign.map(row => row.alignItems).join('|') !== 'center|flex-start|flex-end|baseline|stretch') {
    throw new Error(`space align values are wrong: ${JSON.stringify(spaceAlign)}`)
  }

  const spaceWrap = await spacePreview(4).locator('antdwc-space').first().evaluate(host => {
    const root = host.shadowRoot.querySelector('.ant-space')
    return {
      buttons: [...host.querySelectorAll('antdwc-button')].length,
      wrap: getComputedStyle(root).flexWrap,
      height: Math.round(root.getBoundingClientRect().height),
      rowGap: getComputedStyle(root).rowGap,
    }
  })
  console.log('space wrap', JSON.stringify(spaceWrap))
  // The number of rows depends on the demo card width; require at least two
  // wrapped rows (> 32px single button height) rather than a hard-coded pixel height.
  if (spaceWrap.buttons !== 20 || spaceWrap.wrap !== 'wrap' || spaceWrap.height <= 32 || spaceWrap.rowGap !== '16px') {
    throw new Error(`space wrap is wrong: ${JSON.stringify(spaceWrap)}`)
  }

  const spaceSeparator = await spacePreview(5).evaluate(panel => [...panel.querySelectorAll('.space-demo-semantic-separator')].map(node => node.textContent))
  console.log('space separator', JSON.stringify(spaceSeparator))
  if (spaceSeparator.join('') !== '||') throw new Error(`space separator bars are wrong: ${JSON.stringify(spaceSeparator)}`)

  const spaceCompact = await spacePreview(6).locator('antdwc-space-compact').evaluateAll(hosts => hosts.map(host => ({
    inputs: [...host.querySelectorAll('antdwc-input')].map(input => input.shadowRoot.querySelector('input')?.value),
    widths: [...host.querySelectorAll('antdwc-input')].map(input => Math.round(input.shadowRoot.querySelector('input')?.getBoundingClientRect().width ?? 0)),
  })))
  console.log('space compact', JSON.stringify(spaceCompact))
  if (spaceCompact.length !== 4 || spaceCompact[0].inputs.join('|') !== '0571|26888888' ||
    Math.min(...spaceCompact.flatMap(row => row.widths)) < 100) {
    throw new Error(`space compact inputs are wrong: ${JSON.stringify(spaceCompact)}`)
  }

  const spaceCompactButtons = await spacePreview(7).locator('antdwc-space-compact').evaluateAll(hosts => hosts.map(host => ({
    buttons: [...host.querySelectorAll('antdwc-button')].length,
    width: Math.round(host.getBoundingClientRect().width),
  })))
  console.log('space compact-buttons', JSON.stringify(spaceCompactButtons))
  if (spaceCompactButtons.length !== 2 || spaceCompactButtons[0].buttons !== 7 || spaceCompactButtons[1].buttons !== 4) {
    throw new Error(`space compact button groups are wrong: ${JSON.stringify(spaceCompactButtons)}`)
  }

  const spaceCompactVertical = await spacePreview(8).locator('antdwc-space-compact').evaluateAll(hosts => hosts.map(host => ({
    direction: getComputedStyle(host.shadowRoot.querySelector('.ant-space-compact') ?? host.shadowRoot.querySelector('.ant-space')).flexDirection,
    buttons: [...host.querySelectorAll('antdwc-button')].length,
  })))
  console.log('space compact-vertical', JSON.stringify(spaceCompactVertical))
  if (spaceCompactVertical.length !== 3 || spaceCompactVertical.some(group => group.direction !== 'column' || group.buttons !== 3)) {
    throw new Error(`space compact vertical groups are wrong: ${JSON.stringify(spaceCompactVertical)}`)
  }

  const spaceStyle = await spacePreview(9).evaluate(panel => [...panel.querySelectorAll('antdwc-space')].map(host => ({
    borderStyle: getComputedStyle(host).borderStyle,
    itemBackgrounds: [...host.querySelectorAll('.space-demo-semantic-item')].map(node => getComputedStyle(node).backgroundColor),
  })))
  console.log('space style-class', JSON.stringify(spaceStyle))
  if (spaceStyle.length !== 2 || spaceStyle[0].borderStyle !== 'dashed' ||
    spaceStyle[0].itemBackgrounds.some(color => color !== 'rgb(240, 240, 240)')) {
    throw new Error(`space style-class is wrong: ${JSON.stringify(spaceStyle)}`)
  }

  const spaceSemantic = await spacePreview(10).evaluate(panel => {
    const host = panel.querySelector('antdwc-space')
    const bars = [...panel.querySelectorAll('.space-demo-semantic-separator')]
    return {
      borderStyle: getComputedStyle(host).borderStyle,
      bars: bars.map(bar => bar.textContent),
      barColor: bars[0] ? getComputedStyle(bars[0]).color : '',
      items: panel.querySelectorAll('.space-demo-semantic-item').length,
    }
  })
  console.log('space semantic', JSON.stringify(spaceSemantic))
  if (spaceSemantic.borderStyle !== 'dashed' || spaceSemantic.bars.join('') !== '||' ||
    spaceSemantic.barColor !== 'rgb(207, 19, 34)' || spaceSemantic.items !== 3) {
    throw new Error(`space semantic is wrong: ${JSON.stringify(spaceSemantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-space.png', fullPage: false})
  }

  await page.goto(`${base}#/components/transfer`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(1400)
  const transferPage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('transfer', JSON.stringify(transferPage))
  if (transferPage.demos !== 13) throw new Error(`expected 13 transfer demos, got ${transferPage.demos}`)
  if (transferPage.migration !== 0) throw new Error(`transfer still has ${transferPage.migration} unmigrated block(s)`)
  if (transferPage.errors.length) throw new Error(`transfer demos do not parse:\n${transferPage.errors.join('\n')}`)

  {
  const transferPanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const transferPreview = index => transferPanels.nth(index).locator('.demo-panel-preview')
  const transferHost = index => transferPreview(index).locator('antdwc-transfer').first()

  const transferRunErrors = []
  for (let index = 0; index < transferPage.demos; index += 1) {
    const panel = transferPanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(160)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) transferRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 400)}`)
    await panel.getByText('重置', {exact: true}).click()
    await page.waitForTimeout(120)
  }
  console.log('transfer run', JSON.stringify({errors: transferRunErrors}))
  if (transferRunErrors.length) throw new Error(`transfer code snippets do not run:\n${transferRunErrors.join('\n')}`)

  const basic = await transferHost(0).evaluate(host => {
    const root = host.shadowRoot
    return {
      sections: [...root.querySelectorAll('.ant-transfer-section')].map(section => ({
        items: section.querySelectorAll('.ant-transfer-list-content-item').length,
        header: section.querySelector('.ant-transfer-list-header')?.textContent?.trim(),
      })),
      actions: [...root.querySelectorAll('.ant-transfer-actions button')].map(button => button.textContent?.trim()),
    }
  })
  console.log('transfer basic', JSON.stringify(basic))
  if (basic.sections.length !== 2 || basic.sections[0].items !== 11 || basic.sections[1].items !== 9) {
    throw new Error(`transfer basic lists are wrong: ${JSON.stringify(basic)}`)
  }

  const sourceItems = transferHost(0).locator('.ant-transfer-section').first().locator('.ant-transfer-list-content-item')
  await sourceItems.first().click()
  await page.waitForTimeout(200)
  const selected = await transferHost(0).evaluate(host => [
    ...host.shadowRoot.querySelectorAll('.ant-transfer-list-header'),
  ].map(header => header.textContent?.trim()))
  console.log('transfer select', JSON.stringify(selected))
  if (!selected[0]?.includes('1/11')) throw new Error(`transfer selection is wrong: ${JSON.stringify(selected)}`)
  await transferHost(0).locator('.ant-transfer-actions button').first().click()
  await page.waitForTimeout(450)
  const moved = await transferHost(0).evaluate(host => ({
    targetKeys: host.targetKeys?.length,
    targetItems: host.shadowRoot.querySelectorAll('.ant-transfer-section')[1]?.querySelectorAll('.ant-transfer-list-content-item').length,
  }))
  const movedState = await transferPreview(0).locator('.transfer-demo-state').textContent()
  console.log('transfer move', JSON.stringify({moved, movedState}))
  if (moved.targetKeys !== 10 || moved.targetItems !== 10 || !movedState?.includes('change: right')) {
    throw new Error(`transfer move is wrong: ${JSON.stringify({moved, movedState})}`)
  }

  const oneWay = await transferHost(1).evaluate(host => ({
    actions: [...host.shadowRoot.querySelectorAll('.ant-transfer-actions button')].length,
    headers: [...host.shadowRoot.querySelectorAll('.ant-transfer-list-header')].map(header => header.textContent?.trim()),
  }))
  console.log('transfer oneWay', JSON.stringify(oneWay))
  if (oneWay.actions !== 1 || !oneWay.headers[0]?.includes('14 items')) throw new Error(`transfer oneWay is wrong: ${JSON.stringify(oneWay)}`)
  await transferPreview(1).locator('antdwc-switch .ant-switch').click()
  await page.waitForTimeout(300)
  const oneWayDisabled = await transferHost(1).evaluate(host => host.disabled)
  if (!oneWayDisabled) throw new Error('transfer oneWay switch did not disable the transfer')

  const searchInputs = transferHost(2).locator('input[placeholder="Search here"]')
  const searchCount = await searchInputs.count()
  await searchInputs.first().fill('not-found-value')
  await page.waitForTimeout(300)
  const searchHeaders = await transferHost(2).evaluate(host => [
    ...host.shadowRoot.querySelectorAll('.ant-transfer-list-header'),
  ].map(header => header.textContent?.trim()))
  console.log('transfer search', JSON.stringify({searchCount, searchHeaders}))
  if (searchCount !== 2 || !searchHeaders[0]?.includes('0 item') || !searchHeaders[1]?.includes('10 items')) {
    throw new Error(`transfer search filter is wrong: ${JSON.stringify({searchCount, searchHeaders})}`)
  }

  const advanced = await transferHost(3).evaluate(host => {
    const section = host.shadowRoot.querySelector('.ant-transfer-section')
    return {
      width: getComputedStyle(section).width,
      height: getComputedStyle(section).height,
      actions: [...host.shadowRoot.querySelectorAll('.ant-transfer-actions button')].map(button => button.textContent?.trim()),
    }
  })
  console.log('transfer advanced', JSON.stringify(advanced))
  if (advanced.width !== '250px' || advanced.height !== '300px' || advanced.actions.join('|') !== 'to right|to left') {
    throw new Error(`transfer advanced styles/actions are wrong: ${JSON.stringify(advanced)}`)
  }

  const customItem = await transferHost(4).evaluate(host => ({
    first: host.shadowRoot.querySelector('.ant-transfer-list-content-item')?.textContent?.trim(),
    width: getComputedStyle(host.shadowRoot.querySelector('.ant-transfer-section')).width,
  }))
  console.log('transfer custom-item', JSON.stringify(customItem))
  if (!customItem.first?.includes('content1 - description of content1') || customItem.width !== '300px') {
    throw new Error(`transfer custom render is wrong: ${JSON.stringify(customItem)}`)
  }

  const actions = await transferHost(5).evaluate(host => ({
    labels: [...host.shadowRoot.querySelectorAll('.ant-transfer-actions button')].map(button => button.textContent?.trim()),
    disabled: [...host.shadowRoot.querySelectorAll('.ant-transfer-actions button')].map(button => button.disabled),
  }))
  console.log('transfer actions', JSON.stringify(actions))
  if (actions.labels.join('|') !== 'Move To Right|Move To Left' || !actions.disabled.every(Boolean)) {
    throw new Error(`transfer custom actions are wrong: ${JSON.stringify(actions)}`)
  }

  const large = await transferHost(6).evaluate(host => ({
    headers: [...host.shadowRoot.querySelectorAll('.ant-transfer-list-header')].map(header => header.textContent?.trim()),
    paginations: host.shadowRoot.querySelectorAll('.ant-pagination').length,
    actions: [...host.shadowRoot.querySelectorAll('.ant-transfer-actions button')].length,
  }))
  console.log('transfer large-data', JSON.stringify(large))
  if (!large.headers.every(text => text?.includes('1000 items')) || large.paginations !== 2 || large.actions !== 2) {
    throw new Error(`transfer pagination is wrong: ${JSON.stringify(large)}`)
  }
  await transferPreview(6).locator('antdwc-switch .ant-switch').click()
  await page.waitForTimeout(300)
  const largeOneWay = await transferHost(6).evaluate(host => host.oneWay)
  if (!largeOneWay) throw new Error('transfer large-data oneWay switch did not update the host')

  const table = await transferHost(7).evaluate(host => ({
    first: host.shadowRoot.querySelector('.ant-transfer-list-content-item')?.textContent?.trim(),
    sections: [...host.shadowRoot.querySelectorAll('.ant-transfer-section')].map(section => Math.round(section.getBoundingClientRect().width)),
  }))
  console.log('transfer table', JSON.stringify(table))
  if (!table.first?.includes('[cat] content1') || table.sections.some(width => width < 300)) {
    throw new Error(`transfer table demo is wrong: ${JSON.stringify(table)}`)
  }

  const tree = await transferHost(8).evaluate(host => ({
    first: host.shadowRoot.querySelector('.ant-transfer-list-content-item')?.textContent?.trim(),
    items: host.shadowRoot.querySelectorAll('.ant-transfer-list-content-item').length,
  }))
  console.log('transfer tree', JSON.stringify(tree))
  if (!tree.first?.includes('0-0') || tree.items !== 7) throw new Error(`transfer tree demo is wrong: ${JSON.stringify(tree)}`)

  const status = await transferPreview(9).locator('antdwc-transfer').evaluateAll(hosts => hosts.map(host => ({
    status: host.status,
    border: getComputedStyle(host.shadowRoot.querySelector('.ant-transfer-section')).borderColor,
    search: host.shadowRoot.querySelectorAll('input[placeholder="Search here"]').length,
  })))
  console.log('transfer status', JSON.stringify(status))
  if (status[0]?.border !== 'rgb(255, 77, 79)' || status[1]?.border !== 'rgb(250, 173, 20)' || status[1]?.search !== 2) {
    throw new Error(`transfer status is wrong: ${JSON.stringify(status)}`)
  }

  const styleClass = await transferPreview(10).locator('antdwc-transfer').evaluateAll(hosts => hosts.map(host => {
    const root = host.shadowRoot
    return {
      sectionClass: root.querySelector('.ant-transfer-section')?.className,
      backgrounds: [...root.querySelectorAll('.ant-transfer-section')].map(section => getComputedStyle(section).backgroundColor),
      headerColor: getComputedStyle(root.querySelector('.ant-transfer-list-header')).color,
      headerWeight: getComputedStyle(root.querySelector('.ant-transfer-list-header')).fontWeight,
    }
  }))
  console.log('transfer style-class', JSON.stringify(styleClass))
  if (!styleClass[0]?.sectionClass?.includes('transfer-demo-section') ||
    styleClass[1]?.backgrounds[0] !== 'rgba(246, 255, 237, 0.6)' ||
    styleClass[1]?.headerColor !== 'rgb(141, 188, 199)' || styleClass[0]?.headerWeight !== '700') {
    throw new Error(`transfer style-class is wrong: ${JSON.stringify(styleClass)}`)
  }

  const selectAll = await transferHost(11).evaluate(host => ({
    headers: [...host.shadowRoot.querySelectorAll('.ant-transfer-list-header')].map(header => header.textContent?.trim()),
  }))
  console.log('transfer select-all', JSON.stringify(selectAll))
  if (!selectAll.headers[0]?.includes('Select All') || !selectAll.headers[1]?.includes('0/3')) {
    throw new Error(`transfer select-all labels are wrong: ${JSON.stringify(selectAll)}`)
  }

  const semantic = await transferHost(12).evaluate(host => {
    const root = host.shadowRoot
    const section = root.querySelector('.ant-transfer-section')
    return {
      classes: [...root.querySelectorAll('[class*="transfer-semantic-"]')].map(node => node.className).join(' '),
      width: getComputedStyle(section).width,
      height: getComputedStyle(section).height,
      footer: host.querySelector('.transfer-semantic-footer-content')?.textContent,
    }
  })
  console.log('transfer semantic', JSON.stringify(semantic))
  if (!semantic.classes.includes('transfer-semantic-item')  ||
    semantic.width !== '200px' || semantic.height !== '250px' || semantic.footer !== 'Custom Footer') {
    throw new Error(`transfer semantic is wrong: ${JSON.stringify(semantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-transfer.png', fullPage: false})
  }

  await page.goto(`${base}#/components/listy`, {waitUntil: 'networkidle'})
  await page.waitForTimeout(1000)
  const listyPage = await page.evaluate(() => ({
    demos: Array.from(document.querySelectorAll('.demo-panel')).filter(panel => panel.querySelector('.demo-panel-title')).length,
    migration: document.querySelectorAll('.demo-migration').length,
    errors: Array.from(document.querySelectorAll('.demo-code-error')).map(element => element.textContent?.trim()).filter(Boolean),
  }))
  console.log('listy', JSON.stringify(listyPage))
  if (listyPage.demos !== 11) throw new Error(`expected 11 listy demos, got ${listyPage.demos}`)
  if (listyPage.migration !== 0) throw new Error(`listy still has ${listyPage.migration} unmigrated block(s)`)
  if (listyPage.errors.length) throw new Error(`listy demos do not parse:\n${listyPage.errors.join('\n')}`)

  {
  const listyPanels = page.locator('.demo-panel').filter({has: page.locator('.demo-panel-title')})
  const listyPreview = index => listyPanels.nth(index).locator('.demo-panel-preview')
  const listyState = async index => listyPreview(index).locator('antdwc-listy').evaluateAll(hosts =>
    hosts.map(host => {
      const root = host.shadowRoot
      return {
        rows: root.querySelectorAll('.ant-listy-item').length,
        headers: root.querySelectorAll('.ant-listy-group-header').length,
        items: host.items?.length,
        text: [...root.querySelectorAll('.ant-listy-item, .ant-listy-group-header')].map(node => node.textContent).join(' ').replace(/\s+/g, ' ').trim().slice(0, 220),
        height: host.getAttribute('height'),
        scrollWidth: host.getAttribute('scroll-width'),
        hoverable: host.rowHoverable,
        virtual: host.virtual,
      }
    }))

  const listyRunErrors = []
  for (let index = 0; index < listyPage.demos; index += 1) {
    const panel = listyPanels.nth(index)
    await panel.getByText('编辑', {exact: true}).click()
    await panel.getByText('运行', {exact: true}).click()
    await page.waitForTimeout(120)
    const error = await panel.locator('.demo-code-error').textContent()
    if (error?.trim()) listyRunErrors.push(`#${index + 1}: ${error.trim().slice(0, 400)}`)
    await panel.getByText('重置', {exact: true}).click()
    await page.waitForTimeout(80)
  }
  console.log('listy run', JSON.stringify({errors: listyRunErrors}))
  if (listyRunErrors.length) throw new Error(`listy code snippets do not run:\n${listyRunErrors.join('\n')}`)

  const basic = await listyState(0)
  console.log('listy basic', JSON.stringify(basic))
  if (basic[0]?.rows !== 20 || basic[0]?.height !== '400' || !basic[0]?.text.includes('Item 19')) {
    throw new Error(`listy basic is wrong: ${JSON.stringify(basic)}`)
  }

  const hoverable = await listyState(1)
  console.log('listy row-hoverable', JSON.stringify(hoverable))
  if (hoverable.length !== 2 || hoverable[0]?.rows !== 4 || hoverable[1]?.rows !== 4 || hoverable[0]?.hoverable !== true || hoverable[1]?.hoverable !== false) {
    throw new Error(`listy row-hoverable is wrong: ${JSON.stringify(hoverable)}`)
  }

  const virtual = await listyState(2)
  console.log('listy virtual', JSON.stringify(virtual))
  if (virtual[0]?.items !== 10000 || !virtual[0]?.virtual || virtual[0]?.rows < 5 || virtual[0]?.rows > 40) {
    throw new Error(`listy virtual is wrong: ${JSON.stringify(virtual)}`)
  }

  const horizontal = await listyState(3)
  console.log('listy horizontal', JSON.stringify(horizontal))
  if (horizontal[0]?.items !== 1000 || horizontal[0]?.scrollWidth !== '1000' || horizontal[0]?.headers < 1 ||
    !horizontal[0]?.text.includes('No. 0 Zhongshan Road')) {
    throw new Error(`listy horizontal is wrong: ${JSON.stringify(horizontal)}`)
  }

  const grouped = await listyState(4)
  console.log('listy group', JSON.stringify(grouped))
  if (grouped[0]?.rows !== 20 || grouped[0]?.headers !== 10 || !grouped[0]?.text.includes('Aaron Baker')) {
    throw new Error(`listy group is wrong: ${JSON.stringify(grouped)}`)
  }

  const scrollPanel = listyPanels.nth(5)
  const scrollButtons = scrollPanel.locator('.demo-panel-preview antdwc-button')
  await scrollButtons.nth(0).click()
  await page.waitForTimeout(400)
  const scrolled = await scrollPanel.locator('.listy-demo-state').textContent()
  console.log('listy scroll-to', JSON.stringify({scrolled}))
  if (!/scrollTop: \d+px/.test(scrolled ?? '') || Number((scrolled ?? '').match(/\d+/)?.[0]) <= 0) {
    throw new Error(`listy scrollTo item did not move: ${scrolled}`)
  }
  await scrollButtons.nth(2).click()
  await page.waitForTimeout(300)
  const backTop = await scrollPanel.locator('.listy-demo-state').textContent()
  console.log('listy back-to-top', JSON.stringify({backTop}))
  if (backTop?.trim() !== 'scrollTop: 0px') throw new Error(`listy scrollTo(0) failed: ${backTop}`)

  const rich = await listyState(6)
  console.log('listy rich', JSON.stringify(rich))
  if (rich[0]?.rows !== 12 || !rich[0]?.text.includes('Olivia') || !rich[0]?.text.includes('merge request')) {
    throw new Error(`listy rich is wrong: ${JSON.stringify(rich)}`)
  }

  const drag = await listyPreview(7).locator('antdwc-listy').evaluate(host => ({
    rows: host.shadowRoot.querySelectorAll('.ant-listy-item').length,
    draggable: [...host.shadowRoot.querySelectorAll('.ant-listy-item')].filter(row => row.firstElementChild?.draggable).length,
  }))
  console.log('listy drag', JSON.stringify(drag))
  if (drag.rows !== 20 || drag.draggable !== 20) throw new Error(`listy drag rows are not draggable: ${JSON.stringify(drag)}`)

  const infinitePanel = listyPanels.nth(8)
  const beforeInfinite = await infinitePanel.locator('.listy-demo-state').textContent()
  await infinitePanel.locator('antdwc-listy').evaluate(host => {
    const root = host.shadowRoot
    const scrollable = [...root.querySelectorAll('*')].find(element => element.scrollHeight > element.clientHeight + 10)
    if (scrollable) scrollable.scrollTop = scrollable.scrollHeight
  })
  await page.waitForTimeout(900)
  const afterInfinite = await infinitePanel.locator('.listy-demo-state').textContent()
  const infiniteRows = await infinitePanel.locator('antdwc-listy').evaluate(host => host.shadowRoot.querySelectorAll('.ant-listy-item').length)
  console.log('listy infinite', JSON.stringify({beforeInfinite, afterInfinite, rows: infiniteRows}))
  if (beforeInfinite?.trim() !== '50 items loaded' || afterInfinite?.trim() !== '100 items loaded' || infiniteRows > 40) {
    throw new Error(`listy infinite load is wrong: ${JSON.stringify({beforeInfinite, afterInfinite, rows: infiniteRows})}`)
  }

  const styleClass = await listyPreview(9).locator('antdwc-listy').evaluate(host => {
    const root = host.shadowRoot
    const list = root.querySelector('.ant-listy')
    const item = root.querySelector('.ant-listy-item')
    return {
      rows: root.querySelectorAll('.ant-listy-item').length,
      headers: root.querySelectorAll('.ant-listy-group-header').length,
      border: list ? getComputedStyle(list).borderColor : '',
      fontStyle: item ? getComputedStyle(item).fontStyle : '',
    }
  })
  console.log('listy style-class', JSON.stringify(styleClass))
  if (styleClass.rows !== 8 || styleClass.headers !== 3 || styleClass.border !== 'rgb(145, 202, 255)' || styleClass.fontStyle !== 'italic') {
    throw new Error(`listy style-class is wrong: ${JSON.stringify(styleClass)}`)
  }

  const semantic = await listyPreview(10).locator('antdwc-listy').evaluate(host => {
    const root = host.shadowRoot
    const list = root.querySelector('.ant-listy')
    const item = root.querySelector('.ant-listy-item')
    const header = root.querySelector('.ant-listy-group-header')
    return {
      rows: root.querySelectorAll('.ant-listy-item').length,
      border: list ? getComputedStyle(list).borderColor : '',
      itemBackground: item ? getComputedStyle(item).backgroundColor : '',
      headerBackground: header ? getComputedStyle(header).backgroundColor : '',
    }
  })
  console.log('listy semantic', JSON.stringify(semantic))
  if (semantic.rows !== 8 || semantic.border !== 'rgb(22, 119, 255)' ||
    semantic.itemBackground !== 'rgb(246, 255, 237)' || semantic.headerBackground !== 'rgb(230, 244, 255)') {
    throw new Error(`listy semantic styles are wrong: ${JSON.stringify(semantic)}`)
  }
  await page.screenshot({path: 'docs/build/site-listy.png', fullPage: false})
  }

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
  await page.getByText('Input 输入框').click()

  if (home.cards < 72) throw new Error(`expected 72 component cards, got ${home.cards}`)
  if (button.demos !== 15) throw new Error(`expected 15 button demos, got ${button.demos}`)
  if (button.toc < 10) throw new Error(`expected a populated TOC, got ${button.toc}`)
  if (playground.tokens < 20) throw new Error(`expected highlighted code tokens, got ${playground.tokens}`)
  if (!playground.edited || playground.error) {
    throw new Error(`playground did not update preview: ${JSON.stringify(playground)}`)
  }
  if (input.demos !== 24) throw new Error(`expected 24 input demos, got ${input.demos}`)
  if (alert.demos !== 14) throw new Error(`expected 14 alert demos, got ${alert.demos}`)
  if (alert.errors.length) throw new Error(`alert demos do not parse:\n${alert.errors.join('\n')}`)
  if (alert.styles) throw new Error(`alert demos leave light-DOM inline styles: ${alert.styles}`)
  if (timeline.demos !== 14) throw new Error(`expected 14 timeline demos, got ${timeline.demos}`)
  if (timeline.errors.length) throw new Error(`timeline demos do not parse:\n${timeline.errors.join('\n')}`)
  if (timeline.styles) throw new Error(`timeline demos leave light-DOM inline styles: ${timeline.styles}`)
  if (switches.demos !== 8) throw new Error(`expected 8 switch demos, got ${switches.demos}`)
  if (switches.errors.length) throw new Error(`switch demos do not parse:\n${switches.errors.join('\n')}`)
  if (switches.styles) throw new Error(`switch demos leave light-DOM inline styles: ${switches.styles}`)
  if (checkboxes.demos !== 9) throw new Error(`expected 9 checkbox demos, got ${checkboxes.demos}`)
  if (checkboxes.errors.length) throw new Error(`checkbox demos do not parse:\n${checkboxes.errors.join('\n')}`)
  if (checkboxes.styles) throw new Error(`checkbox demos leave light-DOM inline styles: ${checkboxes.styles}`)
  if (rates.demos !== 9) throw new Error(`expected 9 rate demos, got ${rates.demos}`)
  if (rates.errors.length) throw new Error(`rate demos do not parse:\n${rates.errors.join('\n')}`)
  if (rates.styles) throw new Error(`rate demos leave light-DOM inline styles: ${rates.styles}`)
  if (empties.demos !== 7) throw new Error(`expected 7 empty demos, got ${empties.demos}`)
  if (empties.errors.length) throw new Error(`empty demos do not parse:\n${empties.errors.join('\n')}`)
  if (empties.styles) throw new Error(`empty demos leave light-DOM inline styles: ${empties.styles}`)
  if (breadcrumbs.demos !== 9) throw new Error(`expected 9 breadcrumb demos, got ${breadcrumbs.demos}`)
  if (breadcrumbs.errors.length) throw new Error(`breadcrumb demos do not parse:\n${breadcrumbs.errors.join('\n')}`)
  if (breadcrumbs.styles) throw new Error(`breadcrumb demos leave light-DOM inline styles: ${breadcrumbs.styles}`)
  if (popovers.demos !== 9) throw new Error(`expected 9 popover demos, got ${popovers.demos}`)
  if (popovers.errors.length) throw new Error(`popover demos do not parse:\n${popovers.errors.join('\n')}`)
  if (popovers.styles) throw new Error(`popover demos leave light-DOM inline styles: ${popovers.styles}`)
  if (affixes.demos !== 3) throw new Error(`expected 3 affix demos, got ${affixes.demos}`)
  if (affixes.errors.length) throw new Error(`affix demos do not parse:\n${affixes.errors.join('\n')}`)
  if (affixes.styles) throw new Error(`affix demos leave light-DOM inline styles: ${affixes.styles}`)
  if (descriptionSets.demos !== 10) throw new Error(`expected 10 descriptions demos, got ${descriptionSets.demos}`)
  if (descriptionSets.errors.length) throw new Error(`descriptions demos do not parse:\n${descriptionSets.errors.join('\n')}`)
  if (descriptionSets.styles) throw new Error(`descriptions demos leave light-DOM inline styles: ${descriptionSets.styles}`)
  if (tags.demos !== 10) throw new Error(`expected 10 tag demos, got ${tags.demos}`)
  if (tags.errors.length) throw new Error(`tag demos do not parse:\n${tags.errors.join('\n')}`)
  if (tags.styles) throw new Error(`tag demos leave light-DOM inline styles: ${tags.styles}`)
  if (avatars.demos !== 7) throw new Error(`expected 7 avatar demos, got ${avatars.demos}`)
  if (avatars.errors.length) throw new Error(`avatar demos do not parse:\n${avatars.errors.join('\n')}`)
  if (avatars.styles) throw new Error(`avatar demos leave light-DOM inline styles: ${avatars.styles}`)
  if (layouts.demos !== 10) throw new Error(`expected 10 layout demos, got ${layouts.demos}`)
  if (layouts.errors.length) throw new Error(`layout demos do not parse:\n${layouts.errors.join('\n')}`)
  if (layouts.styles) throw new Error(`layout demos leave light-DOM inline styles: ${layouts.styles}`)
  if (input.errors.length) throw new Error(`input demos do not parse:\n${input.errors.join('\n')}`)
  if (!input.hash.includes('/components/input')) throw new Error(`menu navigation failed: ${input.hash}`)
  if (filtered !== 1) throw new Error(`expected one Table menu item, got ${filtered}`)
  if (!dark.dark) throw new Error('dark theme did not apply')
  if (errors.length) throw new Error(`console errors:\n${errors.join('\n')}`)
  console.log(`ok; warnings=${warnings.length}`)
} finally {
  await browser.close()
}

