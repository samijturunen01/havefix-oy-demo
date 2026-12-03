# Speed test (lab measurement)

Measured 2026-12-03 with Google Lighthouse 13.7.0 on https://samijturunen01.github.io/havefix-oy-demo/ – mobile preset (simulated slow 4G, 4× CPU
slowdown), median of 3 runs per page after one discarded warm-up run. Lab data, not real visitors:
field data (Core Web Vitals of real users) exists only after the production launch.

Targets (Prompt.md §15): performance ≥ 90, LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1.
**Result: all pages meet the targets – the numbers may be quoted in the customer report.**

| Page | Performance | LCP | FCP | TBT | CLS | Weight | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 99 (98–100) | 0.91 s | 0.91 s | 137 ms | 0.000 | 493 KB | 100 | 100 | 63 (noindex) |
| `/palvelut` | 100 (99–100) | 0.90 s | 0.90 s | 44 ms | 0.000 | 492 KB | 100 | 100 | 63 (noindex) |
| `/palvelut/kiillotus-ja-vahaus` | 100 (98–100) | 1.75 s | 0.92 s | 63 ms | 0.000 | 324 KB | 100 | 100 | 63 (noindex) |
| `/yritys` | 99 (99–100) | 0.91 s | 0.91 s | 99 ms | 0.000 | 373 KB | 100 | 100 | 63 (noindex) |
| `/usein-kysyttya` | 99 (99–100) | 1.53 s | 1.53 s | 76 ms | 0.000 | 251 KB | 100 | 100 | 63 (noindex) |
| `/yhteystiedot` | 100 (99–100) | 0.91 s | 0.91 s | 56 ms | 0.000 | 250 KB | 100 | 100 | 63 (noindex) |

Summary for the customer report: performance 99–100/100, main content visible in 0,9–1,7 s,
largest layout shift 0.00.

A low SEO score on a demo comes from its deliberate noindex and is not a site problem.
