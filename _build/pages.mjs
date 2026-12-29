import { PARK, URLS, STAYS, SITES, RATES, REVIEWS, FAQ, LISTINGS, HOURS } from './data.mjs';
import { icon, pic, shot, gallery, book, bookbar, bookNote, accordion, faqs, reviewsShort, findUs, enquiry, pagehead, page } from './partials.mjs';
const S = '(max-width: 767px) 100vw, ';
const cards = [...STAYS, SITES.powered, SITES.unpowered];

const stayCard = s => `<li class="stay">
        <div class="stay__photos" data-mini>
          <ul aria-label="Photos, ${s.name}">${s.card.map(p => `<li>${pic(p, { sizes: '(max-width: 767px) 40vw, 420px', max: 960 })}</li>`).join('')}</ul>
          <button type="button" data-prev hidden aria-label="Previous photo, ${s.name}">${icon('chevron-left')}</button><button type="button" data-next hidden aria-label="Next photo, ${s.name}">${icon('chevron-right')}</button>
        </div>
        <div class="stay__body">
          <h3>${s.name}</h3>
          <ul class="stay__facts"><li>${icon('users')}Sleeps ${s.sleeps.replace('Up', 'up')}</li><li>${icon(s.pets ? (s.off === 40 ? 'caravan' : 'tent') : 'bed-double')}${s.beds}</li>${s.key.map(k => `<li>${icon(k === 'Pets welcome' ? 'paw-print' : 'check')}${k}</li>`).join('')}</ul>
          <p class="stay__price">From <b>$${s.off}</b> per night <span>2 guests, off-peak</span></p>
          <p class="stay__btns"><a class="b b-ghost" href="accommodation.html#${s.id}" aria-label="View details, ${s.name}">View Details</a>${book('Book', 'b--s')}</p>
        </div>
      </li>`;

/* ---------- HOME ---------- */
export const home = page({
  file: 'index.html', title: 'Deniliquin Caravan Park on the Edward River | McLean Beach', faq: 'home', hero: 'river-sunburst', og: 'river-sunburst-1920.jpg', scene: 'home',
  desc: 'Riverside caravan park in Deniliquin NSW with glamping tents, river-view villas, cabins and big shady sites beside McLean Beach. Book direct online.',
  body: `<section class="hero">
  <div class="hero__photo" data-scene="home">${pic('river-sunburst', { eager: true, phone: 'river-sunburst-phone' })}</div>
  <div class="hero__in">
    <div class="hero__text">
      <p class="hero__place">McLean Beach Holiday Park, Deniliquin NSW</p>
      <h1><span>Deniliquin</span> <span>Caravan Park</span> <span>on the Edward</span> <span>River</span></h1>
      <p class="hero__sub">Surrounded by the broad Edward River, McLean Beach Holiday Park is made for water lovers. Go fishing, water-ski, or just relax by the river, with Deniliquin town an easy walk away.</p>
      <p class="btns">${book()}<a class="b b-glass" href="accommodation.html">Explore Accommodation</a></p>
      <p><a class="play" href="https://www.youtube.com/watch?v=7zCjsWQHNYI" data-video="7zCjsWQHNYI">${icon('play')}Watch the Park Video</a></p>
    </div>
  </div>
  ${bookbar('bookbar--hero')}
</section>
<section class="why" aria-label="Why stay with us" data-river="98.6,3 98.6,84" data-river-m="97.500,3 97.500,99">
  <div class="wrap">
    ${bookNote}
    <ul class="why__list">
      <li>${icon('waves')}<h2>On the Edward River</h2><p>Water all around the park</p></li>
      <li>${icon('sailboat')}<h2>Next to McLean Beach</h2><p>Beach and boat ramp a short distance away</p></li>
      <li>${icon('footprints')}<h2>Walk to town</h2><p>Deniliquin shops and cafés close by</p></li>
      <li>${icon('paw-print')}<h2>Pets welcome</h2><p>On powered and unpowered sites</p></li>
    </ul>
  </div>
</section>
<section class="welcome" data-river="46,30 45.8,70 45.8,-.950s 2,103" data-river-m="97.500,1 97.500,50 97.500,101">
  <div class="wrap welcome__in">
    <div class="welcome__text">
      <h2>A riverside holiday park in Deniliquin, on the Edward River</h2>
      <p class="lead">McLean Beach Holiday Park sits on the banks of the Edward River in Deniliquin, NSW. The river wraps around the park, so you’re never far from the water, and McLean Beach with its boat ramp is just a short distance away.</p>
      <p>We cater for every kind of getaway: couples’ retreats, family holidays and weekends away with friends. Bring the van or tent and pick one of our large, shaded, grassed sites, stay in a self-contained cabin, or book a villa with a balcony over the river. For something different, try one of our Riverview Glamping Tents.</p>
      <p>Guests tell us they come back for the family atmosphere, the friendly team, the spotless amenities and the river walks.</p>
      <p class="btns"><a class="b b-solid" href="facilities.html">See Our Facilities</a><a class="b b-line" href="accommodation.html">Explore options</a></p>
    </div>
  </div>
  <div class="welcome__photos">
    ${pic('glamping-tent', { cls: 'welcome__a bend-tl', sizes: S + '56vw', reveal: true })}
    ${pic('glamping-dusk', { cls: 'welcome__b', sizes: '(max-width: 767px) 50vw, 380px' })}
    ${pic('jumping-pillow', { cls: 'welcome__c', sizes: '(max-width: 767px) 50vw, 340px' })}
  </div>
</section>
<section class="stays" id="stays" data-stays data-river-break>
  <div class="stays__pin">
    <div class="wrap stays__head">
      <h2>Deniliquin accommodation for couples, families and groups</h2>
      <p class="btns"><a class="b b-ghost" href="accommodation.html">View All Accommodation</a>${book()}</p>
    </div>
    <div class="stays__view"><ul class="stays__track">
      ${cards.map(stayCard).join('\n      ')}
    </ul></div>
    <div class="stays__line" aria-hidden="true"><svg viewBox="0 0 1440 40" preserveAspectRatio="none"><path class="a" d="M-10 22C120 4 190 38 330 26S560 6 720 18s240 20 390 6 210-16 340 2"/><path class="b" pathLength="1" d="M-10 22C120 4 190 38 330 26S560 6 720 18s240 20 390 6 210-16 340 2"/></svg></div>
  </div>
</section>
<section class="deal">
  <div class="wrap deal__in">
    <p class="deal__big">Stay 3, <br>Pay 2</p>
    <div class="deal__text"><h2>Mid week winter specials, plus family deals and more</h2><p>Please contact our office directly on 03 5881 2448 to book.</p><a class="b b-ink" href="${PARK.tel}">${icon('phone')}Call 03 5881 2448</a></div>
  </div>
</section>
<section class="tour sec" data-river="0,0 1.6,20 1.6,-1.100s 98.5,100" data-river-m="97.500,0 97.500,99">
  <div class="tour__in">
    <div class="tour__video" data-embed="7zCjsWQHNYI">${pic('beach-boats', { sizes: S + '64vw', alt: 'Ski boats on the sand at McLean Beach, Deniliquin' })}<a class="tour__play" href="https://www.youtube.com/watch?v=7zCjsWQHNYI"><span>${icon('play')}</span>Play the park video</a></div>
    <div class="tour__text"><h2>Take a look around McLean Beach</h2><p><a class="link" href="${URLS.youtube}" target="_blank" rel="noopener">More on our YouTube channel</a></p></div>
  </div>
</section>
<section class="todo sec" data-river="98.5,1 98.5,-.920s" data-river-m="97.500,1 97.500,50 97.500,99">
  <div class="wrap">
    <div class="todo__head"><h2>Fishing, boating and more around Deniliquin</h2><a class="b b-line" href="attractions.html">Explore Things to Do in Deniliquin</a></div>
    <div class="todo__grid">
      <a class="tile tile--big" href="attractions.html#river">${pic('water-ski', { sizes: S + '60vw', reveal: true })}<span class="tile__t"><b>Boat &amp; water-ski</b>Launch from McLean Beach boat ramp</span></a>
      <a class="tile" href="attractions.html#fishing">${pic('murray-cod', { sizes: S + '34vw', pos: '50% 25%' })}<span class="tile__t"><b>Fish for Murray cod</b>Cast a line in the Edward River</span></a>
      <a class="tile" href="attractions.html#nature">${pic('island-sanctuary', { sizes: S + '34vw' })}<span class="tile__t"><b>Island Sanctuary</b>Home to over 100 bird species</span></a>
    </div>
    <div class="events"><p>Coming for the <b>Deni Ute Muster</b>, the <b>Fishing Classic</b> or the <b>Easter Tennis Tournament</b>? Festival weekends are peak periods and book out early. Secure your site or cabin now.</p>${book('Book for Festival Dates')}</div>
  </div>
</section>
<section class="around sec" data-river="41,9 41,-1.350s 2,100" data-river-m="97.500,1 97.500,50 97.500,99">
  <div class="wrap around__in">
    <article class="ar ar--a"><a href="facilities.html" tabindex="-1" aria-hidden="true">${pic('playground-shade', { sizes: S + '38vw', reveal: true, alt: '' })}</a><h2>Facilities</h2><p>For your comfort and convenience McLean Beach Holiday Park offers a range of facilities.</p><a class="link" href="facilities.html" aria-label="Find out more about facilities">Find out more</a></article>
    <article class="ar ar--b"><a href="attractions.html" tabindex="-1" aria-hidden="true">${pic('glamping-deck', { sizes: S + '34vw', alt: '' })}</a><div><h2>Attractions</h2><p>Deniliquin is an oasis on the edge of the outback with delightful weather. While in Deniliquin there are plenty of things to see and do to keep you busy.</p><a class="link" href="attractions.html" aria-label="Find out more about attractions">Find out more</a></div></article>
    <article class="ar ar--c"><a href="cabins-4-sale.html" tabindex="-1" aria-hidden="true">${pic('deluxe-inside', { sizes: S + '30vw', alt: '' })}</a><div><h2>Cabins 4 Sale</h2><p>The perfect chance to call this tranquil water paradise your ‘home away from home’.</p><a class="link" href="cabins-4-sale.html" aria-label="Find out more about cabins 4 sale">Find out more</a></div></article>
  </div>
</section>
<section class="paddle" data-river-break data-parallax>
  ${pic('kayak-wide', { cls: 'paddle__bg' })}
  <div class="paddle__card" data-fb><h2>See what’s happening at the park</h2><p>Photos and news from McLean Beach, on our Facebook page.</p><div class="btns"><button class="b b-solid" type="button" data-fb-load hidden>Show the Facebook feed</button><a class="b b-line" href="${URLS.facebook}" target="_blank" rel="noopener">Follow on Facebook</a></div><div class="paddle__feed" hidden></div></div>
</section>
<section class="sec revs" data-river="98.500,1 98.500,50 98.500,99" data-river-m="97.500,0 97.500,99">
  <div class="wrap">
    <h2>What our guests say</h2>
    <figure class="quote quote--xl"><blockquote><p>${REVIEWS[0].q}</p></blockquote><figcaption>${REVIEWS[0].t}</figcaption></figure>
    <div class="revs__two">
${REVIEWS.slice(1).map(r => `      <figure class="quote"><blockquote><p>${r.q}</p></blockquote><figcaption>${r.t}</figcaption></figure>`).join('\n')}
      <aside class="ta"><h3>McLean Beach Holiday Park on Tripadvisor</h3><p>Recent traveller reviews</p><ul><li>“McLean Beach holiday park”</li><li>“Excellent stay!”</li><li>“McLean Beach Caravan Park, great place to...”</li></ul><p class="ta__l"><a class="link" href="${URLS.taRead}" target="_blank" rel="noopener">Read all reviews</a><a class="link" href="${URLS.taWrite}" target="_blank" rel="noopener">Write a review</a><a class="link" href="${URLS.google}" target="_blank" rel="noopener">Leave a Google review</a></p></aside>
    </div>
  </div>
</section>
${findUs}
${faqs('home', 'Planning your stay in Deniliquin', '<p><a class="b b-line" href="rates-terms.html">View all booking terms</a></p>', ' data-river="2,4 1.8,60 1.8,102" data-river-m="97.500,2 97.500,40 97.500,101"')}
${enquiry}`,
});

/* ---------- ACCOMMODATION ---------- */
const SPEC = { Kitchen: 'cooking-pot', Bathroom: 'shower-head', 'Heating & cooling': 'thermometer-sun', Outdoor: 'trees', Included: 'package-check' };
const price = (o, p) => `<div class="price"><p><span>Off-peak</span><b>$${o}</b></p><p><span>Peak</span><b>$${p}</b></p><small>per night, 2 guests</small></div>`;
const stayRow = (s, i, tag = 'h3', title = s.name) => `<article class="row1${i % 2 ? ' row1--flip' : ''}" id="${s.id}">
    <div class="row1__gal">${gallery(s.id, s.name, s.photos, '(max-width: 991px) 100vw, 56vw')}</div>
    <div class="row1__body">
      <${tag}>${title}</${tag}>
      <ul class="facts"><li>${icon('users')}<span>Sleeps<b>Up to ${s.sleeps}</b></span></li><li>${icon('bed-double')}<span>Beds<b>${s.bedsLong}</b></span></li></ul>
      <p>${s.text}</p>
      <dl class="spec">${Object.entries(s.spec).map(([k, v]) => `<div>${icon(SPEC[k])}<dt>${k.replace('&', '&amp;')}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <p class="linen">${icon('check')}Linen and towels provided</p>
      ${price(s.off, s.peak)}
      <p class="btns">${book('Book This Stay')}<a class="b b-line" href="#enquiry" data-ask="${s.name}" aria-label="Ask a question about ${s.name}">Ask a Question</a></p>
    </div>
  </article>`;
const by = id => STAYS.find(s => s.id === id);
const cmpRows = [...STAYS.map(s => [s.group, s.id, s.name, s.sleeps, s.beds, ...s.cmp, s.off]), ['Sites', 'sites', 'Powered Sites', 'Up to 6', 'Bring your van or camper', 'Camp kitchen', 'Large, shaded, grassed', 40], ['Sites', 'sites', 'Unpowered Sites', 'Up to 6', 'Tents and self-contained', 'Camp kitchen', 'Grassed sites', 30]];
export const accommodation = page({
  file: 'accommodation.html', title: 'Deniliquin Accommodation | Villas, Cabins, Glamping & Sites', crumb: 'Accommodation', faq: 'accommodation', hero: 'family-sofa', og: 'villa-balcony-1200.jpg',
  desc: 'Compare river-view villas, glamping tents, self-contained cabins and big shaded powered sites on the Edward River in Deniliquin. Linen included.',
  body: `${pagehead({ photo: 'family-sofa', pos: '60% 40%', h1: 'Deniliquin Accommodation on the Edward River', intro: 'Choose a site for your van or tent, a self-contained cabin, or a villa over the river. All cabins, villas and glamping tents are non-smoking, with heating, air conditioning, electric blankets, and linen and towels provided.' })}
<div class="bookstrip">${bookbar()}<div class="wrap">${bookNote}</div></div>
<nav class="jump" aria-label="Accommodation types" data-jump><div class="wrap"><ul>
  ${[['glamping', 'Glamping Tents'], ['riverview-villa', 'Riverview Villa'], ['family-villa', 'Family Riverview Villa'], ['family-deluxe', 'Family Deluxe Cabins'], ['deluxe', 'Deluxe Cabins'], ['ensuite', 'Ensuite Cabins'], ['sites', 'Sites'], ['group-bookings', 'Groups']].map(([a, t]) => `<li><a href="#${a}">${t}</a></li>`).join('')}
</ul></div></nav>
<section class="cmp" id="compare" data-river="98.5,2 98.500,30 98.500,102" data-river-m="97.500,0 97.500,102">
  <div class="wrap">
    <div class="cmp__head"><h2>Compare every stay</h2><div class="seg" role="group" aria-label="Filter stays" data-filter hidden>${['All', 'Glamping', 'Villas', 'Cabins', 'Sites'].map((t, i) => `<button type="button" aria-pressed="${!i}" data-f="${t}">${t}</button>`).join('')}</div></div>
    <div class="scroller" tabindex="0" role="region" aria-label="Compare accommodation"><table class="tbl">
      <thead><tr><th scope="col">Stay</th><th scope="col">Sleeps</th><th scope="col">Beds</th><th scope="col" class="k-kit">Kitchen</th><th scope="col" class="k-out">Outdoor</th><th scope="col">From</th></tr></thead>
      <tbody>${cmpRows.map(r => `<tr data-g="${r[0]}"><th scope="row"><a href="#${r[1]}">${r[2]}</a></th><td>${r[3]}</td><td>${r[4]}</td><td class="k-kit">${r[5]}</td><td class="k-out">${r[6]}</td><td><b>$${r[7]}</b></td></tr>`).join('')}</tbody>
    </table></div>
    <p class="tiny" data-count aria-live="polite">From prices are per night for 2 guests, off-peak.</p>
  </div>
</section>
<section class="kind" aria-label="Riverview Glamping Tents" data-river="98.500,-2 98.500,50 98.500,101" data-river-m="97.500,0 97.500,101"><div class="wrap">
  ${stayRow(by('glamping'), 0, 'h2', 'Riverview Glamping Tents in Deniliquin')}
</div></section>
<section class="kind kind--tint" id="villas" aria-label="Riverview villas" data-river="98.500,-1 98.500,48 98.500,101" data-river-m="97.500,0 97.500,101"><div class="wrap">
  <h2 class="kind__h">River-view villas on the Edward River</h2>
  ${stayRow(by('riverview-villa'), 1)}
  ${stayRow(by('family-villa'), 0)}
</div></section>
<section class="kind" id="cabins" aria-label="Cabins" data-river="98.500,-1 98.500,48 98.500,101" data-river-m="97.500,0 97.500,101"><div class="wrap">
  <h2 class="kind__h">Self-contained cabins in Deniliquin</h2>
  ${stayRow(by('family-deluxe'), 1)}
  ${stayRow(by('deluxe'), 0)}
  ${stayRow(by('ensuite'), 1)}
</div></section>
<section class="kind kind--deep" id="sites" aria-label="Powered and unpowered sites"><div class="wrap">
  <div class="row1">
    <div class="row1__gal">${gallery('sites', 'Powered and unpowered sites', SITES.photos, '(max-width: 991px) 100vw, 56vw')}</div>
    <div class="row1__body">
      <h2>Powered and unpowered caravan sites in Deniliquin</h2>
      <p class="lead">Large, shaded, grassed sites for caravans, campers, motorhomes and tents, close to the amenities, camp kitchen and the river. Pets are welcome on all powered and unpowered sites.</p>
      <div class="twoprice"><div><h3>${icon('caravan')}Powered sites</h3>${price(40, 50)}</div><div><h3>${icon('tent')}Unpowered sites</h3>${price(30, 40)}</div></div>
      <h3>Site rules</h3><ul class="ticks"><li>${icon('check')}One tent, camper or caravan per site, maximum 6 people</li><li>${icon('paw-print')}Pets on a lead</li><li>${icon('flame')}Fires only in your own raised drum, outside 1 October – 31 March</li></ul>
      <p class="btns">${book('Book a Site')}<a class="b b-ghost" href="${PARK.tel}">Call 03 5881 2448</a></p>
    </div>
  </div>
</div></section>
<section class="group sec" id="group-bookings" data-river="98.5,0 2,.930s 2,101" data-river-m="97.500,0 97.500,101">
  <div class="wrap group__in"><h2>Group bookings in Deniliquin</h2><div><p class="lead">Weekend away with friends, a family reunion or a fishing trip with mates? We accept group bookings. Send us your dates and numbers and we’ll find the right mix of cabins and sites.</p><p class="btns"><a class="b b-solid" href="#enquiry" data-type="Group booking">Enquire About a Group Booking</a></p></div></div>
</section>
${faqs('accommodation', 'Choosing your accommodation', '', ' data-river="2,1 1.800,70 2,102" data-river-m="97.500,1 97.500,40 97.500,101"')}
${reviewsShort(0)}
${findUs}
${enquiry}`,
});

/* ---------- FACILITIES ---------- */
export const facilities = page({
  file: 'facilities.html', title: 'Facilities | McLean Beach Holiday Park, Deniliquin', crumb: 'Facilities', faq: 'facilities', hero: 'river-bridge', og: 'playground-1600.jpg',
  desc: 'Kids’ play zone with giant jumping pillow, clean amenities, laundries, camp kitchen, free BBQs, pizza oven, kiosk and dump point near McLean Beach.',
  body: `${pagehead({ photo: 'river-bridge', scene: 'bridge', pos: '62% 40%', h1: 'Facilities at Our Deniliquin Holiday Park', intro: 'Everything you need for an easy stay on the Edward River, from a kids’ play zone to free BBQs and spotless amenities.', inset: `<div class="ph__inset">${shot('jumping-pillow', 'facilities', { sizes: '(max-width: 767px) 80vw, 400px' })}</div>` })}
<section class="fac fac--kids sec" data-river="98.5,4 98.5,102" data-river-m="97.500,0 97.500,101">
  <div class="wrap fac__kids">
    <div class="fac__t"><h2>Kids’ Play Zone</h2><ul class="big"><li>Playground under shade sails</li><li>Giant “Kangaroo Jumper” jumping pillow</li><li>Basketball hoop</li></ul></div>
    ${shot('playground', 'facilities', { sizes: S + '60vw', cls: 'fac__p1 bend-br', reveal: true })}
    ${shot('playground-shade', 'facilities', { sizes: S + '36vw', cls: 'fac__p3' })}
  </div>
</section>
<section class="fac fac--cook">
  <div class="wrap fac__cook"><h2>Cook &amp; Relax</h2><ul class="mega"><li>Camp kitchen</li><li>Free BBQs</li><li>Pizza oven</li></ul></div>
</section>
<section class="fac sec" data-river="98.6,0 49.8,1.300s 49.8,-1.200s 2,100" data-river-m="97.500,0 97.500,101">
  <div class="wrap fac__split">
    <div class="fac__col"><div class="fac__pair">${pic('amenities-basins', { sizes: S + '40vw' })}</div><h2>Clean Amenities</h2><ul class="big"><li>Spotlessly clean toilet and shower blocks</li><li>Laundries</li></ul></div>
    <div class="fac__col fac__col--low"><div class="fac__pair">${pic('reception', { sizes: S + '40vw' })}</div><h2>Services</h2><ul class="big"><li>Kiosk</li><li>Dump point</li></ul></div>
  </div>
</section>
<section class="fac fac--fish" data-river="3,0 2,40 2,101" data-river-m="97.500,0 97.500,101">
  <div class="fac__fish">
    ${shot('beach-boats', 'facilities', { sizes: S + '62vw', cls: 'fac__beach bend-br', reveal: true })}
    <div class="fac__fisht"><h2>Fishing &amp; Boating</h2><p class="lead">A short distance to McLean Beach and its boat ramp on the Edward River.</p>${shot('murray-cod', 'facilities', { sizes: '(max-width: 767px) 80vw, 420px', cls: 'fac__cod' })}</div>
  </div>
</section>
<section class="recep sec" data-river="2,0 1.800,50 2,101" data-river-m="97.500,0 97.500,101">
  <div class="wrap recep__in"><h2>Reception hours</h2><div><p class="lead">${HOURS}</p><p>Check-in 2:00 pm, check-out 10:00 am. Late check-ins welcome.</p></div></div>
</section>
${faqs('facilities', 'Park facilities FAQs', `<p class="btns">${book()}<a class="b b-line" href="accommodation.html">View Accommodation</a></p>`, ' data-river="2,0 1.800,50 2,102" data-river-m="97.500,0 97.500,101"')}
${reviewsShort(1)}
${findUs}
${enquiry}`,
});

/* ---------- RATES ---------- */
const li = a => `<ul class="terms">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const T = {
  terms: ['All prices include GST and may change without notice.', 'Payment is due before or on arrival. EFTPOS is available.', 'A first night’s deposit is taken by credit or debit card at the time of booking. If paying the deposit by bank transfer, it must be received within 7 days of reserving, or the booking will be cancelled.', 'Management reserves the right to refuse or modify bookings.', 'Group bookings are accepted, except where numbers are excessive.', 'Peak bookings are confirmed once made. Full payment is due within 14 days of arrival. Changes or shorter stays may incur a fee.', 'Cabins and sites are priced for 2 people; extra persons are charged per night.', 'Site prices are for one tent, camper or caravan with 2 people. Maximum 6 people per site.'],
  cancel: ['A $30.00 cancellation fee is charged on all bookings.', 'No refunds for early departure (including guests and extras) or no-shows.', 'Management reserves the right to cancel bookings at its discretion.', '<b>Peak:</b> cancellations more than 14 days before arrival forfeit the first night’s deposit; any further payments may be refunded. Less than 14 days: the full booking amount is forfeited.', 'Peak cancellations do not receive priority to rebook the same site or cabin the following year.', '<b>Off-peak:</b> cancellations more than 7 days before arrival incur the $30.00 fee; any further payments may be refunded. Less than 7 days: the full booking amount is forfeited.', 'Changes to booking dates are at management’s discretion. A credit may be issued, valid for 12 months.'],
  times: ['Check-in 2:00 pm. Check-out 10:00 am.', '<b>No check-ins after 5:00 pm unless arranged beforehand; please notify the park.</b>', 'Late check-ins are welcome when arranged.'],
  pets: ['Pets are welcome on powered and unpowered sites and in selected cabins (currently cabin 8).', 'No charge for pets, but strict rules apply.', 'Pets must be declared on arrival, kept on a lead at all times and never left unattended.', 'Please pick up after your pet.'],
  fires: ['Standard fire regulations apply at all times.', '<b>No fires from 1 October to 31 March.</b>', 'Fires are allowed at campsites and annual sites only.', 'Bring your own drum, raised off the ground. The park doesn’t supply drums.', 'Gather your own wood. The park doesn’t sell firewood.', 'Fires must be out by 10:00 pm.'],
  rules: ['All cabins and accommodation are strictly non-smoking.', 'Cabins are self-contained. Please leave them clean and tidy, with dishes done and rubbish removed, or a cleaning fee applies.'],
};
const term = (id, h, k, open) => `<div class="accordion-item" id="${id}"><h2 class="accordion-header"><button class="accordion-button${open ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}-c" aria-expanded="${!!open}" aria-controls="${id}-c">${h}</button></h2><div id="${id}-c" class="accordion-collapse collapse${open ? ' show' : ''}"><div class="accordion-body">${li(T[k])}</div></div></div>`;
export const rates = page({
  file: 'rates-terms.html', title: 'Rates & Terms | McLean Beach Holiday Park, Deniliquin', crumb: 'Rates & Terms', faq: 'rates', hero: 'river-bridge', og: 'mclean-beach-sunset-960.jpg',
  desc: 'Nightly rates for glamping tents, villas, cabins and powered sites at McLean Beach Holiday Park, Deniliquin, plus booking, cancellation and pet terms.',
  body: `${pagehead({ photo: 'river-bridge', scene: 'bridge', pos: '20% 60%', h1: 'Rates &amp; Booking Terms', intro: 'Rates are per night, based on 2 people, and include GST. For live prices on your dates, use Check Availability.', btns: `<p class="btns">${book('Check Availability')}</p>` })}
<section class="rates sec" id="rates" data-river="98.5,2 98.500,20 98.500,60 98.500,101" data-river-m="97.500,0 97.500,101">
  <div class="wrap">
    <div class="cmp__head"><h2>Accommodation rates</h2><div class="seg" role="group" aria-label="Season" data-season hidden><button type="button" aria-pressed="true" data-s="off">Off-peak</button><button type="button" aria-pressed="false" data-s="peak">Peak</button></div></div>
    <table class="tbl tbl--rates" data-rates>
      <thead><tr><th scope="col">Accommodation</th><th scope="col">Sleeps</th><th scope="col" class="c-off">Off-peak</th><th scope="col" class="c-peak">Peak</th></tr></thead>
      <tbody>${RATES.map(r => `<tr><th scope="row">${r[0]}</th><td data-l="Sleeps"${r[1] === '–' ? ' class="na"' : ''}>${r[1]}</td><td class="c-off" data-l="Off-peak">$${r[2]}</td><td class="c-peak" data-l="Peak">$${r[3]}</td></tr>`).join('')}</tbody>
    </table>
    <div class="extras">
      <div><h3>Extra persons <span>(peak and off-peak)</span></h3>
        <table class="tbl tbl--x"><thead><tr><td></td><th scope="col">Adults <span class="nw">(16+)</span></th><th scope="col">Children <span class="nw">(3–15)</span></th></tr></thead><tbody><tr><th scope="row">Cabins</th><td>$30</td><td>$20</td></tr><tr><th scope="row">Sites</th><td>$25</td><td>$15</td></tr></tbody></table></div>
      <div><h3>Peak periods</h3><p>School holidays, Easter, Christmas, New Year, long weekends, and festivals and events in the area, including all local event dates. Peak rates and minimum bookings apply.</p></div>
      ${shot('mclean-beach-sunset', 'rates', { sizes: S + '34vw', cls: 'extras__p bend-br', reveal: true, caption: 'McLean Beach' })}
    </div>
  </div>
</section>
<section class="know" aria-label="Please note before you book"><div class="wrap know__in">
  <p>${icon('clock')}<span><b>No check-ins after 5:00 pm</b> unless arranged beforehand. Please notify the park.</span></p>
  <p>${icon('circle-alert')}<span><b>A $30 cancellation fee</b> applies to all bookings. Late cancellations forfeit the full amount: less than 14 days out in peak, less than 7 days off-peak.</span></p>
</div></section>
<section class="tc sec" data-river="98.500,0 98.500,50 98.500,101" data-river-m="97.500,0 97.500,101"><div class="wrap tc__in">
  <nav class="tc__nav" aria-label="Terms"><ul><li><a href="#terms">Booking terms</a></li><li><a href="#cancellations">Cancellations</a></li><li><a href="#check-in">Check-in &amp; check-out</a></li><li><a href="#pets">Pet rules</a></li><li><a href="#fires">Fire rules</a></li><li><a href="#park-rules">Park &amp; cabin rules</a></li></ul></nav>
  <div class="accordion acc acc--terms">${term('terms', 'Booking terms', 'terms', 1)}${term('cancellations', 'Cancellations', 'cancel', 1)}${term('check-in', 'Check-in &amp; check-out', 'times', 1)}${term('pets', 'Pet rules', 'pets', 1)}${term('fires', 'Fire rules', 'fires')}${term('park-rules', 'Park &amp; cabin rules', 'rules')}</div>
</div></section>
${faqs('rates', 'Rates and booking FAQs', '', ' data-river="98.5,0 2,.930s 1.8,60 2,102" data-river-m="97.500,0 97.500,101"')}
${reviewsShort(2)}
${findUs}
${enquiry}`,
});

/* ---------- ATTRACTIONS ---------- */
const places = rows => `<dl class="places">${rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`;
export const attractions = page({
  file: 'attractions.html', title: 'Things to Do in Deniliquin | Fishing, River & Festivals', crumb: 'Things to Do', faq: 'attractions', hero: 'bike-wide', og: 'water-ski-1600.jpg',
  desc: 'Fish for Murray cod, water-ski the Edward River, explore the Island Sanctuary and visit for the Deni Ute Muster. Stay riverside at McLean Beach.',
  body: `${pagehead({ photo: 'bike-wide', pos: '30% 50%', h1: 'Things to Do in Deniliquin', intro: 'Deniliquin sits on the edge of the outback with pleasant weather and plenty to see. Stay at McLean Beach and you’re on the Edward River, with town, the Island Sanctuary and the festival grounds all close by.' })}
<nav class="jump" aria-label="Things to do" data-jump><div class="wrap"><ul>${[['river', 'On the River'], ['fishing', 'Fishing'], ['nature', 'Nature'], ['tour-around', 'Tour Around'], ['wine-dine', 'Wine &amp; Dine'], ['festivals', 'Festivals']].map(([a, t]) => `<li><a href="#${a}">${t}</a></li>`).join('')}</ul></div></nav>
<section class="att att--river" id="river">
  <div class="att__full">${shot('water-ski', 'attractions', { sizes: '100vw', reveal: true })}</div>
  <div class="wrap att__rin">
    <div class="att__rt"><h2>Boating, <span class="nw">water-skiing</span> and kayaking on the Edward River</h2><p>Fish, boat and kayak along the tranquil Edward River. Launch at the McLean Beach boat ramp, a short distance from the park, for a day of water-skiing, or paddle the calm stretches at your own pace.</p><p class="btns">${book('Book Your River Getaway')}</p></div>
    ${shot('kayak', 'attractions', { sizes: S + '38vw', cls: 'att__r1' })}
    ${shot('paddleboard', 'attractions', { sizes: S + '28vw', cls: 'att__r2' })}
  </div>
</section>
<section class="att att--fish" id="fishing"><div class="wrap att__fish">
  ${pic('murray-cod', { sizes: S + '44vw', cls: 'bend-br', reveal: true })}
  <div><h2>Murray cod fishing in Deniliquin</h2><p>Try your luck catching the famous Murray cod. Fish from the river bank or take the boat out from McLean Beach. A NSW recreational fishing licence is required, and Murray cod have seasons and size limits, so check the current rules first: <a href="https://www.dpird.nsw.gov.au/fishing/recreational" target="_blank" rel="noopener">NSW DPI recreational fishing</a>.</p><p class="btns">${book('Book Your Fishing Trip')}</p></div>
</div></section>
<section class="att sec" id="nature" data-river="98.500,-2 98.500,50 98.500,101" data-river-m="97.500,0 97.500,101"><div class="wrap">
  <h2>Get close to nature</h2>
  <div class="att__nat">
    ${shot('island-sanctuary', 'attractions', { sizes: S + '56vw', cls: 'n1', reveal: true })}
    ${shot('river-walk', 'attractions', { sizes: S + '36vw', cls: 'n2' })}
    ${shot('duck-river', 'attractions', { sizes: S + '36vw', cls: 'n3' })}
    ${shot('bike-track', 'attractions', { sizes: S + '36vw', cls: 'n4' })}
    ${places([['Island Sanctuary', 'Walk the Island Sanctuary, home to over 100 species of birds'], ['Bushwalking', 'River walks along the Edward River from the park'], ['Bird and wildlife watching', 'Spot native birds and wildlife along the river'], ['Waring Gardens', 'Relax in Deniliquin’s gardens in town']])}
  </div>
</div></section>
<section class="att att--tour" id="tour-around"><div class="wrap att__tour">
  <div class="att__tourp">${shot('peppin-schoolroom', 'attractions', { sizes: S + '40vw', reveal: true })}</div>
  <div><h2>Tour around Deniliquin and the Murray region</h2>
  ${places([['Ute on a Pole', 'Deniliquin’s famous landmark and a must for photos'], ['Peppin Heritage Centre', 'Historic centre in the old Deniliquin schoolhouse'], ['Stevens Weir and Lawson Syphon', 'View the engineering of Stevens Weir and Lawson Syphon'], ['Ned Kelly country around Jerilderie', 'Explore Ned Kelly country around Jerilderie'], ['Historic river ports of Moama and Echuca', 'Drive to the historic river ports of Moama and Echuca'], ['Long Paddock', 'Follow the historic stock route']])}
  <p>More ideas: <a href="https://visitdeni.com.au/" target="_blank" rel="noopener">Visit Deni, official visitor information</a></p></div>
</div></section>
<section class="att att--wine sec" id="wine-dine" data-river="98.500,0 98.500,50 97,101" data-river-m="97.500,0 97.500,101"><div class="wrap att__wine"><h2>Wine and dine in Deni</h2><p class="lead">Visit local cafés and enjoy a meal at a country pub, all a short walk or drive from the park.</p></div></section>
<section class="fest" id="festivals"><div class="wrap">
  <h2>Festivals and events in Deniliquin</h2>
  <ul class="fest__list">
    <li><h3>Deni Ute Muster</h3><p>Deniliquin’s biggest festival, held on the October long weekend. <a href="https://www.deniutemuster.com.au/" target="_blank" rel="noopener">deniutemuster.com.au</a></p></li>
    <li><h3>Fishing Classic</h3><p>Deniliquin’s local fishing competition</p></li>
    <li><h3>Easter Tennis Tournament</h3><p>Annual tennis tournament at Easter</p></li>
  </ul>
  <div class="fest__foot"><p>Festival dates are peak periods with minimum bookings, and the park fills quickly. Book early.</p>${book('Book for Festival Dates')}</div>
</div></section>
${faqs('attractions', 'Things to do FAQs', '', ' data-river="98.5,0 2,.930s 1.8,60 2,102" data-river-m="97.500,0 97.500,101"')}
${reviewsShort(0)}
${findUs}
${enquiry}`,
});

/* ---------- CABINS 4 SALE ----------
   listing() is the reusable card: add an object to LISTINGS in data.mjs, or copy an <article class="lst"> block in the HTML. */
const listing = l => l.photos ? `<article class="lst lst--photo" id="${l.id}">
    <div class="lst__gal">${gallery(l.id, l.title, l.photos, '(max-width: 991px) 100vw, 60vw', l.first)}</div>
    <div class="lst__side"><h3>${l.title}</h3><p class="lst__price">${l.price}</p>
      <ul class="lst__facts">${l.facts.map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul>
      <p>${l.note}</p>
      <p class="btns"><a class="b b-solid" href="${PARK.tel}">${icon('phone')}Call 03 5881 2448</a><a class="b b-line" href="mailto:${PARK.email}?subject=${encodeURIComponent(l.title)}">${icon('mail')}Email the office</a></p></div>
    <div class="lst__feat"><h4>Everything included</h4><ul>${l.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
  </article>` : `<article class="lst lst--text" id="${l.id}">
    <h3>${l.title} <span>${l.type}</span></h3><p class="lst__price">${l.price}</p>
    <ul>${l.features.map(f => `<li>${f}</li>`).join('')}</ul>
    <p class="btns"><a class="b b-solid" href="${PARK.tel}">${icon('phone')}Call 03 5881 2448</a><a class="b b-line" href="mailto:${PARK.email}?subject=${encodeURIComponent(l.title)}">Email the office</a></p>
  </article>`;
export const cabins = page({
  file: 'cabins-4-sale.html', title: 'Cabins 4 Sale Deniliquin | Caravans & Annual Sites', crumb: 'Cabins 4 Sale', faq: 'cabins', hero: 'duck-wide', og: 'duck-wide-1600.jpg',
  desc: 'Own a holiday cabin or caravan on an annual site at McLean Beach Holiday Park in Deniliquin, near the Edward River and town. View current listings.',
  body: `${pagehead({ photo: 'duck-wide', pos: '70% 50%', h1: 'Deniliquin Cabins 4 Sale', intro: 'Welcome, new annual members. Make McLean Beach your home away from home, with your own holiday cabin or caravan by the Edward River, ready whenever you are.' })}
<section class="sale sec" data-river="98.5,2 98.500,12 98.500,60 98.500,101" data-river-m="97.500,0 97.500,101"><div class="wrap">
  <h2>Cabins and caravans for sale</h2>
  ${listing(LISTINGS[0])}
  <div class="lst__two">${LISTINGS.slice(1).map(listing).join('\n  ')}</div>
  <p class="sale__more"><a class="b b-solid" href="${PARK.tel}">Call the Office 03 5881 2448</a><a class="b b-line" href="#enquiry" data-type="Cabins 4 Sale">Enquire About a Listing</a></p>
</div></section>
<section class="own"><div class="wrap own__in">
  <h2>How annual sites work</h2>
  <div class="own__a"><h3>What does purchasing a cabin mean?</h3><ul class="terms">${['You own the structure: a caravan with annex, or a cabin.', 'You pay an annual fee to occupy the site for holiday use.', 'The agreement allows 24-hour access for 160 days a year, so you can come and go as you please.', 'The park is for holiday use only, with no permanent stays.'].map(x => `<li>${x}</li>`).join('')}</ul></div>
  <div class="own__b"><h3>Placing – Building your own dwelling</h3><p>McLean Beach Holiday Park has vacant sites available for placement or building of your own personal holiday dwelling. Contact reception on <a href="${PARK.tel}">03 5881 2448</a>.</p><p class="btns"><a class="b b-ghost" href="${URLS.map2024}" target="_blank" rel="noopener">${icon('map')}Download Park Map</a></p></div>
</div></section>
${faqs('cabins', 'Cabins 4 Sale FAQs', '', ' data-river="98.5,0 2,.930s 1.8,60 2,102" data-river-m="97.500,0 97.500,101"')}
${reviewsShort(2)}
${findUs}
${enquiry}`,
});

/* ---------- CONTACT ---------- */
export const contact = page({
  file: 'contact.html', title: 'Contact McLean Beach Holiday Park | 1 Butler St, Deniliquin', crumb: 'Contact', faq: 'contact', hero: 'river-bridge', og: 'river-bridge-1920.jpg',
  desc: 'Contact McLean Beach Holiday Park, 1 Butler Street, Deniliquin NSW 2710. Call 03 5881 2448 or email info@mcleanbeach.com.au. Reception open 7 days.',
  body: `${pagehead({ photo: 'river-bridge', scene: 'bridge', pos: '55% 50%', h1: 'Contact McLean Beach Holiday Park', intro: 'Questions about a booking, group stay or a cabin for sale? Call, email or send us a message.' })}
<section class="ways sec" data-river="98.5,2 98.500,30 98.500,102" data-river-m="97.500,0 97.500,101"><div class="wrap ways__in">
  <div class="ways__tel"><h2>Phone</h2><p><a href="${PARK.tel}">03 5881 2448</a></p></div>
  <div><h2>Email</h2><p><a href="mailto:${PARK.email}">${PARK.email}</a></p></div>
  <div><h2>Address</h2><p>${PARK.address}<br><a href="${URLS.google}" target="_blank" rel="noopener">Find us on Google Maps</a></p></div>
  <div><h2>Check-in and check-out</h2><p>2:00 pm / 10:00 am. No check-ins after 5:00 pm unless arranged beforehand.</p></div>
  <p class="btns"><a class="b b-solid" href="${PARK.tel}">${icon('phone')}Call 03 5881 2448</a><a class="b b-line" href="${URLS.directions}" target="_blank" rel="noopener">Get Directions</a>${book()}</p>
</div></section>
${enquiry}
${findUs}
${faqs('contact', 'Before you get in touch', '', ' data-river="2,4 1.800,70 2,102" data-river-m="97.500,2 97.500,50 97.500,101"')}
${reviewsShort(1)}`,
});
