// Park map pop-up: printed map, 3D park and Google's satellite view
import { Modal } from '../assets/vendor/bootstrap-5.3.9.custom.min.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NOTE = { map: 'Drag to move. Scroll or pinch to zoom.', '3d': 'Drag to move, scroll or pinch to zoom, right-drag or twist with two fingers to turn. Built from the park map. Trees, vans and building details are for illustration.', sat: 'Satellite view by Google.' };

/* Printed map: drag, wheel, pinch, double tap and keys */
function sheet(el) {
  const img = $('img', el); let s = 1, x = 0, y = 0, fit = 1; const pts = new Map(); let pinch = 0, tap = 0;
  const clamp = () => { const w = img.width * s, h = img.height * s, W = el.clientWidth, H = el.clientHeight; x = w <= W ? (W - w) / 2 : Math.min(0, Math.max(W - w, x)); y = h <= H ? (H - h) / 2 : Math.min(0, Math.max(H - h, y)); };
  const put = () => { clamp(); img.style.transform = `translate(${x}px,${y}px) scale(${s})`; };
  const zoom = (k, cx = el.clientWidth / 2, cy = el.clientHeight / 2) => { const n = Math.min(1.6, Math.max(fit, s * k)); x = cx - (cx - x) * n / s; y = cy - (cy - y) * n / s; s = n; put(); };
  const reset = () => { if (!el.clientWidth) return; fit = Math.min(el.clientWidth / img.width, el.clientHeight / img.height); s = innerWidth < 768 ? el.clientWidth / img.width : fit; x = y = 0; put(); };
  const pos = e => { const b = el.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  el.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-Math.max(-160, Math.min(160, e.deltaY)) * .0022), ...pos(e)); }, { passive: false });
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); pts.set(e.pointerId, pos(e)); pinch = 0; el.classList.add('is-drag'); if (pts.size === 1) { const n = performance.now(); if (n - tap < 280) zoom(2, ...pos(e)); tap = n; } });
  el.addEventListener('pointermove', e => {
    const old = pts.get(e.pointerId); if (!old) return; const p = pos(e); pts.set(e.pointerId, p); if (Math.hypot(p[0] - old[0], p[1] - old[1]) > 3) tap = 0;
    if (pts.size === 1) { x += p[0] - old[0]; y += p[1] - old[1]; put(); return; }
    const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (pinch) zoom(d / pinch, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); pinch = d;
  });
  const up = e => { pts.delete(e.pointerId); pinch = 0; if (!pts.size) el.classList.remove('is-drag'); }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  el.addEventListener('keydown', e => { const m = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }[e.key]; if (m) { x += m[0]; y += m[1]; put(); } else if (e.key === '+' || e.key === '=') zoom(1.35); else if (e.key === '-') zoom(1 / 1.35); else return; e.preventDefault(); });
  new ResizeObserver(reset).observe(el); img.addEventListener('load', reset);
  return { in: () => zoom(1.5), out: () => zoom(1 / 1.5), reset };
}

const box = $('#park-map'), modal = Modal.getOrCreateInstance(box), tabs = $$('[role=tab]', box), stage3d = $('[data-park3d]', box), note = $('[data-note]', box);
const flat = sheet($('.pm__sheet', box)); let park = null, loading = null, view = 'map', from = null, open = false;
const load = el => { if (el.dataset.src) { el.src = el.dataset.src; delete el.dataset.src; } };

const start3d = () => loading ||= import('./park3d.js').then(m => m.initPark(stage3d, { calm, small: innerWidth < 768 || matchMedia('(pointer: coarse)').matches })).then(p => { park = p; box.park = p; $('.p3__wait', box).hidden = true; sync(); }).catch(e => {
  if (e.message !== 'No WebGL') console.error('[3D park]', e);
  stage3d.classList.add('is-off'); $('.p3__wait', box).textContent = 'The 3D park can’t run on this device, so here is a picture of it. The Map tab has every site number.'; $$('.pm__zoom [data-z]', box).forEach(b => { if (view === '3d') b.hidden = true; });
});
const sync = () => { park?.play(open && view === '3d'); $$('.pm__zoom [data-z]', box).forEach(b => b.hidden = view === 'sat' || (view === '3d' && !park) || (view === 'map' && /left|right/.test(b.dataset.z))); };
const setView = v => {
  view = v; box.dataset.view = v; note.textContent = NOTE[v];
  tabs.forEach(t => { const on = t.dataset.view === v; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; $('#' + t.getAttribute('aria-controls')).hidden = !on; });
  if (v === 'map') load($('.pm__sheet img', box));
  if (v === '3d') { load($('.p3__still', box)); if (open) start3d(); }
  if (v === 'sat' && !$('#pm-sat iframe')) $('#pm-sat').innerHTML = '<iframe src="https://www.google.com/maps?q=McLean+Beach+Holiday+Park,+1+Butler+Street,+Deniliquin+NSW+2710&t=k&z=17&output=embed" title="Google satellite view of McLean Beach Holiday Park" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
  sync();
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => setView(t.dataset.view));
  t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); setView(n.dataset.view); });
});
$('.pm__zoom', box).addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (b) (view === '3d' ? park : flat)?.[b.dataset.z]?.(); });
$('.p3__go', box).addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) park?.visit(b.dataset.go); });
$('.p3__find', box).addEventListener('submit', e => { e.preventDefault(); const i = $('input', e.target), out = $('p', e.target), r = park?.lookUp(i.value); out.textContent = !i.value.trim() ? 'Type a site number.' : r?.ok ? `Showing ${r.name}.` : `No site ${i.value.trim()} on the map. Check the number on your booking.`; });
$('.p3__stage', box).tabIndex = 0; $('.p3__stage', box).setAttribute('role', 'group'); $('.p3__stage', box).setAttribute('aria-label', '3D park. Arrow keys move, plus and minus zoom, comma and full stop turn.');
$('.p3__stage', box).addEventListener('keydown', e => { if (!park) return; const k = e.key, f = { ArrowLeft: () => park.shift(-1, 0), ArrowRight: () => park.shift(1, 0), ArrowUp: () => park.shift(0, -1), ArrowDown: () => park.shift(0, 1), '+': park.in, '=': park.in, '-': park.out, ',': park.left, '.': park.right }[k]; if (f) { e.preventDefault(); f(); } });
box.addEventListener('shown.bs.modal', () => { open = true; if (view === '3d') start3d(); sync(); });
box.addEventListener('hidden.bs.modal', () => { open = false; sync(); from?.focus({ preventScroll: true }); });
box.addEventListener('click', e => { if (e.target.closest('.p3__card a')) modal.hide(); });

export const openMap = (v, el) => { from = el; setView(v === '3d' ? '3d' : 'map'); modal.show(el); };
