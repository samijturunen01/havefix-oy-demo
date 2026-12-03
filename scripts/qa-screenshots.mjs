/**
 * Visual QA helper (not part of the build): full-page screenshots of every page at the Master
 * Prompt widths, plus frames of the homepage intro. Serve dist first:
 *   node scripts/serve-dist.mjs --port 4400
 *   node scripts/qa-screenshots.mjs <outDir> [widths] [paths]
 */
/* global window, document */
import { chromium } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import { join } from 'node:path'

const out = process.argv[2] ?? 'qa-shots'
const widths = (process.argv[3] ?? '360,390,768,1024,1440').split(',').map(Number)
const paths = (
  process.argv[4] ??
  '/,/palvelut,/palvelut/kiillotus-ja-vahaus,/palvelut/pesu-ja-sisapuhdistus,/palvelut/mainosteippaus,/yritys,/usein-kysyttya,/yhteystiedot,/ei-loydy'
).split(',')
const base = process.env.QA_BASE ?? 'http://127.0.0.1:4400/havefix-oy-demo'
mkdirSync(out, { recursive: true })

const browser = await chromium.launch()
for (const width of widths) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: 'reduce', deviceScaleFactor: 1 })
  const page = await context.newPage()
  for (const path of paths) {
    await page.goto(base + path, { waitUntil: 'networkidle' })
    await page.waitForFunction(() => window.__appReady === true)
    await page.evaluate(() => document.fonts.ready)
    // Scroll through the page so lazy images load and scroll reveals run, then back to the top.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += 600) {
        window.scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 60))
      }
      window.scrollTo(0, 0)
      const pending = [...document.images].filter((i) => !i.complete && i.getBoundingClientRect().width > 0)
      await Promise.race([Promise.all(pending.map((i) => new Promise((r) => (i.onload = i.onerror = r)))), new Promise((r) => setTimeout(r, 5000))])
    })
    const name = `${width}-${path === '/' ? 'home' : path.slice(1).replace(/\//g, '_')}.png`
    await page.screenshot({ path: join(out, name), fullPage: true })
  }
  await context.close()
}

if (process.env.QA_INTRO) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await context.newPage()
  await page.goto(base + '/')
  for (const t of [250, 700, 1200, 1700, 2600]) {
    await page.waitForTimeout(t === 250 ? 250 : t - [250, 700, 1200, 1700, 2600][[250, 700, 1200, 1700, 2600].indexOf(t) - 1])
    await page.screenshot({ path: join(out, `intro-${t}.png`) })
  }
  await context.close()
}
await browser.close()
