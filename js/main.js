import { Collapse, Modal, Offcanvas } from '../assets/vendor/bootstrap-5.3.9.custom.min.js';
import { config } from './config.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const icon = n => `<svg class="ico" aria-hidden="true"><use href="assets/img/icons.svg#${n}"></use></svg>`;
const feature = (name, fn) => { try { fn(); } catch (e) { console.error(`[${name}]`, e); } };

/* Header, menus, current page */
feature('header', () => {
  const bar = $('.bar');
  const stuck = () => bar.classList.toggle('is-stuck', scrollY > 44);
  stuck(); addEventListener('scroll', stuck, { passive: true });

  const here = location.pathname.split('/').pop() || 'index.html';
  $$('.nav a, .menu__nav a, .foot__nav a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });

  const subs = $$('.sub-btn');
  const shut = keep => subs.forEach(b => b !== keep && b.setAttribute('aria-expanded', 'false'));
  subs.forEach(b => {
    b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') === 'true'; shut(); b.setAttribute('aria-expanded', String(!open)); });
    b.parentElement.addEventListener('focusout', e => { if (!b.parentElement.contains(e.relatedTarget)) b.setAttribute('aria-expanded', 'false'); });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') { const o = subs.find(b => b.getAttribute('aria-expanded') === 'true'); shut(); o?.focus(); } });
  document.addEventListener('click', e => { if (!e.target.closest('.has-sub')) shut(); });

  const menu = $('#menu');
  menu.addEventListener('click', e => { if (e.target.closest('a[href*="#"]')) Offcanvas.getInstance(menu)?.hide(); });
  $('[data-year]').textContent = new Date().getFullYear();
});

/* Hero photos: slide along by themselves, or when someone picks or swipes */
feature('hero photos', () => {
  const box = $('[data-hero]'), dots = $('.hero__dots'); if (!box) return;
  const b = $$('[aria-pressed]', dots), pause = $('.hero__pause', dots); let slides = [$('picture', box)], turn = 0, now = 0, shown = 0;
  const load = () => { const t = $('template', box); if (!t) return; const extra = [...t.content.children]; extra.forEach(p => p.classList.add('is-off')); t.replaceWith(...extra); slides = $$('picture', box); };
  const ready = i => { load(); const img = $('img', slides[i]); img.loading = 'eager'; return img.decode().catch(() => {}); };
  const show = async (i, way = i < now ? -1 : 1) => {
    if (i === now) return wait();
    const n = ++turn; now = i; b.forEach((x, k) => x.setAttribute('aria-pressed', String(k === i)));
    await ready(i); if (n !== turn) return;
    const last = shown; shown = i;
    slides.forEach((s, k) => { s.getAnimations().forEach(a => a.cancel()); s.classList.toggle('is-off', k !== i); });
    if (!calm.matches && last !== i) {
      const slide = { duration: 950, easing: 'cubic-bezier(.6,.02,.15,1)' };
      slides[i].animate({ transform: [`translateX(${way * 100}%)`, 'none'] }, slide);
      slides[last].animate({ transform: ['none', `translateX(${way * -100}%)`], visibility: ['visible', 'visible'] }, slide);
    }
    start();
  };
  // every 5 seconds; holds while it is off screen, in use, behind a pop-up or paused
  let timer, on = !calm.matches, seen = true;
  const busy = () => !seen || document.hidden || dots.matches(':hover') || !!$('.modal.show, .offcanvas.show') || !!box.closest('.hero__box').querySelector(':focus-visible');
  const wait = () => { clearTimeout(timer); if (on) timer = setTimeout(() => busy() ? wait() : show((now + 1) % b.length, 1), 5000); };
  const start = () => { if (on) ready((now + 1) % b.length); wait(); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(box);
  if (on) { document.readyState === 'complete' ? start() : addEventListener('load', start); }
  pause.hidden = calm.matches;
  pause.addEventListener('click', () => { on = !on; pause.classList.toggle('is-paused', !on); pause.setAttribute('aria-label', on ? 'Pause the photos' : 'Play the photos'); wait(); });
  calm.addEventListener('change', () => { on = !calm.matches; pause.hidden = calm.matches; wait(); });
  b.forEach((x, i) => x.addEventListener('click', () => show(i))); dots.hidden = false;
  // on phones: swipe the photo sideways
  const area = box.closest('.hero__box'); let from = null;
  area.addEventListener('touchstart', e => { from = e.touches.length === 1 && !e.target.closest('form') ? [e.touches[0].clientX, e.touches[0].clientY] : null; }, { passive: true });
  area.addEventListener('touchend', e => { if (!from) return; const t = e.changedTouches[0], x = t.clientX - from[0], y = t.clientY - from[1]; from = null; if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.5) show((now + (x < 0 ? 1 : b.length - 1)) % b.length, x < 0 ? 1 : -1); }, { passive: true });
});

/* Links to a closed accordion panel open it */
feature('accordion links', () => {
  const open = () => { const p = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)))?.querySelector(':scope > .accordion-collapse:not(.show)'); if (p) Collapse.getOrCreateInstance(p, { toggle: false }).show(); };
  addEventListener('hashchange', open); open();
  $$('.tc__nav a').forEach(a => a.addEventListener('click', () => setTimeout(open)));
});

/* Sticky jump menu */
feature('jump menu', () => {
  const nav = $('[data-jump]'); if (!nav) return;
  document.documentElement.classList.add('has-jump');
  const links = $$('a', nav); const list = $('ul', nav);
  const targets = links.map(a => document.getElementById(a.hash.slice(1)));
  let current = -1;
  const update = () => {
    const line = innerHeight * .4; let n = -1;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= line) n = i; });
    const past = targets[targets.length - 1]?.closest('section'); nav.classList.toggle('is-past', !!past && past.getBoundingClientRect().bottom < 150); // let go once its sections are over
    if (n === current) return; current = n;
    links.forEach((a, i) => i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if (n >= 0) list.scrollTo({ left: links[n].offsetLeft - list.clientWidth / 2 + links[n].offsetWidth / 2, behavior: calm.matches ? 'auto' : 'smooth' });
  };
  let t; addEventListener('scroll', () => { t ||= requestAnimationFrame(() => { t = 0; update(); }); }, { passive: true }); update();
});

/* Availability bar: same fields the live RMS widget sends (A, D as mm/dd/yyyy, AD, C) */
feature('availability', () => {
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const next = v => { const [y, m, d] = v.split('-').map(Number); return iso(new Date(y, m - 1, d + 1)); };
  const us = v => { const [y, m, d] = v.split('-'); return `${m}/${d}/${y}`; };
  $$('[data-bookbar]').forEach(f => {
    const i = $('[data-in]', f), o = $('[data-out]', f), err = $('.bookbar__err', f);
    f.action = config.BOOKING_RATES_URL;
    const today = iso(new Date()); i.min = today; o.min = next(today);
    const clear = () => { err.hidden = true;[i, o].forEach(x => x.removeAttribute('aria-invalid')); };
    i.addEventListener('change', () => { clear(); if (!i.value) return; o.min = next(i.value); if (o.value && o.value <= i.value) o.value = next(i.value); });
    o.addEventListener('change', clear);
    f.addEventListener('submit', e => {
      clear();
      const bad = !i.value ? [i, 'Choose a check-in date.'] : i.value < today ? [i, 'Choose a check-in date from today onwards.'] : !o.value ? [o, 'Choose a check-out date.'] : o.value <= i.value ? [o, 'Check-out needs to be after check-in.'] : null;
      if (bad) { e.preventDefault(); err.textContent = bad[1]; err.hidden = false; bad[0].setAttribute('aria-invalid', 'true'); bad[0].focus(); return; }
      f.elements.A.disabled = f.elements.D.disabled = false;
      f.elements.A.value = us(i.value); f.elements.D.value = us(o.value);
    });
  });
});

/* Enquiry form */
feature('enquiry form', () => {
  const f = $('[data-enquiry]'); if (!f) return;
  const msg = $('.form__msg', f), btn = $('button[type=submit]', f);
  const rules = {
    name: v => v.trim() ? '' : 'Enter your name.',
    phone: v => !v.trim() ? 'Enter your phone number.' : v.replace(/\D/g, '').length < 8 ? 'Enter a phone number with at least 8 digits.' : '',
    email: v => !v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.',
  };
  const check = n => {
    const el = f.elements[n], box = $(`#${el.id}-e`), text = rules[n](el.value);
    box.textContent = text; box.hidden = !text;
    if (text) { el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', box.id); } else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
    return !text;
  };
  Object.keys(rules).forEach(n => {
    f.elements[n].addEventListener('blur', () => f.elements[n].value && check(n));
    f.elements[n].addEventListener('input', () => f.elements[n].getAttribute('aria-invalid') && check(n));
  });
  const say = html => { msg.innerHTML = html; msg.hidden = false; msg.focus({ preventScroll: true }); msg.scrollIntoView({ block: 'nearest' }); };
  const mailto = () => {
    const v = n => f.elements[n].value.trim();
    return `mailto:${config.EMAIL}?subject=${encodeURIComponent(`${v('enquiry_type')} enquiry from ${v('name')}`)}&body=${encodeURIComponent(`${v('message')}\n\nDates: ${v('dates') || 'not given'}\nName: ${v('name')}\nPhone: ${v('phone')}\nEmail: ${v('email')}`)}`;
  };
  const contact = () => `Please call <a href="tel:0358812448">${config.PHONE}</a> or <a href="${mailto().replace(/"/g, '%22')}">email the office with your message filled in</a>.`;
  f.addEventListener('submit', async e => {
    e.preventDefault(); msg.hidden = true;
    const bad = Object.keys(rules).filter(n => !check(n));
    if (bad.length) { f.elements[bad[0]].focus(); return; }
    if (f.elements.website.value) { say(`<p><b>Your message has not been sent.</b></p><p>${contact()}</p>`); return; } // hidden field filled in: probably a bot
    if (!config.FORM_ENDPOINT) { say(`<p><b>Your message has not been sent.</b> Online enquiries aren’t switched on yet.</p><p>${contact()}</p>`); return; }
    btn.disabled = true; btn.textContent = 'Sending';
    try {
      const data = new FormData(f); data.delete('website');
      const r = await fetch(config.FORM_ENDPOINT, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error(r.status);
      f.reset(); say('<p><b>Thanks, your message has been sent.</b> The office will be in touch.</p>');
    } catch { say(`<p><b>Your message has not been sent.</b> Something went wrong on the way.</p><p>${contact()}</p>`); }
    btn.disabled = false; btn.textContent = 'Get in touch';
  });
  // Buttons elsewhere on the page can start an enquiry
  $$('[data-ask],[data-type]').forEach(a => a.addEventListener('click', () => {
    if (a.dataset.type) f.elements.enquiry_type.value = a.dataset.type;
    if (a.dataset.ask && !f.elements.message.value) f.elements.message.value = `I have a question about the ${a.dataset.ask}: `;
    setTimeout(() => f.elements.name.focus({ preventScroll: true }), calm.matches ? 0 : 500);
  }));
});

/* Swipeable photo strips */
const slider = (list, onChange) => {
  const n = list.children.length; let at = 0;
  const go = (i, smooth = true) => { at = (i + n) % n; list.scrollTo({ left: at * list.clientWidth, behavior: smooth && !calm.matches ? 'smooth' : 'auto' }); onChange?.(at); };
  let t; list.addEventListener('scroll', () => { clearTimeout(t); t = setTimeout(() => { const i = Math.round(list.scrollLeft / list.clientWidth); if (i !== at) { at = i; onChange?.(at); } }, 90); }, { passive: true });
  return { go, next: () => go(at + 1), prev: () => go(at - 1), get at() { return at; } };
};
feature('galleries', () => {
  $$('[data-gallery]').forEach(g => {
    const track = $('.gal__track', g), ui = $('.gal__ui', g), count = $('.gal__count b', g), thumbs = $('.gal__thumbs', g);
    [...track.children].forEach((li, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1;
      const src = $('source', li).srcset.split(' ')[0]; b.innerHTML = `<img src="${src}" alt="" loading="lazy" width="96" height="96">`;
      b.addEventListener('click', () => s.go(i)); thumbs.append(b);
    });
    const mark = i => { count.textContent = i + 1; [...thumbs.children].forEach((b, k) => b.classList.toggle('on', k === i)); };
    const s = slider(track, mark); ui.hidden = false; mark(0);
    const place = () => ui.style.setProperty('--th', `${thumbs.offsetHeight ? thumbs.offsetHeight + 8 : 0}px`); new ResizeObserver(place).observe(thumbs); place();
    $('[data-prev]', g).addEventListener('click', s.prev); $('[data-next]', g).addEventListener('click', s.next);
    g.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); s.next(); } if (e.key === 'ArrowLeft') { e.preventDefault(); s.prev(); } });
    const first = +g.dataset.start; if (first) requestAnimationFrame(() => s.go(first, false));
  });
  $$('[data-mini]').forEach(m => {
    const list = $('ul', m), dots = document.createElement('span'); dots.className = 'stay__dots'; dots.setAttribute('aria-hidden', 'true');
    dots.append(...[...list.children].map((_, i) => { const d = document.createElement('i'); d.classList.toggle('on', !i); return d; })); m.append(dots);
    const s = slider(list, i => [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i))); if (matchMedia('(hover: none)').matches) list.tabIndex = 0; // swipeable, so reachable by keyboard too
    $$('button', m).forEach(b => { b.hidden = false; b.addEventListener('click', () => 'next' in b.dataset ? s.next() : s.prev()); });
  });
});

/* Lightbox and video: focus goes back to whatever opened them */
const returnFocus = box => { let from; box.addEventListener('show.bs.modal', e => { from = e.relatedTarget; }); box.addEventListener('hidden.bs.modal', () => from?.focus({ preventScroll: true })); };
feature('lightbox', () => {
  const box = $('#lightbox'); returnFocus(box); const modal = new Modal(box); const img = document.createElement('img'), cap = $('.lb__cap', box), num = $('.lb__n', box);
  $('.lb__fig', box).prepend(img);
  let set = [], at = 0;
  const show = i => { at = (i + set.length) % set.length; const a = set[at]; img.src = a.href; img.alt = $('img', a).alt; cap.textContent = a.dataset.caption; num.textContent = `${at + 1} of ${set.length}`; };
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-lightbox]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault(); set = $$(`[data-lightbox="${a.dataset.lightbox}"]`); show(set.indexOf(a)); $$('.lb__nav', box).forEach(b => b.hidden = set.length < 2); modal.show(a);
  });
  $$('[data-lb]', box).forEach(b => b.addEventListener('click', () => show(at + +b.dataset.lb)));
  box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(at + 1); if (e.key === 'ArrowLeft') show(at - 1); });
  let x = null; box.addEventListener('pointerdown', e => x = e.clientX); box.addEventListener('pointerup', e => { if (x !== null && Math.abs(e.clientX - x) > 45) show(at + (e.clientX < x ? 1 : -1)); x = null; });
  box.addEventListener('hidden.bs.modal', () => img.removeAttribute('src'));
});

/* Video: YouTube loads only after a click */
feature('video', () => {
  const player = id => `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="McLean Beach Holiday Park video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
  const box = $('#video'); returnFocus(box); const modal = new Modal(box);
  $$('[data-video]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $('.vid__box', box).innerHTML = player(a.dataset.video); modal.show(a); }));
  box.addEventListener('hidden.bs.modal', () => { $('.vid__box', box).innerHTML = ''; });
  $$('[data-embed]').forEach(v => v.addEventListener('click', e => { if (v.classList.contains('is-playing')) return; e.preventDefault(); v.classList.add('is-playing'); v.innerHTML = player(v.dataset.embed); }));
});

/* Facebook feed: loads only when asked for */
feature('facebook', () => {
  const b = $('[data-fb-load]'); if (!b) return; b.hidden = false;
  b.addEventListener('click', () => {
    const box = $('.paddle__feed'); box.hidden = false; b.hidden = true;
    box.innerHTML = `<iframe src="https://www.facebook.com/plugins/page.php?href=${encodeURIComponent(config.FACEBOOK_PAGE)}&tabs=timeline&width=340&height=500&small_header=true&adapt_container_width=true" title="McLean Beach Holiday Park on Facebook" allow="encrypted-media"></iframe>`;
  });
});

/* Compare filter and season switch */
const press = (group, btn) => $$('button', group).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
feature('filters', () => {
  const g = $('[data-filter]');
  if (g) { g.hidden = false; const rows = $$(g.dataset.filter); g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(g, b); rows.forEach(r => r.hidden = b.dataset.f !== 'All' && r.dataset.g !== b.dataset.f); }); }
  const s = $('[data-season]');
  if (s) { s.hidden = false; const t = $('[data-rates]'); t.dataset.on = 'off'; s.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; press(s, b); t.dataset.on = b.dataset.s; }); }
});

window.__mb = true;

/* Park map pop-up: its code loads on the first click. Without it the links open the PDF. */
document.addEventListener('click', e => {
  const a = e.target.closest('[data-map]'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault(); const menu = Offcanvas.getInstance($('#menu')); if (menu && $('#menu').classList.contains('show')) menu.hide();
  import('./map.js').then(m => m.openMap(a.dataset.map, a.closest('#menu') ? $('.bar__menu') : a)).catch(e => { console.error('[Park map]', e); location.href = a.href; });
});
// Links ending in #park-map or #park-3d open it straight away
if (/^#park-(map|3d)$/.test(location.hash)) import('./map.js').then(m => m.openMap(location.hash === '#park-3d' ? '3d' : 'map', $('[data-map]')));
