import fs from 'node:fs';
import { PARK, URLS, ALT, CAP, HOURS, REVIEWS, FAQ } from './data.mjs';
const IMG = JSON.parse(fs.readFileSync(new URL('./images.json', import.meta.url)));
const YEAR = new Date().getFullYear();
export const attr = s => String(s).replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;');
export const icon = (n, c = '') => `<svg class="ico ${c}" aria-hidden="true" focusable="false"><use href="assets/img/icons.svg#${n}"></use></svg>`;
const strip = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

/** Responsive photo. Only the hero passes eager:true. */
export function pic(slug, { sizes = '100vw', cls = '', eager = false, alt, max = 9999, pos } = {}) {
  const m = IMG[slug]; if (!m) throw new Error('No image ' + slug);
  const ws = m.ws.filter(w => w <= max); const list = ws.length ? ws : [m.ws[0]];
  const j = m.jpg.filter(w => w <= max).pop() || m.jpg[0];
  const h = Math.round(j * m.h / m.w);
  return `<picture${cls ? ` class="${cls}"` : ''}><source type="image/webp" srcset="${list.map(w => `assets/img/${slug}-${w}.webp ${w}w`).join(', ')}" sizes="${sizes}"><img src="assets/img/${slug}-${j}.jpg" width="${j}" height="${h}" alt="${attr(alt ?? ALT[slug])}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${pos ? ` style="object-position:${pos}"` : ''}></picture>`;
}
export const big = slug => { const m = IMG[slug]; return `assets/img/${slug}-${m.ws[m.ws.length - 1]}.webp`; };
export const book = (label = 'Book Now', cls = '') => `<a class="b b-book ${cls}" href="${URLS.book}" target="_blank" rel="noopener">${label}</a>`;

/** Opens the park map pop-up. Without JavaScript the link goes to the PDF. view: 'map' or '3d' */
export const mapLink = (label, cls = 'b b-line', { view = 'map', href = URLS.map2019, ico = 'map' } = {}) => `<a class="${cls}" href="${href}" target="_blank" rel="noopener" data-map="${view}">${ico ? icon(ico) : ''}${label}</a>`;

/** Photo that opens in the lightbox. Photos sharing a group are browsed together. */
export const shot = (slug, group, o = {}) => `<a class="shot ${o.cls || ''}" href="${big(slug)}" data-lightbox="${group}" data-caption="${attr(CAP[slug] || o.caption || ALT[slug])}">${pic(slug, o)}<span class="shot__zoom">${icon('expand')}</span></a>`;

export const gallery = (id, name, photos, sizes, first = 0) => `<div class="gal" data-gallery data-start="${first}" role="group" aria-label="${attr(name)} photos">
      <ul class="gal__track">
${photos.map(p => `        <li>${shot(p, id, { sizes, caption: ALT[p] })}</li>`).join('\n')}
      </ul>
      <div class="gal__ui" hidden>
        <button class="gal__btn" type="button" data-prev aria-label="Previous photo of ${attr(name)}">${icon('chevron-left')}</button>
        <span class="gal__count" aria-live="polite"><b>1</b> of ${photos.length}</span>
        <button class="gal__btn" type="button" data-next aria-label="Next photo of ${attr(name)}">${icon('chevron-right')}</button>
      </div>
      <div class="gal__thumbs" aria-hidden="true"></div>
    </div>`;

const NAV = [
  ['index.html', 'Home'],
  ['accommodation.html', 'Stay', [['#glamping', 'Riverview Glamping Tents'], ['#villas', 'Riverview Villas'], ['#cabins', 'Cabins'], ['#sites', 'Powered &amp; Unpowered Sites'], ['#group-bookings', 'Group Bookings']]],
  ['facilities.html', 'Facilities'],
  ['attractions.html', 'Things to Do', [['#river', 'On the River'], ['#fishing', 'Fishing'], ['#nature', 'Nature'], ['#tour-around', 'Tour Around'], ['#festivals', 'Festivals']]],
  ['rates-terms.html', 'Rates &amp; Terms', [['#rates', 'Rates'], ['#terms', 'Booking Terms'], ['#pets', 'Pets'], ['#fires', 'Fires']]],
  ['cabins-4-sale.html', 'Cabins 4 Sale'],
  ['contact.html', 'Contact'],
];
const social = cls => `<ul class="social ${cls}">
          <li><a href="${URLS.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a></li>
          <li><a href="${URLS.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a></li>
          <li><a href="${URLS.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${icon('youtube')}</a></li>
          <li><a href="${URLS.google}" target="_blank" rel="noopener" aria-label="Google Maps">${icon('google')}</a></li>
        </ul>`;

// The header is byte-identical on every page. main.js marks the current page.
export const header = `<a class="skip" href="#main">Skip to content</a>
<aside class="strip" aria-label="Contact details">
  <div class="wrap strip__in">
    <a href="${PARK.tel}">${icon('phone')}${PARK.phone}</a>
    <a class="strip__mail" href="mailto:${PARK.email}">${icon('mail')}${PARK.email}</a>
    <a class="strip__addr" href="${URLS.google}" target="_blank" rel="noopener">${icon('map-pin')}1 Butler Street, Deniliquin NSW 2710</a>
    <span class="strip__open">Reception open 7 days</span>
  </div>
</aside>
<header class="bar" id="top"><div class="wrap bar__in">
  <a class="brand" href="index.html"><img src="assets/img/logo.png" width="480" height="150" alt="McLean Beach Holiday Park, Deniliquin – home"></a>
  <nav class="nav" aria-label="Main">
    <ul>
${NAV.map(([h, t, sub]) => sub
  ? `      <li class="has-sub"><a href="${h}">${t}</a><button type="button" class="sub-btn" aria-expanded="false" aria-label="Show ${t} menu">${icon('chevron-down')}</button>
        <ul class="sub">${sub.map(([a, s]) => `<li><a href="${h}${a}">${s}</a></li>`).join('')}</ul></li>`
  : `      <li><a href="${h}">${t}</a></li>`).join('\n')}
    </ul>
  </nav>
  <div class="bar__act">
    ${mapLink('Park Map', 'b b-line bar__map')}
    <a class="b b-book" href="${URLS.book}" target="_blank" rel="noopener">Book Now</a>
    <a class="bar__menu" href="#footer-nav" data-bs-toggle="offcanvas" data-bs-target="#menu" role="button" aria-controls="menu" aria-label="Open menu">${icon('menu')}</a>
  </div>
</div></header>
<div class="offcanvas offcanvas-end menu" tabindex="-1" id="menu" aria-label="Menu">
  <div class="menu__top"><img src="assets/img/logo.png" width="480" height="150" alt="McLean Beach Holiday Park" loading="lazy"><button type="button" class="round" data-bs-dismiss="offcanvas" aria-label="Close menu">${icon('x')}</button></div>
  <nav class="menu__nav" aria-label="Mobile">
    <ul>
${NAV.map(([h, t, sub], i) => sub
  ? `      <li><div class="menu__row"><a href="${h}">${t}</a><button type="button" data-bs-toggle="collapse" data-bs-target="#m${i}" aria-expanded="false" aria-controls="m${i}" aria-label="Show ${t} sections">${icon('chevron-down')}</button></div>
        <ul class="collapse menu__sub" id="m${i}">${sub.map(([a, s]) => `<li><a href="${h}${a}">${s}</a></li>`).join('')}</ul></li>`
  : `      <li><div class="menu__row"><a href="${h}">${t}</a></div></li>`).join('\n')}
    </ul>
  </nav>
  <div class="menu__foot"><div class="btns">${book('Book Now')}${mapLink('Park Map')}</div><p>Great rates on stays when you book direct.</p><p><a href="${PARK.tel}">${PARK.phone}</a><br><a href="mailto:${PARK.email}">${PARK.email}</a><br>${PARK.address}</p>${social('')}</div>
</div>`;

// Park map pop-up: 3D model, the printed map and Google's satellite view. main.js and js/map.js run it.
const PLACES = [['reception', 'Reception and kiosk'], ['glamping', 'Glamping tents'], ['villas', 'Riverview villas'], ['cabins-w', 'Cabins 1 to 4'], ['cabins-e', 'Cabins 5 to 9'], ['cabins-r', 'Cabins 10 and 11'], ['play', 'Playground'], ['kitchen', 'Camp kitchen'], ['camp', 'Camp sites'], ['ramp', 'Boat ramp']];
export const parkMap = `<div class="modal fade pm" id="park-map" tabindex="-1" aria-labelledby="pm-h" aria-hidden="true"><div class="modal-dialog modal-dialog-centered"><div class="modal-content">
  <div class="pm__top">
    <h2 id="pm-h">Park map</h2>
    <div class="seg pm__tabs" role="tablist" aria-label="Map views">
      <button type="button" role="tab" id="pm-t-map" aria-controls="pm-map" aria-selected="true" data-view="map">${icon('map')}Map</button>
      <button type="button" role="tab" id="pm-t-3d" aria-controls="pm-3d" aria-selected="false" tabindex="-1" data-view="3d">${icon('box')}3D park</button>
      <button type="button" role="tab" id="pm-t-sat" aria-controls="pm-sat" aria-selected="false" tabindex="-1" data-view="sat">${icon('satellite')}Satellite</button>
    </div>
    <a class="b b-solid pm__dl" href="${URLS.map2024}" download="McLean-Beach-Park-Map.pdf">${icon('download')}<span>Download PDF</span></a>
    <button type="button" class="round pm__x" data-bs-dismiss="modal" aria-label="Close park map">${icon('x')}</button>
  </div>
  <div class="pm__body">
    <div class="pm__pane" id="pm-map" role="tabpanel" aria-labelledby="pm-t-map">
      <div class="pm__sheet" tabindex="0" role="group" aria-label="Park map. Drag to move, scroll or pinch to zoom. Arrow, plus and minus keys also work."><img data-src="assets/img/park-map.webp" width="2000" height="2829" alt="Map of McLean Beach Holiday Park showing numbered sites, cabins, villas, glamping tents, amenities blocks, camp kitchen, playground, kiosk, boat ramp and the Edward River"></div>
    </div>
    <div class="pm__pane" id="pm-3d" role="tabpanel" aria-labelledby="pm-t-3d" hidden>
      <div class="p3" data-park3d>
        <div class="p3__stage"><img class="p3__still" data-src="assets/img/park-3d-1200.webp" width="1200" height="607" alt="3D model of the park beside the Edward River"></div>
        <div class="p3__pins"></div>
        <p class="p3__wait" role="status">Loading the 3D park</p>
        <form class="p3__find" hidden><label for="p3-site">Find your site</label><div><input id="p3-site" type="text" autocomplete="off" placeholder="212 or CP5" maxlength="8"><button type="submit" class="round" aria-label="Find site">${icon('search')}</button></div><p role="status"></p></form>
        <div class="p3__card" hidden></div>
        <ul class="p3__go" aria-label="Go to" hidden>${PLACES.map(([k, t]) => `<li><button type="button" data-go="${k}">${t}</button></li>`).join('')}</ul>
      </div>
    </div>
    <div class="pm__pane" id="pm-sat" role="tabpanel" aria-labelledby="pm-t-sat" hidden></div>
    <div class="pm__zoom" role="group" aria-label="Map controls"><button type="button" class="round" data-z="in" aria-label="Zoom in">${icon('plus')}</button><button type="button" class="round" data-z="out" aria-label="Zoom out">${icon('minus')}</button><button type="button" class="round" data-z="left" aria-label="Turn left" hidden>${icon('rotate-cw')}</button><button type="button" class="round" data-z="right" aria-label="Turn right" hidden>${icon('rotate-ccw')}</button><button type="button" class="round" data-z="reset" aria-label="Reset view">${icon('expand')}</button></div>
  </div>
  <p class="pm__note" data-note></p>
</div></div></div>`;

export const footer = `<footer class="foot">
  <div class="wrap foot__in">
    <div class="foot__about">
      <a class="foot__logo" href="index.html"><img src="assets/img/logo.png" width="480" height="150" alt="McLean Beach Holiday Park, Deniliquin – home" loading="lazy"></a>
      <p>McLean Beach Holiday Park: caravan park, cabins and glamping on the Edward River in Deniliquin, NSW.</p>
      ${social('')}
    </div>
    <nav class="foot__nav" id="footer-nav" aria-label="Footer">
      <div><h2>Stay</h2><ul>
        <li><a href="accommodation.html#glamping">Riverview Glamping Tents</a></li><li><a href="accommodation.html#villas">Riverview Villas</a></li><li><a href="accommodation.html#cabins">Cabins</a></li><li><a href="accommodation.html#sites">Powered Sites</a></li><li><a href="accommodation.html#sites">Unpowered Sites</a></li><li><a href="accommodation.html#group-bookings">Group Bookings</a></li></ul></div>
      <div><h2>Explore</h2><ul>
        <li><a href="facilities.html">Facilities</a></li><li><a href="attractions.html">Things to Do in Deniliquin</a></li><li><a href="rates-terms.html">Rates &amp; Terms</a></li><li><a href="cabins-4-sale.html">Cabins 4 Sale</a></li><li>${mapLink('Park Map', '', { ico: '' })}</li><li>${mapLink('Explore the Park in 3D', '', { ico: '', view: '3d' })}</li><li><a href="contact.html">Contact</a></li></ul></div>
    </nav>
    <div class="foot__contact"><h2>Contact</h2>
      <p class="foot__tel"><a href="${PARK.tel}">${PARK.phone}</a></p>
      <p><a href="mailto:${PARK.email}">${PARK.email}</a><br>${PARK.address}</p>
      <p>Reception: Monday to Friday 8:30 am – 5:00 pm. Saturday and Sunday 9:00 am – 4:00 pm.</p>
      <p><a href="${URLS.google}" target="_blank" rel="noopener">Find us on Google</a></p>
      ${book('Book Now')}
    </div>
  </div>
  <div class="wrap foot__base"><p>© <span data-year>${YEAR}</span> McLean Beach Holiday Park, Deniliquin NSW &amp; <a href="https://totalwebsites.com.au/" target="_blank" rel="noopener">TotalWebsites</a></p><p><a href="rates-terms.html#terms">Booking Terms</a></p></div>
</footer>
<nav class="dock" aria-label="Quick actions">
  <a href="${PARK.tel}">${icon('phone')}Call</a>
  <a class="dock__book" href="${URLS.book}" target="_blank" rel="noopener">Book Now</a>
  <a href="${URLS.directions}" target="_blank" rel="noopener">${icon('navigation')}Directions</a>
</nav>
${parkMap}
<div class="modal fade lb" id="lightbox" tabindex="-1" aria-label="Photo viewer" aria-hidden="true"><div class="modal-dialog modal-fullscreen"><div class="modal-content">
  <button type="button" class="lb__x" data-bs-dismiss="modal" aria-label="Close photo viewer">${icon('x')}</button>
  <button type="button" class="lb__nav lb__nav--p" data-lb="-1" aria-label="Previous photo">${icon('chevron-left')}</button>
  <figure class="lb__fig"><figcaption><span class="lb__cap"></span> <span class="lb__n" aria-live="polite"></span></figcaption></figure>
  <button type="button" class="lb__nav lb__nav--n" data-lb="1" aria-label="Next photo">${icon('chevron-right')}</button>
</div></div></div>
<div class="modal fade vid" id="video" tabindex="-1" aria-label="Park video" aria-hidden="true"><div class="modal-dialog modal-dialog-centered modal-xl"><div class="modal-content">
  <button type="button" class="lb__x" data-bs-dismiss="modal" aria-label="Close video">${icon('x')}</button><div class="vid__box"></div>
</div></div></div>`;

const opts = (a, b, sel) => Array.from({ length: b - a + 1 }, (_, i) => `<option${a + i === sel ? ' selected' : ''}>${a + i}</option>`).join('');
export const bookbar = (where = '') => `<form class="bookbar ${where}" action="${URLS.rates}" method="get" target="_blank" data-bookbar novalidate aria-label="Check availability">
      <input type="hidden" name="A" disabled><input type="hidden" name="D" disabled>
      <div class="bookbar__f bookbar__f--d">${icon('calendar-days')}<label for="bb-in">Check-in date</label><input id="bb-in" type="date" data-in required></div>
      <div class="bookbar__f bookbar__f--d">${icon('calendar-days')}<label for="bb-out">Check-out date</label><input id="bb-out" type="date" data-out required></div>
      <div class="bookbar__f">${icon('users')}<label for="bb-ad">Adults</label><select id="bb-ad" name="AD">${opts(1, 10, 2)}</select></div>
      <div class="bookbar__f">${icon('users')}<label for="bb-ch">Children</label><select id="bb-ch" name="C">${opts(0, 10, 0)}</select></div>
      <button class="b b-book" type="submit">Check Availability</button>
      <p class="bookbar__err" role="alert" hidden></p>
    </form>`;
export const bookNote = `<ul class="booknote"><li>Book direct for the best rates</li><li>Late check-ins welcome</li><li>Call <a href="${PARK.tel}">${PARK.phone}</a></li></ul>`;

export const accordion = (id, items, open = []) => `<div class="accordion acc" id="${id}">
${items.map(([q, a], i) => `      <div class="accordion-item"><h3 class="accordion-header"><button class="accordion-button${open.includes(i) ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-${i}" aria-expanded="${open.includes(i)}" aria-controls="${id}-${i}">${q}</button></h3>
        <div id="${id}-${i}" class="accordion-collapse collapse${open.includes(i) ? ' show' : ''}"><div class="accordion-body">${/^<(ul|p)/.test(a) ? a : `<p>${a}</p>`}</div></div></div>`).join('\n')}
    </div>`;
export const faqs = (key, h2, extra = '') => `<section class="sec faq" id="faqs">
  <div class="wrap faq__in">
    <div class="faq__head"><h2>${h2}</h2>${extra}</div>
    ${accordion('faq', FAQ[key], [0])}
  </div>
</section>`;

export const reviewsShort = i => `<section class="sec revs revs--short" aria-labelledby="rev-h">
  <div class="wrap revs__short">
    <h2 id="rev-h">What our <span class="hl">guests say</span></h2>
    <figure class="quote"><blockquote><p>${REVIEWS[i].q}</p></blockquote><figcaption>${REVIEWS[i].t}</figcaption></figure>
    <p class="btns"><a class="b b-line" href="${URLS.taRead}" target="_blank" rel="noopener">Read all reviews</a><a class="b b-line" href="${URLS.google}" target="_blank" rel="noopener">Leave a Google review</a></p>
  </div>
</section>`;

// Shared blocks: identical on every page
export const findUs = `<section class="sec find" id="find-us">
  <div class="wrap split">
    <div class="find__text">
      <h2>Find us <span class="hl">in Deniliquin</span></h2>
      <p class="lead">1 Butler Street, Deniliquin NSW 2710, on the Edward River in the Murray region of southern NSW.</p>
      <p>Deniliquin is a good base for drives to the historic river ports of Echuca and Moama and to Ned Kelly country around Jerilderie.</p>
      <p class="btns"><a class="b b-solid" href="${URLS.directions}" target="_blank" rel="noopener">${icon('navigation')}Get Directions</a>${mapLink('Park Map')}<a class="b b-line" href="${URLS.map2024}" download="McLean-Beach-Park-Map.pdf">${icon('download')}Download Park Map</a></p>
    </div>
    <div class="find__map"><iframe src="${URLS.embed}" title="Google map showing McLean Beach Holiday Park, 1 Butler Street, Deniliquin" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
  </div>
</section>`;
export const enquiry = `<section class="enq" id="enquiry"><div class="wrap"><div class="enq__in">
    <div class="enq__hours">
      ${pic('river-blue', { cls: 'enq__pic', alt: '', pos: '50% 60%', sizes: '(max-width: 991px) 100vw, 40vw' })}
      <h2>Reception <span class="hl">hours</span></h2>
      <dl class="hours">
        <div><dt>Monday to Friday</dt><dd>8:30 am – 5:00 pm</dd></div>
        <div><dt>Saturday and Sunday</dt><dd>9:00 am – 4:00 pm</dd></div>
        <div><dt>Winter <span>(1 June – 1 September)</span></dt><dd>8:30 am – 4:00 pm</dd></div>
        <div><dt>Check-in</dt><dd>2:00 pm</dd></div>
        <div><dt>Check-out</dt><dd>10:00 am</dd></div>
      </dl>
      <p>Hours may be extended in peak season. Late check-ins welcome when arranged before 5:00 pm.</p>
    </div>
    <div class="enq__panel">
      <h2>Contact <span class="hl">us</span></h2>
      <p>Let us know if you have any questions, or call <a href="${PARK.tel}">${PARK.phone}</a>.</p>
      <form class="form" data-enquiry action="mailto:${PARK.email}" method="post" enctype="text/plain" novalidate>
        <div class="f f--half"><label for="f-name">Name <span>(required)</span></label><input id="f-name" name="name" autocomplete="name" required><p class="f__e" id="f-name-e" hidden></p></div>
        <div class="f f--half"><label for="f-phone">Phone <span>(required)</span></label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required><p class="f__e" id="f-phone-e" hidden></p></div>
        <div class="f"><label for="f-email">Email <span>(required)</span></label><input id="f-email" name="email" type="email" autocomplete="email" required><p class="f__e" id="f-email-e" hidden></p></div>
        <div class="f f--half"><label for="f-type">Enquiry type</label><select id="f-type" name="enquiry_type"><option>General</option><option>Group booking</option><option>Cabins 4 Sale</option><option>Existing booking</option></select></div>
        <div class="f f--half"><label for="f-dates">Dates</label><input id="f-dates" name="dates"></div>
        <div class="f"><label for="f-msg">Message</label><textarea id="f-msg" name="message" rows="4"></textarea></div>
        <div class="f f--hp" aria-hidden="true"><label for="f-web">Leave this empty</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
        <button class="b b-solid" type="submit">Get in touch</button>
        <div class="form__msg" role="status" tabindex="-1" hidden></div>
      </form>
    </div>
</div></div></section>`;

/** Inner page top: heading and intro beside one photo. */
export const pagehead = ({ photo, h1, intro, btns = '', pos = '50% 50%' }) => `<section class="ph"><div class="wrap ph__in">
  <div class="ph__text"><h1>${h1}</h1>${intro ? `<p class="lead">${intro}</p>` : ''}${btns}</div>
  ${pic(photo, { eager: true, pos, cls: 'ph__photo', sizes: '(max-width: 991px) 100vw, 60vw', max: 1920 })}
</div></section>`;

export function page({ file, title, desc, crumb, og, hero, faq, body }) {
  const url = PARK.site + (file === 'index.html' ? '' : file); const m = IMG[hero];
  const ld = [{ '@context': 'https://schema.org', '@type': ['Campground', 'LodgingBusiness'], '@id': PARK.site + '#park', name: PARK.name, url: PARK.site, telephone: '+61 3 5881 2448', email: PARK.email,
    image: `${PARK.site}assets/img/river-sunburst-1600.webp`, logo: `${PARK.site}assets/img/logo.png`, priceRange: '$30 – $305', petsAllowed: true, checkinTime: '14:00', checkoutTime: '10:00',
    address: { '@type': 'PostalAddress', streetAddress: '1 Butler Street', addressLocality: 'Deniliquin', addressRegion: 'NSW', postalCode: '2710', addressCountry: 'AU' },
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '17:00' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday', 'Sunday'], opens: '09:00', closes: '16:00' }],
    hasMap: URLS.google.replace(/&amp;/g, '&'), sameAs: [URLS.facebook, URLS.instagram, URLS.youtube] },
  { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ[faq].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) }];
  if (crumb) ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: PARK.site }, { '@type': 'ListItem', position: 2, name: crumb, item: url }] });
  return `<!DOCTYPE html>
<html lang="en-AU" class="js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${attr(title)}</title>
<meta name="description" content="${attr(desc)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#052B40">
<meta property="og:type" content="website"><meta property="og:site_name" content="McLean Beach Holiday Park"><meta property="og:locale" content="en_AU">
<meta property="og:title" content="${attr(title)}"><meta property="og:description" content="${attr(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${PARK.site}assets/img/${og}"><meta property="og:image:alt" content="${attr(ALT[og.replace(/-\d+\.jpg$/, '')])}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/favicon.png" type="image/png">
<script>setTimeout(function(){if(!window.__mb)document.documentElement.className='no-js'},6000)</script>
<noscript><style>.accordion .collapse:not(.show){display:block}</style></noscript>
<link rel="preload" as="font" type="font/woff2" href="assets/fonts/roboto-latin-wght-normal.woff2" crossorigin>
<link rel="preload" as="image" type="image/webp" imagesrcset="${m.ws.filter(w => w <= 1920).map(w => `assets/img/${hero}-${w}.webp ${w}w`).join(', ')}" imagesizes="${file === 'index.html' ? '100vw' : '(max-width: 991px) 100vw, 60vw'}" fetchpriority="high">
<link rel="stylesheet" href="assets/vendor/bootstrap-5.3.9.custom.min.css">
<link rel="stylesheet" href="css/style.css">
<script type="module" src="js/main.js"></script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
${header}
<main id="main">
${body}
</main>
${footer}
</body>
</html>
`;
}
