/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Havefix has no public photo library of its own yet, so every photo below is illustrative
 * Pexels stock (Pexels licence), downloaded with `node scripts/fetch-stock.mjs`. Sources, rights and
 * the recommended authentic replacements: docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md.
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

    // ILLUSTRATIVE STOCK (Pexels). Rotary polisher on dark paint, hands only.
    'kiillotus-kone': { file: stock(6870296), widths: [640, 960, 1280, 1600, 2000] },
    // Kiillotus – polishing a black bonnet.
    'kiillotus-konepaa': { file: stock(5233259), widths: wide },
    // Ulkopesu – pressure rinse; cropped to the car so the person is not shown.
    painepesu: { file: stock(6873079), widths: wide, crop: [1000, 260, 1400, 1340] },
    // Ulkopesu – snow foam in a wash bay (wide shot, no identifiable face).
    vaahtopesu: { file: stock(6872591), widths: wide },
    // Ulkopesu – wheel brush in foam.
    'vanne-harja': { file: stock(6873020), widths: wide },
    // Sisäpuhdistus – extractor nozzle on a fabric seat.
    'istuin-puhdistus': { file: stock(5233285), widths: wide },
    // Sisäpuhdistus – microfibre on the dashboard.
    kojelauta: { file: stock(4218867), widths: wide },
    // Kiillotus / closing band – water beading on fresh paint.
    vesihelmet: { file: stock(6873177), widths: wide },
    // Mainosteippaus – gloved hands laying film on a bonnet.
    teippaus: { file: stock(10126663), widths: wide },
    // Mainosteippaus – film work in a workshop.
    'teippaus-halli': { file: stock(10126665), widths: wide },
    // Moottoripyörät – wiping a motorcycle tank.
    moottoripyora: { file: stock(4513031), widths: wide },
    // Veneet – small outboard boat on open water.
    vene: { file: stock(14367424), widths: wide },
    // "Milloin fiksaus kannattaa" – SUV in spring slush; cropped to leave out a readable plate.
    loskatie: { file: stock(29226649), widths: [480, 800, 1200], crop: [0, 0, 1460, 1600] },
  },
}
