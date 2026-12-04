import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { copyFile, readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const plugin = new URL('../plugins/obsidian-koalablog/', import.meta.url)
execFileSync(process.execPath, [fileURLToPath(new URL('build.cjs', plugin))], { stdio: 'inherit' })
const dist = new URL('dist/koalablog/', plugin)
const root = new URL('../', import.meta.url)
assert.deepEqual(await readFile(new URL('manifest.json', root)), await readFile(new URL('manifest.json', dist)), 'Root and bundled manifests differ')
for (const name of ['main.js', 'styles.css'])
  await copyFile(new URL(name, dist), new URL(name, root))
