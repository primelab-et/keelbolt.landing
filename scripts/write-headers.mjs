// Writes out/_headers, which Cloudflare applies to every file it serves.
// A static site has no server to make a fresh script code per visit, so each inline script is allowed by its hash.
import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const MAX_LINE = 2000 // Cloudflare's limit for one line of _headers.

const hashes = new Set()
for (const file of readdirSync('out', { recursive: true }).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join('out', file), 'utf8')
  for (const [, attributes, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/\ssrc=/.test(attributes) || !body) continue
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`)
  }
}

const policy = [
  "default-src 'none'",
  `script-src 'self' ${[...hashes].sort().join(' ')}`,
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'self'",
  "manifest-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ')

const lines = [
  '/*',
  `  Content-Security-Policy: ${policy}`,
  '  Strict-Transport-Security: max-age=31536000',
  '  X-Content-Type-Options: nosniff',
  '  X-Frame-Options: DENY',
  '  Referrer-Policy: no-referrer',
  '  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()',
  '  Cross-Origin-Opener-Policy: same-origin',
  '',
  '/_next/static/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '',
]

const long = lines.find((line) => line.length > MAX_LINE)
if (long) {
  console.error(`A header is ${long.length} characters, over Cloudflare's limit of ${MAX_LINE}: ${long.slice(0, 60)}`)
  process.exit(1)
}

writeFileSync('out/_headers', lines.join('\n'))
console.log(`Wrote out/_headers with ${hashes.size} inline script hashes.`)
