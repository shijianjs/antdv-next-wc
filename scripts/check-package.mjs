import {execSync} from 'node:child_process'
import {existsSync, readFileSync, readdirSync} from 'node:fs'
import {join, relative, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const packageDir = resolve(root, 'packages/antdv-next-wc')
const required = [
  'LICENSE',
  'README.md',
  'package.json',
  'dist/antdwc.css',
  'dist/index.js',
  'dist/index.d.ts',
  'dist/core/createElement.js',
  'dist/core/styles.js',
  'dist/elements/table.d.ts',
  'dist/elements/table.js',
]

function fail(message) {
  console.error(`release check failed: ${message}`)
  process.exit(1)
}

execSync('pnpm --filter antdv-next-wc build', {cwd: root, stdio: 'inherit'})

const report = JSON.parse(
  execSync('npm pack --dry-run --json', {
    cwd: packageDir,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'inherit'],
  }),
)[0]
const manifest = JSON.parse(readFileSync(join(packageDir, 'package.json'), 'utf8'))
const files = new Set(report.files.map(file => file.path))

for (const path of required) {
  if (!files.has(path)) fail(`tarball is missing ${path}`)
}
if ([...files].some(path => path.includes('node_modules'))) {
  fail('tarball contains nested node_modules')
}
if (report.bundled?.length) fail(`unexpected bundled dependencies: ${report.bundled.join(', ')}`)

const dist = join(packageDir, 'dist')
const jsFiles = []
function walk(dir) {
  for (const entry of readdirSync(dir, {withFileTypes: true})) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) walk(path)
    else if (entry.name.endsWith('.js')) jsFiles.push(path)
  }
}
walk(dist)

for (const path of jsFiles) {
  const source = readFileSync(path, 'utf8')
  for (const match of source.matchAll(/from\s+["']([^"']+)["']/g)) {
    const target = match[1]
    if (
      target.includes('node_modules') ||
      target.endsWith('.css') ||
      /\?(raw|inline)$/.test(target)
    ) {
      fail(`${relative(packageDir, path)} still imports ${target}`)
    }
  }
}

for (const [name, target] of Object.entries(manifest.exports)) {
  if (name === './package.json' || typeof target !== 'string' || target.includes('*')) continue
  if (!existsSync(join(packageDir, target))) fail(`exports["${name}"] points at missing ${target}`)
}

const tag = process.env.RELEASE_TAG
if (tag && tag !== `v${manifest.version}`) {
  fail(`tag ${tag} does not match package version ${manifest.version}`)
}

console.log(
  `release check ok: ${report.name}@${report.version}, ` +
    `${report.entryCount} files, ${(report.size / 1024).toFixed(0)} KB packed`,
)
