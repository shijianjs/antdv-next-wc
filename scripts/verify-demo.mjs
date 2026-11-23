// Headless Playwright check for the demo page.
// Usage: node scripts/verify-demo.mjs [url]
import { chromium } from 'playwright'
import { mkdirSync, existsSync, readdirSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const url = process.argv[2] ?? 'http://localhost:5173/'
const shot = resolve('docs/build/demo-verify.png')
mkdirSync(dirname(shot), { recursive: true })

// Reuse a Chromium already cached under %LOCALAPPDATA%\ms-playwright so a
// version mismatch between this playwright package and the cached build does
// not force another download. PLAYWRIGHT_CHROMIUM overrides the path.
function cachedChromium() {
  if (process.env.PLAYWRIGHT_CHROMIUM) return process.env.PLAYWRIGHT_CHROMIUM
  const root = resolve(process.env.LOCALAPPDATA ?? '', 'ms-playwright')
  if (!existsSync(root)) return undefined
  const builds = readdirSync(root)
    .filter((name) => /^chromium-\d+$/.test(name))
    .sort()
    .reverse()
  for (const build of builds) {
    const exe = resolve(root, build, 'chrome-win64', 'chrome.exe')
    if (existsSync(exe)) return exe
  }
  return undefined
}

const browser = await chromium.launch({ executablePath: cachedChromium() })
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
const problems = []

page.on('console', (msg) => {
  if (msg.type() === 'error' || msg.type() === 'warning') {
    problems.push(`[${msg.type()}] ${msg.text()}`)
  }
})
page.on('pageerror', (err) => problems.push(`[pageerror] ${err.stack ?? err.message}`))

await page.goto(url, { waitUntil: 'networkidle' })
await page.waitForTimeout(1000)

const report = await page.evaluate(() => {
  const tags = Array.from(document.querySelectorAll('*'))
    .map((el) => el.tagName.toLowerCase())
    .filter((t) => t.startsWith('antdwc-'))
  const hosts = [...new Set(tags)]
  const hostEls = hosts.map((tag) => document.querySelector(tag))
  return {
    title: document.title,
    hostCount: tags.length,
    hostTags: hosts.length,
    missingDefinition: hosts.filter(
      (t) => !customElements.get(t) || !(customElements.get(t) instanceof Function),
    ),
    firstTag: hosts[0],
    shadowHosts: hostEls.filter((el) => el?.shadowRoot).length,
    shadowHtmlLength: hostEls.reduce((sum, el) => sum + (el?.shadowRoot?.innerHTML.length ?? 0), 0),
    shadowStyleTags: hostEls.reduce(
      (sum, el) => sum + (el?.shadowRoot?.querySelectorAll('style').length ?? 0),
      0,
    ),
    primaryButtonBackground: (() => {
      const host = document.querySelector('antdwc-button[type="primary"]')
      const button = host?.shadowRoot?.querySelector('button')
      return button ? getComputedStyle(button).backgroundColor : ''
    })(),
    bodyTextLength: document.body.innerText.trim().length,
    lightInlineStyles: document.querySelectorAll('#root [style]').length,
    demoRootChildren: document.querySelector('#root')?.children.length ?? -1,
  }
})

await page.screenshot({ path: shot, fullPage: true })

// Services are plain globals, not tags: click the demo buttons through their
// shadow roots and make sure the holders land on document.body.
const services = await page.evaluate(async () => {
  const clickByText = (text) => {
    const host = [...document.querySelectorAll('antdwc-button')].find(
      (el) => el.textContent?.trim() === text,
    )
    host?.shadowRoot?.querySelector('button')?.click()
    return Boolean(host?.shadowRoot)
  }
  clickByText('message.success')
  clickByText('notification.info')
  await new Promise((resolve) => setTimeout(resolve, 500))
  return {
    messageNotices: document.querySelectorAll('.ant-message-notice').length,
    notifications: document.querySelectorAll('.ant-notification-notice').length,
  }
})

// The reason this library exists in shadow form: an *outer* shadow root used to
// kill every light-DOM-based interaction. Create the element inside one.
const outerShadow = await page.evaluate(async () => {
  const host = document.createElement('div')
  const root = host.attachShadow({ mode: 'open' })
  document.body.append(host)
  const button = document.createElement('antdwc-button')
  button.setAttribute('type', 'primary')
  button.textContent = 'inside outer shadow'
  root.append(button)
  await new Promise((resolve) => setTimeout(resolve, 800))
  const inner = button.shadowRoot
  const node = inner?.querySelector('button')
  return {
    upgraded: Boolean(inner),
    htmlLength: inner?.innerHTML.length ?? 0,
    adoptedSheets: inner?.adoptedStyleSheets.length ?? 0,
    background: node ? getComputedStyle(node).backgroundColor : '',
  }
})

// Popup overlays must land inside the element's own shadow root, otherwise the
// static component CSS adopted there cannot reach them.
const popups = []
{
  const tags = ['antdwc-tooltip', 'antdwc-popover', 'antdwc-popconfirm', 'antdwc-dropdown']
  for (const tag of tags) {
    const locators = page.locator(tag)
    const count = await locators.count()
    for (let i = 0; i < count; i++) {
      const host = locators.nth(i)
      await host.scrollIntoViewIfNeeded()
      const box = await host.boundingBox()
      if (!box) continue
      await page.mouse.click(box.x + Math.min(20, box.width / 2), box.y + box.height / 2)
      await page.waitForTimeout(400)
      popups.push(
        await host.evaluate((el) => ({
          tag: el.tagName.toLowerCase(),
          popup: Boolean(el.shadowRoot?.querySelector('.ant-tooltip, .ant-popover, .ant-dropdown')),
          popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
          sheetCount: el.shadowRoot?.adoptedStyleSheets.length ?? 0,
        })),
      )
    }
  }
}
// Modal/Drawer use `getContainer`, not `getPopupContainer`. Opening through a
// real click also proves the trigger's open prop and the dialog's own close
// button round-trip through antdwc-* events.
const overlays = []
{
  for (const {openText, tag, selector, closeSelector} of [
    {openText: 'open modal', tag: 'antdwc-modal', selector: '.ant-modal-container', closeSelector: '.ant-modal-close'},
    {openText: 'open drawer', tag: 'antdwc-drawer', selector: '.ant-drawer-section', closeSelector: '.ant-drawer-close'},
  ]) {
    await page.getByText(openText, {exact: true}).click()
    await page.waitForTimeout(500)
    const host = page.locator(tag).first()
    const overlayState = await host.evaluate(
      (el, {selector}) => {
        const dialog = el.shadowRoot?.querySelector(selector)
        return {
          tag: el.tagName.toLowerCase(),
          open: el.open,
          dialog: Boolean(dialog),
          popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
          background: dialog ? getComputedStyle(dialog).backgroundColor : null,
          width: dialog?.getBoundingClientRect().width ?? 0,
        }
      },
      {selector},
    )
    await host.locator(closeSelector).click()
    await page.waitForTimeout(500)
    overlays.push({...overlayState, closed: (await host.evaluate((el) => el.open)) === false})
  }
}

// Table is property-driven (`columns` / `dataSource`), so a row count proves
// the property bag reached the component and the rows render in the shadow.
const table = await page.locator('antdwc-table').first().evaluate((el) => ({
  rows: el.shadowRoot?.querySelectorAll('.ant-table-row').length ?? 0,
  headers: el.shadowRoot?.querySelectorAll('.ant-table-thead th').length ?? 0,
  background:
    el.shadowRoot?.querySelector('.ant-table')
      ? getComputedStyle(el.shadowRoot.querySelector('.ant-table')).backgroundColor
      : null,
}))

const display = {
  image: await page.locator('antdwc-image').first().evaluate((el) => {
    const img = el.shadowRoot?.querySelector('img');
    return {src: Boolean(img?.src.startsWith('data:image/svg+xml')), width: img?.getBoundingClientRect().width ?? 0};
  }),
  calendar: await page.locator('antdwc-calendar').first().evaluate((el) => ({
    cells: el.shadowRoot?.querySelectorAll('.ant-picker-cell').length ?? 0,
    header: Boolean(el.shadowRoot?.querySelector('.ant-picker-calendar-header')),
  })),
  watermark: await page.locator('antdwc-watermark').first().evaluate((el) => ({
    // antd paints a generated PNG as a background layer; there is no canvas node.
    layers: [...(el.shadowRoot?.querySelectorAll('div') ?? [])].filter(
      (div) => getComputedStyle(div).backgroundImage !== 'none',
    ).length,
  })),
}

const tree = await page.locator('antdwc-tree').first().evaluate((el) => ({
  nodes: el.shadowRoot?.querySelectorAll('.ant-tree-treenode').length ?? 0,
  expanded: el.shadowRoot?.querySelectorAll('.ant-tree-switcher_open').length ?? 0,
}))

const treeSelectHost = page.locator('antdwc-tree-select').first()
await treeSelectHost.scrollIntoViewIfNeeded()
const treeSelectBox = await treeSelectHost.boundingBox()
if (treeSelectBox) {
  await page.mouse.click(treeSelectBox.x + 20, treeSelectBox.y + treeSelectBox.height / 2)
}
await page.waitForTimeout(500)
const treeSelect = await treeSelectHost.evaluate((el) => ({
  popup: Boolean(el.shadowRoot?.querySelector('.ant-select-dropdown')),
  popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
  nodes: el.shadowRoot?.querySelectorAll('.ant-select-tree-treenode').length ?? 0,
}))
await page.keyboard.press('Escape')

const pickers = []
{
  for (const tag of ['antdwc-date-picker', 'antdwc-range-picker', 'antdwc-time-picker', 'antdwc-time-range-picker']) {
    const host = page.locator(tag).first()
    await host.evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({top: top - window.innerHeight / 2, behavior: 'instant'})
    })
    await page.waitForTimeout(150)
    const box = await host.boundingBox()
    if (box) await page.mouse.click(box.x + 40, box.y + box.height / 2)
    await page.waitForTimeout(400)
    pickers.push(
      await host.evaluate((el) => ({
        tag: el.tagName.toLowerCase(),
        popup: Boolean(el.shadowRoot?.querySelector('.ant-picker-dropdown')),
        popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
        panel: Boolean(el.shadowRoot?.querySelector('.ant-picker-panel')),
      })),
    )
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
  }
}

const inputPopups = []
{
  const cases = [
    {tag: 'antdwc-auto-complete', panel: '.ant-select-item-option'},
    {tag: 'antdwc-cascader', panel: '.ant-cascader-menu-item'},
    {tag: 'antdwc-color-picker', panel: '.ant-color-picker-inner'},
  ]
  for (const {tag, panel} of cases) {
    const host = page.locator(tag).first()
    await host.evaluate((el) => {
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({top: top - window.innerHeight / 2, behavior: 'instant'})
    })
    await page.waitForTimeout(150)
    const box = await host.boundingBox()
    if (box) await page.mouse.click(box.x + Math.min(20, box.width / 2), box.y + box.height / 2)
    await page.waitForTimeout(400)
    inputPopups.push(
      await host.evaluate(
        (el, {tag, panel}) => ({
          tag,
          popup: Boolean(
            el.shadowRoot?.querySelector('.ant-select-dropdown, .ant-cascader-dropdown, .ant-color-picker-inner'),
          ),
          popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
          panelItems: el.shadowRoot?.querySelectorAll(panel).length ?? 0,
        }),
        {tag, panel},
      ),
    )
    await page.keyboard.press('Escape')
    await page.waitForTimeout(200)
  }

  const mentionsHost = page.locator('antdwc-mentions').first()
  await mentionsHost.scrollIntoViewIfNeeded()
  const mentionsBox = await mentionsHost.boundingBox()
  if (mentionsBox) await page.mouse.click(mentionsBox.x + 20, mentionsBox.y + 20)
  await page.keyboard.type('@')
  await page.waitForTimeout(400)
  inputPopups.push(
    await mentionsHost.evaluate((el) => ({
      tag: 'antdwc-mentions',
      popup: Boolean(el.shadowRoot?.querySelector('.ant-mentions-dropdown')),
      popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
      panelItems: el.shadowRoot?.querySelectorAll('.ant-mentions-dropdown-menu-item').length ?? 0,
    })),
  )
  await page.keyboard.press('Escape')
}

const navigation = {
  floatButton: await page.locator('antdwc-float-button').first().evaluate((el) => {
    const button = el.shadowRoot?.querySelector('.ant-float-btn')
    return {button: Boolean(button), background: button ? getComputedStyle(button).backgroundColor : null};
  }),
  anchor: await page.locator('antdwc-anchor').first().evaluate((el) => ({
    links: el.shadowRoot?.querySelectorAll('.ant-anchor-link').length ?? 0,
    active: el.shadowRoot?.querySelectorAll('.ant-anchor-link-active').length ?? 0,
  })),
  transfer: await page.locator('antdwc-transfer').first().evaluate((el) => ({
    lists: el.shadowRoot?.querySelectorAll('.ant-transfer-section').length ?? 0,
    items: el.shadowRoot?.querySelectorAll('.ant-transfer-list-content-item').length ?? 0,
  })),
}

const effects = {
  masonry: await page.locator('antdwc-masonry').first().evaluate((el) => ({
    items: el.shadowRoot?.querySelectorAll('.ant-masonry-item').length ?? 0,
    height: el.shadowRoot?.querySelector('.ant-masonry')?.getBoundingClientRect().height ?? 0,
  })),
  borderBeam: await page.locator('antdwc-border-beam').first().evaluate((el) => ({
    root: el.shadowRoot?.querySelectorAll('.ant-border-beam').length ?? 0,
    // The beam is a sibling of the slot; content stays in the host's light DOM.
    text: el.textContent?.includes('BorderBeam content') ?? false,
  })),
}

const uploadHost = page.locator('antdwc-upload').first()
await uploadHost.scrollIntoViewIfNeeded()
await uploadHost.locator('input[type="file"]').setInputFiles({
  name: 'verify.txt',
  mimeType: 'text/plain',
  buffer: Buffer.from('antdv-next-wc'),
})
await page.waitForTimeout(300)
const upload = await uploadHost.evaluate((el) => ({
  trigger: el.shadowRoot?.querySelectorAll('.ant-upload').length ?? 0,
  input: el.shadowRoot?.querySelectorAll('input[type="file"]').length ?? 0,
  items: el.shadowRoot?.querySelectorAll('.ant-upload-list-item-container').length ?? 0,
  text: el.shadowRoot?.textContent?.includes('verify.txt') ?? false,
}))

const tourHost = page.locator('antdwc-tour').first()
await tourHost.scrollIntoViewIfNeeded()
await tourHost.evaluate((el) => {
  el.open = true
})
await page.waitForTimeout(500)
const tour = await tourHost.evaluate((el) => ({
  panel: el.shadowRoot?.querySelectorAll('.ant-tour').length ?? 0,
  popupContainer: Boolean(el.shadowRoot?.querySelector('div[data-antdwc-popup]')),
  text: el.shadowRoot?.textContent?.includes('Tour panel') ?? false,
}))
await tourHost.evaluate((el) => {
  el.open = false
})

const containers = {
  carousel: await page.locator('antdwc-carousel').first().evaluate((el) => ({
    root: el.shadowRoot?.querySelectorAll('.ant-carousel').length ?? 0,
    slides: el.shadowRoot?.querySelectorAll('.slick-slide:not(.slick-cloned)').length ?? 0,
    dots: el.shadowRoot?.querySelectorAll('.slick-dots li').length ?? 0,
  })),
  splitter: await page.locator('antdwc-splitter').first().evaluate((el) => ({
    root: el.shadowRoot?.querySelectorAll('.ant-splitter').length ?? 0,
    panels: el.shadowRoot?.querySelectorAll('.ant-splitter-panel').length ?? 0,
    bars: el.shadowRoot?.querySelectorAll('.ant-splitter-bar').length ?? 0,
    text:
      (el.shadowRoot?.textContent?.includes('Panel A') ?? false) &&
      (el.shadowRoot?.textContent?.includes('Panel B') ?? false),
  })),
}

const interaction = {
  affix: await page.locator('antdwc-affix').first().evaluate((el) => ({
    root: el.shadowRoot?.querySelectorAll('div').length ?? 0,
    text: el.textContent?.includes('Affix at bottom') ?? false,
  })),
  listy: await page.locator('antdwc-listy').first().evaluate((el) => ({
    root: el.shadowRoot?.querySelectorAll('.ant-listy').length ?? 0,
    rows: el.shadowRoot?.querySelectorAll('.ant-listy-item').length ?? 0,
    text: el.shadowRoot?.textContent?.includes('Listy row') ?? false,
  })),
}

const formHost = page.locator('antdwc-form').first()
await formHost.scrollIntoViewIfNeeded()
const formState = await formHost.evaluate((el) => ({
  controller: Boolean(el.controller),
  fields: el.controller?.fieldCount ?? -1,
  lightChildren: el.children.length,
  shadowForm: el.shadowRoot?.querySelectorAll('form').length ?? 0,
  shadowStyleTags: el.shadowRoot?.querySelectorAll('style').length ?? 0,
}))

const formItems = await page.locator('antdwc-form-item').evaluateAll((els) =>
  els.map((el) => ({
    controller: Boolean(el.controller),
    shadowFormItem: el.shadowRoot?.querySelectorAll('.ant-form-item').length ?? 0,
  })),
)

const clickButton = async (text) => {
  const button = page.locator('antdwc-button').filter({ hasText: text }).first()
  await button.evaluate((el) => {
    el.shadowRoot?.querySelector('button')?.click()
  })
  await page.waitForTimeout(300)
}

await clickButton('提交表单')
const formAfterInvalidSubmit = await page.locator('antdwc-form-item').evaluateAll((els) =>
  els.map((el) => ({
    errors: el.shadowRoot?.querySelectorAll('.ant-form-item-explain-error').length ?? 0,
    text: [...(el.shadowRoot?.querySelectorAll('.ant-form-item-explain-error') ?? [])]
      .map((node) => node.textContent?.trim())
      .join('|'),
  })),
)

await page
  .locator('antdwc-form-item')
  .nth(0)
  .locator('antdwc-input')
  .locator('input')
  .fill('alice')
await page
  .locator('antdwc-form-item')
  .nth(1)
  .locator('antdwc-input')
  .locator('input')
  .fill('alice@example.com')
await clickButton('提交表单')
const formAfterValidSubmit = {
  status: await page.locator('p.muted').filter({ hasText: '通过：' }).first().textContent(),
  errors: await page.locator('antdwc-form-item').evaluateAll((els) =>
    els.reduce(
      (sum, el) => sum + (el.shadowRoot?.querySelectorAll('.ant-form-item-explain-error').length ?? 0),
      0,
    ),
  ),
}

await clickButton('单独校验')
const standaloneBefore = await page.locator('p.muted').filter({ hasText: '独立字段失败：' }).first().textContent()
await page
  .locator('antdwc-form-item')
  .nth(2)
  .locator('antdwc-input')
  .locator('input')
  .fill('bob')
await clickButton('单独校验')
const standaloneAfter = await page.locator('p.muted').filter({ hasText: '独立字段通过。' }).first().textContent()

await clickButton('重置')
const formAfterReset = {
  itemValue: await page.locator('antdwc-form-item').nth(0).evaluate((el) => el.getValue?.()),
  controlValue: await page.locator('antdwc-form-item').nth(0).locator('antdwc-input').evaluate((el) => el.value),
  username: await page
    .locator('antdwc-form-item')
    .nth(0)
    .locator('antdwc-input')
    .locator('input')
    .inputValue(),
  status: await page.locator('p.muted').filter({ hasText: '已重置。' }).first().textContent(),
}

const formCheck = {
  host: formState,
  items: formItems,
  invalidSubmit: formAfterInvalidSubmit,
  validSubmit: formAfterValidSubmit,
  standaloneBefore,
  standaloneAfter,
  afterReset: formAfterReset,
}

console.log(
  JSON.stringify(
    {
      ...report,
      services,
      outerShadow,
      popups,
      overlays,
      table,
      display,
      tree,
      treeSelect,
      pickers,
      inputPopups,
      navigation,
      effects,
      interaction,
      upload,
      tour,
      containers,
      form: formCheck,
    },
    null,
    2,
  ),
)
if (problems.length) {
  console.log('--- console problems ---')
  console.log([...new Set(problems)].slice(0, 30).join('\n'))
} else {
  console.log('no console errors/warnings')
}
await browser.close()
if (
  report.bodyTextLength === 0 ||
  report.lightInlineStyles > 0 ||
  report.missingDefinition.length > 0 ||
  report.hostTags < 40 ||
  report.shadowHosts !== report.hostTags ||
  report.shadowHtmlLength === 0 ||
  report.shadowStyleTags === 0 ||
  report.primaryButtonBackground === '' ||
  report.primaryButtonBackground === 'rgba(0, 0, 0, 0)' ||
  services.messageNotices === 0 ||
  services.notifications === 0 ||
  outerShadow.upgraded !== true ||
  outerShadow.htmlLength === 0 ||
  outerShadow.adoptedSheets === 0 ||
  outerShadow.background === '' ||
  outerShadow.background === 'rgba(0, 0, 0, 0)' ||
  popups.length < 5 ||
  popups.some((popup) => !popup.popup || !popup.popupContainer) ||
  overlays.length < 2 ||
  overlays.some(
    (overlay) =>
      !overlay.dialog ||
      overlay.background === 'rgba(0, 0, 0, 0)' ||
      overlay.width === 0 ||
      !overlay.closed,
  ) ||
  table.rows !== 2 ||
  table.headers !== 3 ||
  table.background === null ||
  table.background === 'rgba(0, 0, 0, 0)' ||
  !display.image.src ||
  display.image.width === 0 ||
  display.calendar.cells < 28 ||
  !display.calendar.header ||
  display.watermark.layers === 0 ||
  tree.nodes < 5 ||
  tree.expanded === 0 ||
  !treeSelect.popup ||
  !treeSelect.popupContainer ||
  treeSelect.nodes < 3 ||
  pickers.length < 4 ||
  pickers.some((picker) => !picker.popup || !picker.popupContainer || !picker.panel) ||
  inputPopups.length < 4 ||
  inputPopups.some((popup) => !popup.popup || !popup.popupContainer || popup.panelItems === 0) ||
  !navigation.floatButton.button ||
  navigation.floatButton.background === null ||
  navigation.floatButton.background === 'rgba(0, 0, 0, 0)' ||
  navigation.anchor.links !== 2 ||
  navigation.transfer.lists !== 2 ||
  navigation.transfer.items < 3 ||
  effects.masonry.items < 3 ||
  effects.borderBeam.root === 0 ||
  !effects.borderBeam.text ||
  interaction.affix.root === 0 ||
  !interaction.affix.text ||
  interaction.listy.root === 0 ||
  interaction.listy.rows < 4 ||
  upload.trigger === 0 ||
  upload.input === 0 ||
  upload.items === 0 ||
  !upload.text ||
  tour.panel === 0 ||
  !tour.popupContainer ||
  !tour.text ||
  containers.carousel.root === 0 ||
  containers.carousel.slides !== 3 ||
  containers.carousel.dots !== 3 ||
  containers.splitter.root === 0 ||
  containers.splitter.panels !== 2 ||
  containers.splitter.bars !== 1 ||
  !containers.splitter.text ||
  !formCheck.host.controller ||
  formCheck.host.fields !== 2 ||
  formCheck.host.lightChildren !== 0 ||
  formCheck.host.shadowForm !== 1 ||
  formCheck.items.length !== 3 ||
  formCheck.items.filter((item) => item.controller).length !== 2 ||
  formCheck.items.some((item) => item.shadowFormItem !== 1) ||
  formCheck.invalidSubmit[0].errors === 0 ||
  formCheck.invalidSubmit[1].errors === 0 ||
  !formCheck.validSubmit.status?.includes('通过') ||
  formCheck.validSubmit.errors !== 0 ||
  !formCheck.standaloneBefore?.includes('失败') ||
  !formCheck.standaloneAfter?.includes('通过') ||
  formCheck.afterReset.username !== '' ||
  !formCheck.afterReset.status?.includes('已重置')
) {
  process.exitCode = 1
}
