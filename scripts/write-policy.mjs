// Writes a content policy into every built page: a list of what the page may load and run.
// A static site has no server to make a fresh script code per visit, so each inline script is allowed by its hash.
// The hashes change with every build, which is why they can't sit in vercel.json with the other headers.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const START = '<head><meta charSet="utf-8"/>'

const pages = readdirSync('out', { recursive: true }).filter((file) => file.endsWith('.html'))
for (const page of pages) {
  const file = join('out', page)
  const html = readFileSync(file, 'utf8')
  // A policy only covers what comes after it, so it has to be at the very top.
  if (!html.includes(START)) throw new Error(`${page} does not start the way this script expects.`)

  const hashes = new Set()
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes) || !body) continue
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
  }

  const policy = [
    "default-src 'none'",
    `script-src 'self' ${[...hashes].join(' ')}`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "manifest-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
  ].join('; ')
  writeFileSync(file, html.replace(START, () => `${START}<meta http-equiv="Content-Security-Policy" content="${policy}"/>`))
}
console.log(`Wrote a content policy into ${pages.length} pages.`)
