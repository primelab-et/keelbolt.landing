// Fails when a component uses a raw color instead of a token. Only tokens.css may hold hex values.
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const color = /#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch|lab)a?\(/i
const files = readdirSync('src', { recursive: true })
  .map((file) => join('src', file))
  .filter((file) => /\.(css|tsx?)$/.test(file) && !file.endsWith(join('brand', 'tokens.css')))

const found = files.flatMap((file) =>
  readFileSync(file, 'utf8')
    .split('\n')
    .flatMap((line, i) => (color.test(line) ? [`${file}:${i + 1}  ${line.trim()}`] : [])),
)

if (found.length) {
  console.error(`Use a name from src/brand/tokens.css instead of a raw color:\n${found.join('\n')}`)
  process.exit(1)
}
