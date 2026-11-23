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
    .filter((t) => t.startsWith('antwc-'))
  const hosts = [...new Set(tags)]
  return {
    title: document.title,
    hostCount: tags.length,
    hostTags: hosts.length,
    missingDefinition: hosts.filter(
      (t) => !customElements.get(t) || !(customElements.get(t) instanceof Function),
    ),
    firstTag: hosts[0],
    firstHtmlLength: hosts[0] ? document.querySelector(hosts[0]).innerHTML.length : 0,
    bodyTextLength: document.body.innerText.trim().length,
    demoRootChildren: document.querySelector('#root')?.children.length ?? -1,
  }
})

await page.screenshot({ path: shot, fullPage: true })
console.log(JSON.stringify(report, null, 2))
if (problems.length) {
  console.log('--- console problems ---')
  console.log([...new Set(problems)].slice(0, 30).join('\n'))
} else {
  console.log('no console errors/warnings')
}
await browser.close()
if (report.bodyTextLength === 0 || report.missingDefinition.length > 0 || report.hostTags < 40) {
  process.exitCode = 1
}
