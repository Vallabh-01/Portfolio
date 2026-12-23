// Turn the single-entry production build into a portable file for offline review.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'

const output = 'dist'
const read = url => readFileSync(join(output, url), 'utf8')
const mime = { '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' }
function inline(url) {
  const type = mime[extname(url)]
  const data = readFileSync(join(output, url)).toString('base64')
  return 'data:' + type + ';base64,' + data
}

let html = read('index.html')
  .replace(/<link[^>]*rel="preload"[^>]*>/g, '')
  .replace(/<link[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g,
    (_, path) => '<style>' + read(path) + '</style>')
  .replace(/<script[^>]*src="([^"]+)"[^>]*><\/script>/g,
    (_, path) => '<script type="module">' + read(path).replace(/<\/script/gi, '<\\/script') + '</script>')

const files = readdirSync(join(output, 'assets')).map(name => '/assets/' + name)
for (const path of ['/vp.svg', ...files]) {
  if (mime[extname(path)] && html.includes(path)) html = html.replaceAll(path, inline(path))
}
if (html.includes('/assets/') || html.includes('/vp.svg') || !html.includes('data:font/woff2')) {
  throw new Error('A build asset could not be inlined. Check the Vite output.')
}
const notices = read('third-party-notices.txt').replaceAll('--', '- -')
writeFileSync('Preview.html', html + '\n<!--\n' + notices + '\n-->\n')
console.log('Created Preview.html. Open it in a browser to review the portfolio.')
