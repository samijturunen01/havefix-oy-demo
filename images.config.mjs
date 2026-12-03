/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Two authentic Havefix photos (Google Business Profile, uploaded by the business) carry the home
 * page and the company page; the service pages use illustrative Pexels stock (Pexels licence),
 * downloaded with `node scripts/fetch-stock.mjs`. Sources, rights and the recommended authentic
 * replacements: docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md.
 */
const stock = (id) => `source-assets/stock/pexels-${id}.jpg`
const wide = [480, 800, 1200, 1600]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 78,
  images: {
    // AUTHENTIC – Havefix's own photos from its Google Business Profile (uploaded by the business).
    // Home hero (LCP): white car in front of the HAVEFIX sign at Wahlforssinkatu 1.
    'havefix-piha': { file: 'source-assets/original/havefix-piha-valkoinen-auto.jpg', widths: [480, 720, 960, 1280], crop: [0, 200, 1802, 3300], quality: 82 },
    // The premises with the sign; the customer's number plate is blurred in the source file.
    'havefix-toimitila': { file: 'source-assets/original/havefix-toimitila-kyltti.jpg', widths: [640, 960, 1440, 2000], quality: 82 },

    // ILLUSTRATIVE STOCK (Pexels). Kiveniskut – rotary polisher on dark paint, hands only.
    'kiillotus-kone': { file: stock(6870296), widths: [640, 960, 1280, 1600, 2000] },
    // Kiillotus – polishing a black bonnet.
    'kiillotus-konepaa': { file: stock(5233259), widths: wide },
    // Sisäpuhdistus – extractor nozzle on a fabric seat.
    'istuin-puhdistus': { file: stock(5233285), widths: wide },
    // Sisäpuhdistus – microfibre on the dashboard.
    kojelauta: { file: stock(4218867), widths: wide },
    // Kiillotus and Pinnoitteet – water beading on fresh paint.
    vesihelmet: { file: stock(6873177), widths: wide },
    // Mainosteippaus – gloved hands laying film on a bonnet.
    teippaus: { file: stock(10126663), widths: wide },
    // Mainosteippaus – film work in a workshop.
    'teippaus-halli': { file: stock(10126665), widths: wide },
    // Moottoripyörät – wiping a motorcycle tank.
    moottoripyora: { file: stock(4513031), widths: wide },
    // Veneet – small outboard boat on open water.
    vene: { file: stock(14367424), widths: wide },
  },
}
