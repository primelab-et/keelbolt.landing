// Serves out/ with the headers from out/_headers, so local tests meet the same rules as the live site.
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize, sep } from 'node:path'

const root = join(import.meta.dirname, '..', 'out')
const port = Number(process.env.PORT ?? 4173)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
}

const rules = []
for (const line of readFileSync(join(root, '_headers'), 'utf8').split('\n')) {
  if (line.startsWith('/')) rules.push({ prefix: line.replace(/\*$/, ''), headers: [] })
  else if (line.trim()) rules.at(-1).headers.push(line.trim().split(/:\s(.*)/).slice(0, 2))
}

function find(path) {
  const file = normalize(join(root, path))
  if (file !== root && !file.startsWith(root + sep)) return
  return [file, `${file}.html`, join(file, 'index.html')].find((f) => existsSync(f) && statSync(f).isFile())
}

createServer((request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://localhost').pathname)
  const file = find(path)
  for (const rule of rules) {
    if (!path.startsWith(rule.prefix)) continue
    // Safari's engine would switch local files to https, which this server does not speak.
    for (const [name, value] of rule.headers) response.setHeader(name, value.replace('; upgrade-insecure-requests', ''))
  }
  const body = file ?? join(root, '404.html')
  response.statusCode = file ? 200 : 404
  response.setHeader('Content-Type', types[extname(body)] ?? 'application/octet-stream')
  createReadStream(body).pipe(response)
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}`))
