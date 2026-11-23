// Build the Pages artifact: the library first, then the WC-native docs site.
// The old standalone demo still builds through `pnpm demo:build`; it is no
// longer part of the docs artifact now that `site` owns both docs and demos.
import {spawnSync} from 'node:child_process'

function run(...args) {
  console.log(`$ pnpm ${args.join(' ')}`)
  // Windows resolves `pnpm` through a .cmd shim, which needs a shell.
  const result = spawnSync('pnpm', args, {stdio: 'inherit', shell: process.platform === 'win32'})
  if (result.status !== 0) process.exit(result.status ?? 1)
}

run('build')
run('--filter', '@antdv-next-wc/site', 'build')
