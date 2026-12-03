/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * AUTHENTIC photos carry the site: two from Havefix's Google Business Profile (home hero, premises)
 * and work photos from Havefix's own Facebook page (service pages, home gallery). Number plates
 * and the boat's registration code are blurred in the source files. Three illustrative Pexels
 * stock photos remain where no authentic photo exists yet (stone chips, motorcycles, water
 * beading) – downloaded with `node scripts/fetch-stock.mjs`. Sources, rights and the recommended
 * replacements: docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md.
 */
const stock = (id) => `source-assets/stock/pexels-${id}.jpg`
const fb = (name) => `source-assets/original/facebook/havefix-fb-${name}.jpg`
const wide = [480, 800, 1200, 1600]
const tall = [480, 720, 922]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 78,
  images: {
    // AUTHENTIC – Google Business Profile (uploaded by the business).
    // Home hero (LCP): white car in front of the HAVEFIX sign at Wahlforssinkatu 1.
    'havefix-piha': { file: 'source-assets/original/havefix-piha-valkoinen-auto.jpg', widths: [480, 720, 960, 1280], crop: [0, 200, 1802, 3300], quality: 82 },
    // The premises with the sign; the customer's number plate is blurred in the source file.
    'havefix-toimitila': { file: 'source-assets/original/havefix-toimitila-kyltti.jpg', widths: [640, 960, 1440, 2000], quality: 82 },

    // AUTHENTIC – Havefix's Facebook page (posts 6/2024–12/2024). Crops keep the subject.
    // Kiillotus – red Opel Astra, bonnet after polishing (post 3.12.2024: "punaista väriä … hohtavampaan kuosiin").
    'tyo-opel-kiilto': { file: fb('opel-konepelti'), widths: tall, crop: [0, 380, 922, 1180] },
    // Pinnoitteet – black Volvo V40 in the hall (summer 2024 posts: washes, fixes, coatings).
    'tyo-volvo-v40': { file: fb('volvo-v40'), widths: [480, 800, 1200, 1600, 2048] },
    // Puhdistus – Volvo XC90 front interior (post 23.7.2024; plus the "upea Volvo" post).
    'tyo-xc90-sisatila': { file: fb('volvo-xc90-sisatila'), widths: tall, crop: [0, 330, 922, 1230] },
    // Puhdistus detail – cleaned fabric rear seat (post 9.11.2024).
    'tyo-takaistuin': { file: fb('takaistuin'), widths: [480, 640], crop: [0, 180, 640, 1000] },
    // Teippaukset – orange van in the hall with film offcuts and a heat gun (June 2024).
    'tyo-teippaus-pakettiauto': { file: fb('pakettiauto-teippaus'), widths: [480, 800, 1200, 1600, 1920] },
    // Teippaukset detail – drinks cabinet wrapped in Havefix colours (post: "juomakaappi firman väreihin").
    'tyo-juomakaappi': { file: fb('juomakaappi'), widths: [480, 720, 899], crop: [0, 150, 899, 1250] },
    // Veneet – boat on its trailer in the hall (post 16.10.2024: boat washes and waxing).
    'tyo-vene': { file: fb('vene'), widths: [480, 800, 1200, 1600] },
    // Home gallery.
    'tyo-nissan': { file: fb('nissan'), widths: [480, 800, 1200, 1600] },
    'tyo-camaro': { file: fb('camaro'), widths: tall, crop: [0, 560, 922, 900] },
    'tyo-pakettiauto-sivu': { file: fb('pakettiauto-sivu'), widths: [480, 800, 1200, 1600] },
    'tyo-mercedes-konsoli': { file: fb('mercedes-konsoli'), widths: [480, 800, 1152], crop: [0, 300, 1152, 1440] },
    'tyo-xc90-istuimet': { file: fb('volvo-xc90-istuimet'), widths: tall, crop: [0, 400, 922, 1150] },
    // Company page – Havefix gift card (posts 15.12.2024 and 3.12.2024).
    lahjakortti: { file: fb('lahjakortti'), widths: [480, 720, 922], crop: [0, 360, 922, 780] },

    // ILLUSTRATIVE STOCK (Pexels) – only where no authentic photo exists yet.
    // Kiveniskut – rotary polisher on dark paint, hands only.
    'kiillotus-kone': { file: stock(6870296), widths: [640, 960, 1280, 1600, 2000] },
    // Kiillotus detail – water beading on fresh paint.
    vesihelmet: { file: stock(6873177), widths: wide },
    // Pinnoitteet and Moottoripyörät detail – wiping a motorcycle tank.
    moottoripyora: { file: stock(4513031), widths: wide },
  },
}
