// Build the Pages artifact. Today that is the demo only; when the Docusaurus
// site lands it must be built first, because the demo writes into its
// `docs/build/demo` and empties that directory (`emptyOutDir`).
import {spawnSync} from 'node:child_process'

function run(...args) {
  console.log(`$ pnpm ${args.join(' ')}`)
  // Windows resolves `pnpm` through a .cmd shim, which needs a shell.
  const result = spawnSync('pnpm', args, {stdio: 'inherit', shell: process.platform === 'win32'})
  if (result.status !== 0) process.exit(result.status ?? 1)
}

run('build')
run('demo:build')
