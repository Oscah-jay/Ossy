// Makes small responsive WebP copies of every image referenced in lib/data.ts.
// Runs before each build. If an image cannot be fetched, the site uses the original URL.
import { createHash } from 'node:crypto'
import { existsSync } from 'node:fs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
function loadSharp() {
  try { return require('sharp') } catch {}
  try { return createRequire(require.resolve('next/package.json'))('sharp') } catch {}
  return null
}

const sharp = loadSharp()
const WIDTHS = [480, 960, 1600]
const MANIFEST = 'lib/media-manifest.json'

if (!sharp) {
  console.warn('[media] sharp not available, skipping optimisation')
  process.exit(0)
}

const data = await readFile('lib/data.ts', 'utf8')
const sources = [...new Set(
  [...data.matchAll(/'((?:https:\/\/p-images\.vercel\.app|\/Assets)\/[^'\n]+\.(?:png|jpe?g))'/gi)].map((m) => m[1]),
)]
const previous = JSON.parse(await readFile(MANIFEST, 'utf8').catch(() => '{}'))
const manifest = {}
await mkdir('public/media/img', { recursive: true })

async function optimise(src) {
  const cached = previous[src]
  if (cached && cached.widths.every((w) => existsSync(`public${cached.base}-${w}.webp`))) {
    manifest[src] = cached
    return
  }
  try {
    let input
    if (src.startsWith('/')) input = await readFile(`public${src}`)
    else {
      const res = await fetch(src, { signal: AbortSignal.timeout(30000) })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      input = Buffer.from(await res.arrayBuffer())
    }
    const { width, height } = await sharp(input).metadata()
    const base = `/media/img/${createHash('sha1').update(src).digest('hex').slice(0, 12)}`
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))]
    for (const w of widths) {
      await sharp(input).resize({ width: w }).webp({ quality: 78 }).toFile(`public${base}-${w}.webp`)
    }
    manifest[src] = { base, widths, width, height }
  } catch (error) {
    console.warn(`[media] using original for ${src}: ${error.message}`)
  }
}

for (let i = 0; i < sources.length; i += 6) await Promise.all(sources.slice(i, i + 6).map(optimise))

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)))
await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n')
console.log(`[media] ${Object.keys(sorted).length}/${sources.length} images optimised`)
