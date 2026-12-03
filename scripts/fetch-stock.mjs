/**
 * Downloads the illustrative Pexels photos (Pexels licence, https://www.pexels.com/license/) into
 * source-assets/stock/. The originals are not committed – only the resized derivatives in
 * public/images (npm run images) are published. Sources: docs/ASSET_PROVENANCE.md.
 *
 *   node scripts/fetch-stock.mjs && npm run images
 */
import fs from 'node:fs/promises'

const ids = [6870296, 5233259, 6873079, 6872591, 6873020, 5233285, 4218867, 6873177, 10126663, 10126665, 4513031, 14367424, 29226649]
await fs.mkdir('source-assets/stock', { recursive: true })
for (const id of ids) {
  const file = `source-assets/stock/pexels-${id}.jpg`
  try {
    await fs.access(file)
    continue
  } catch {
    /* not downloaded yet */
  }
  const res = await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`)
  if (!res.ok) throw new Error(`${id}: HTTP ${res.status}`)
  await fs.writeFile(file, Buffer.from(await res.arrayBuffer()))
  console.log('fetched', id)
}
