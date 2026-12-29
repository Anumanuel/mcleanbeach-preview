// Run from the project folder:  node _build/build.mjs
// Writes the 7 complete HTML pages. No dependencies.
import fs from 'node:fs';
import * as P from './pages.mjs';
const out = { 'index.html': P.home, 'accommodation.html': P.accommodation, 'facilities.html': P.facilities, 'rates-terms.html': P.rates, 'attractions.html': P.attractions, 'cabins-4-sale.html': P.cabins, 'contact.html': P.contact };
const root = new URL('../', import.meta.url);
for (const [f, h] of Object.entries(out)) fs.writeFileSync(new URL(f, root), h);
const base = 'https://mcleanbeach.com.au/';
fs.writeFileSync(new URL('sitemap.xml', root), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(out).map(f => `  <url><loc>${base}${f === 'index.html' ? '' : f}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(new URL('robots.txt', root), `User-agent: *\nDisallow: /_build/\nDisallow: /_reference/\nSitemap: ${base}sitemap.xml\n`);
console.log('Built', Object.keys(out).length, 'pages');
