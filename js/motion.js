// The river line, photo reveals, parallax and the one pinned scene.
const NS = 'http://www.w3.org/2000/svg';

/* One line that leads from section to section. Waypoints live in the HTML as
   data-river="x,y x,y" in percent of each section (data-river-m below 992px).
   y can also be ".4s": that share of the section padding, so crossings always sit in
   empty space. A negative value counts up from the bottom of the section. */
function river() {
  const main = document.querySelector('main');
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'riverline'); svg.setAttribute('aria-hidden', 'true');
  main.prepend(svg);
  let runs = [];
  // Smooth meanders: x is a monotone cubic function of y, so the line never loops or overshoots
  const curve = p => {
    const n = p.length, s = [], m = [];
    for (let i = 0; i < n - 1; i++) s.push((p[i + 1].x - p[i].x) / (p[i + 1].y - p[i].y));
    for (let i = 0; i < n; i++) {
      if (!i || i === n - 1) { m.push(0); continue; }
      const a = s[i - 1], b = s[i];
      m.push(a * b <= 0 ? 0 : Math.sign(a) * Math.min(Math.abs(a), Math.abs(b), Math.abs((a + b) / 2)));
    }
    let d = `M${p[0].x} ${p[0].y}`;
    for (let i = 0; i < n - 1; i++) {
      const a = p[i], b = p[i + 1], h = (b.y - a.y) / 3, k = Math.abs(b.x - a.x) > 200 ? 1.55 : 1; // k rounds the big bends
      d += `C${(a.x + m[i] * h).toFixed(1)} ${(a.y + h * k).toFixed(1)} ${(b.x - m[i + 1] * h).toFixed(1)} ${(b.y - h * k).toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
    }
    return d;
  };
  const build = () => {
    const small = innerWidth < 992, W = main.clientWidth, top = main.getBoundingClientRect().top;
    const sp = parseFloat(getComputedStyle(main.querySelector('.find')).paddingTop) || 120;
    const groups = []; let g = null;
    for (const el of main.children) {
      if (el === svg) continue;
      const raw = (small && el.dataset?.riverM) || el.dataset?.river;
      if (!raw) { g = null; continue; }
      if (!g) groups.push(g = []);
      const r = el.getBoundingClientRect();
      raw.trim().split(/\s+/).forEach(s => { const [x, y] = s.split(','), n = parseFloat(y); const off = y.endsWith('s') ? (n < 0 ? r.height : 0) + n * sp : n / 100 * r.height; const q = { x: +x / 100 * W, y: r.top - top + off }, z = g[g.length - 1]; if (!z || q.y > z.y + 6) g.push(q); });
    }
    svg.replaceChildren(); svg.setAttribute('viewBox', `0 0 ${W} ${main.clientHeight}`); svg.setAttribute('preserveAspectRatio', 'none');
    runs = groups.map(points => {
      const path = document.createElementNS(NS, 'path'); path.setAttribute('d', curve(points)); if (small) path.style.strokeWidth = 3; svg.append(path);
      const len = path.getTotalLength(), n = Math.max(60, Math.round(len / 40)), ys = []; let max = -1;
      for (let i = 0; i <= n; i++) { max = Math.max(max, path.getPointAtLength(len * i / n).y); ys.push(max); }
      path.style.strokeDasharray = `${len} ${len}`;
      return { path, len, n, ys };
    });
  };
  const draw = y => runs.forEach(r => { let lo = 0, hi = r.n; while (lo < hi) { const m = (lo + hi + 1) >> 1; r.ys[m] <= y ? lo = m : hi = m - 1; } const f = y < r.ys[0] ? 0 : lo / r.n; r.path.style.strokeDashoffset = r.len * (1 - f); });
  return { build, draw, main };
}

export async function initMotion({ calm }) {
  if (document.fonts?.ready) await document.fonts.ready;
  const line = river(); line.build();
  if (calm) { line.draw(Infinity); let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { line.build(); line.draw(Infinity); }, 150); }).observe(line.main); return; }

  const { gsap, ScrollTrigger } = await import('../assets/vendor/gsap-3.15.1.min.js');
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });

  // Pinned scene: the stays drift past like boats while the river line fills
  gsap.matchMedia().add('(min-width: 1200px) and (min-height: 700px) and (hover: hover)', () => {
    const sec = document.querySelector('[data-stays]'); if (!sec) return;
    const pin = sec.querySelector('.stays__pin'), track = sec.querySelector('.stays__track'), wave = sec.querySelector('.stays__line .b');
    sec.classList.add('is-pinned');
    sec.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
    const dist = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: pin, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .4, invalidateOnRefresh: true, anticipatePin: 1 } });
    tl.to(track, { x: () => -dist() }, 0).to(wave, { strokeDashoffset: 0 }, 0);
    const focus = e => { // keyboard users: bring the focused card in to view
      const card = e.target.closest('.stay'); if (!card || !e.target.matches(':focus-visible')) return;
      pin.scrollLeft = 0; const st = tl.scrollTrigger;
      const x = Math.min(dist(), Math.max(0, card.offsetLeft - innerWidth * .3)); scrollTo({ top: st.start + x, behavior: 'instant' });
    };
    track.addEventListener('focusin', focus);
    return () => { sec.classList.remove('is-pinned'); track.removeEventListener('focusin', focus); gsap.set([track, wave], { clearProps: 'all' }); };
  });

  // Photo reveals: only photos still below the screen are ever clipped
  document.querySelectorAll('[data-reveal]').forEach(p => {
    if (p.getBoundingClientRect().top < innerHeight) return;
    const st = { trigger: p, start: 'top 86%', once: true };
    gsap.fromTo(p, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut', scrollTrigger: st, clearProps: 'clipPath' });
    gsap.fromTo(p.querySelector('img'), { scale: 1.14 }, { scale: 1, duration: 1.5, ease: 'power2.out', scrollTrigger: st, clearProps: 'transform' });
  });

  document.querySelectorAll('[data-parallax]').forEach(p => {
    const top = p.classList.contains('ph__photo');
    gsap.to(p.querySelector('img'), { yPercent: -10.5, ease: 'none', scrollTrigger: { trigger: p, start: top ? 'top top' : 'top bottom', end: 'bottom top', scrub: true } });
  });

  // River line follows the scroll
  const pos = { y: 0 };
  const paint = () => line.draw(pos.y);
  const to = gsap.quickTo(pos, 'y', { duration: .6, ease: 'power2.out', onUpdate: paint });
  const base = () => line.main.getBoundingClientRect().top;
  const target = () => scrollY < 30 ? 0 : innerHeight * .82 - base(); // no stray start before the first scroll
  const rebuild = () => { line.build(); paint(); to(target()); };
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => to(target()) });
  ScrollTrigger.addEventListener('refresh', rebuild);
  let h = 0, t; new ResizeObserver(() => { if (Math.abs(line.main.clientHeight - h) < 4) return; h = line.main.clientHeight; clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 180); }).observe(line.main);
  ScrollTrigger.refresh();

  // The pinned scene adds height, so honour a #link again once it exists
  if (location.hash.length > 1 && scrollY > 0) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}
