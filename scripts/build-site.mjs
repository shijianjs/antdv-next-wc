// Build the Pages artifact. Today that is the demo only; when the Docusaurus
// site lands it must be built first, because the demo writes into its
// `docs/build/demo` and empties that directory (`emptyOutDir`).
import {execFileSync} from 'node:child_process'

function run(...args) {
  console.log(`$ pnpm ${args.join(' ')}`)
  execFileSync('pnpm', args, {stdio: 'inherit'})
}

run('build')
run('demo:build')
