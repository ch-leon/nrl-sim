// Create an isolated, editable working copy two levels below a game checkout.
// Never change an existing artist directory or any game source.
import { createHash } from 'node:crypto'
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const here = dirname(fileURLToPath(import.meta.url))
const mode = process.argv[2] || 'current'
if (!['current', 'original'].includes(mode)) throw Error('Choose current or original')
const root = resolve(process.argv[3] || join(here, '../../..'))
const folder = 'e2e-output/chibi-' + mode
const out = join(root, folder)
const source = join(here, 'source')
if (!existsSync(join(root, 'src/art/prototype/player.ts'))) throw Error('Expected an NRL Sim root')
if (existsSync(out)) throw Error('Working copy already exists. Keep your edits safe in ' + out)
const files = readFileSync(join(here, 'SHA256SUMS'), 'utf8').trimEnd().split('\n')
const names = files.map(row => {
  const [hash, name] = row.split('  ')
  if (!name || !/^[a-zA-Z0-9-]+\.[a-z0-9]+$/.test(name)) throw Error('Bad source name')
  const found = createHash('sha256').update(readFileSync(join(source, name))).digest('hex')
  if (hash !== found) throw Error('Unexpected source content in ' + name)
  return name
})
if (new Set(names).size !== readdirSync(source).length) throw Error('Source list differs from the original')
mkdirSync(join(root, 'e2e-output'), { recursive: true })
mkdirSync(out)
for (const name of names) copyFileSync(join(source, name), join(out, name))
if (mode === 'current') {
  execFileSync('git', ['apply', '--no-index', '--unidiff-zero', '--directory=' + folder, join(here, 'current.patch')], { cwd: root, stdio: 'inherit' })
}
console.log('Prepared ' + mode + ' in ' + out)
