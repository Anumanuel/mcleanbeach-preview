// Living river: the real photo, with only the water moving.
// A mask image marks the water (white). People, sand, trees and sky are black, so they never move.
import { WebGLRenderer, Scene, OrthographicCamera, PlaneGeometry, Mesh, ShaderMaterial, TextureLoader, Vector2, Vector4, LinearFilter, NoColorSpace, LinearSRGBColorSpace } from '../assets/vendor/three-0.188.0.min.js';

const SCENES = {
  // phone: a taller cut of the same photo. crop = where it starts and how wide it is, as shares of the full photo
  home: { mask: 'assets/img/river-sunburst-mask.webp', waterline: .523, sun: .588, power: 1, phone: { test: /-phone\./, mask: 'assets/img/river-sunburst-mask-phone.webp', crop: [842 / 1920, 700 / 1920] } },
  bridge: { mask: 'assets/img/river-bridge-mask.webp', waterline: .5, sun: .6, power: .5 }, // quieter version for inner pages
};
const RIPPLES = 6;

const vertexShader = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const fragmentShader = /* glsl */`
precision highp float;
varying vec2 vUv;
uniform sampler2D uPhoto, uMask;
uniform vec2 uRes, uImg, uFocus, uCrop;
uniform float uTime, uPower, uWater, uSun;
uniform vec4 uRip[${RIPPLES}];

vec2 hash(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return -1. + 2. * fract(sin(p) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p), u = f*f*(3.-2.*f);
  return mix(mix(dot(hash(i), f), dot(hash(i+vec2(1,0)), f-vec2(1,0)), u.x), mix(dot(hash(i+vec2(0,1)), f-vec2(0,1)), dot(hash(i+vec2(1,1)), f-vec2(1,1)), u.x), u.y); }

void main(){
  // same maths as CSS object-fit: cover + object-position, so photo and canvas line up exactly
  float k = max(uRes.x / uImg.x, uRes.y / uImg.y);
  vec2 span = uRes / (uImg * k);
  vec2 uv = (1. - span) * vec2(uFocus.x, 1. - uFocus.y) + vUv * span;
  vec2 p = vec2(uCrop.x + uv.x * uCrop.y, 1. - uv.y);        // position in the full photo
  float m = texture2D(uMask, uv).r;
  if (m < .004) { gl_FragColor = vec4(texture2D(uPhoto, uv).rgb, 1.); return; }

  float aspect = uImg.x / uImg.y / uCrop.y;
  float d = clamp((p.y - uWater) / (1. - uWater), 0., 1.);   // 0 at the far bank, 1 at our feet
  float z = 1. / (d + .09);                                  // perspective: ripples shrink with distance
  vec2 w = vec2((p.x - .5) * aspect * z, z * 1.7);
  float t = uTime;

  float a = noise(w * vec2(2.1, 5.) + vec2(t * .16, t * .52));
  float b = noise(w * vec2(4.6, 11.) + vec2(-t * .22, t * .78));
  float c = noise(w * vec2(1.1, 2.4) + vec2(t * .1, -t * .2));
  float amp = mix(.0009, .0072, d) * uPower;
  vec2 off = vec2(a * .55 + b * .4 + c * .5, a + b * .6) * amp;

  float crest = 0.;
  for (int i = 0; i < ${RIPPLES}; i++) {
    vec4 r = uRip[i]; if (r.w <= 0.) continue;
    float s = mix(.35, 1., d);
    vec2 q = vec2((p.x - r.x) * aspect, (p.y - r.y) * 2.7) / s;
    float l = length(q) + 1e-4, ring = l - r.z * .17;
    float g = exp(-ring * ring * 900.) * sin(ring * 120.) * exp(-r.z * 1.5) * r.w;
    off += q / l * vec2(1., .5) * g * .0062; crest += g;
  }

  off.x /= uCrop.y; off *= m; off *= texture2D(uMask, uv + off).r;             // never pull in pixels from people or the bank
  vec3 col = texture2D(uPhoto, uv + off).rgb;

  // soft sun glints, strongest in the sun's own path
  float lum = dot(col, vec3(.3, .59, .11));
  float path = exp(-pow((p.x - uSun) / (.025 + .11 * d), 2.));
  float gl = smoothstep(.2, .55, noise(w * vec2(9., 20.) + vec2(t * .5, t * 1.5)) + noise(w * vec2(5., 26.) - vec2(t * .4, -t)) * .6);
  col += vec3(1., .95, .84) * gl * m * uPower * (path * .42 + .07) * smoothstep(.12, .75, lum + path * .3) * smoothstep(0., .07, d);
  col += vec3(.7, .88, 1.) * max(crest, 0.) * .05 * m;
  gl_FragColor = vec4(col, 1.);
}`;

export async function initRiver(el) {
  if (!document.createElement('canvas').getContext('webgl2')) return; // no WebGL: the photo stays as it is
  const cfg = SCENES[el.dataset.scene], img = el.querySelector('img');
  const phone = matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'low-power' });
  renderer.outputColorSpace = LinearSRGBColorSpace; // photo goes straight through, no colour change
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, phone ? 1.5 : 2));

  const load = src => new TextureLoader().loadAsync(src).then(t => { t.colorSpace = NoColorSpace; t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; return t; });
  const pick = () => { const src = img.currentSrc || img.src, cut = cfg.phone?.test.test(src) ? cfg.phone : null; return Promise.all([load(src), load((cut || cfg).mask), cut ? cut.crop : [0, 1]]); };
  const [photo, mask, crop] = await pick();
  const u = {
    uPhoto: { value: photo }, uMask: { value: mask }, uRes: { value: new Vector2(1, 1) }, uImg: { value: new Vector2(photo.image.width, photo.image.height) }, uFocus: { value: new Vector2(.5, .5) }, uCrop: { value: new Vector2(...crop) },
    uTime: { value: 0 }, uPower: { value: 0 }, uWater: { value: cfg.waterline }, uSun: { value: cfg.sun }, uRip: { value: Array.from({ length: RIPPLES }, () => new Vector4()) },
  };
  const scene = new Scene(), cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const mesh = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: u, vertexShader, fragmentShader, depthTest: false })); mesh.frustumCulled = false; scene.add(mesh);
  img.closest('picture').after(canvas);

  const fit = () => {
    const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); u.uRes.value.set(w, h);
    const [x, y] = getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100); u.uFocus.value.set(x, y);
  };
  new ResizeObserver(fit).observe(el); fit();
  // turning a tablet or resizing can swap the photo file: follow it
  img.addEventListener('load', async () => { const [a, b, c] = await pick(); u.uPhoto.value.dispose(); u.uMask.value.dispose(); u.uPhoto.value = a; u.uMask.value = b; u.uCrop.value.set(...c); u.uImg.value.set(a.image.width, a.image.height); fit(); });

  // a small ripple where the pointer or finger moves
  let turn = 0, last = 0, lx = 0, ly = 0;
  const area = el.closest('section');
  area.addEventListener('pointermove', e => {
    const now = performance.now(), r = el.getBoundingClientRect();
    if (now - last < 130 || Math.hypot(e.clientX - lx, e.clientY - ly) < 26) return;
    const { x: iw, y: ih } = u.uImg.value, k = Math.max(r.width / iw, r.height / ih), sx = r.width / (iw * k), sy = r.height / (ih * k), f = u.uFocus.value;
    const x = (1 - sx) * f.x + (e.clientX - r.left) / r.width * sx, y = (1 - sy) * f.y + (e.clientY - r.top) / r.height * sy;
    if (y < cfg.waterline) return;
    const { x: from, y: wide } = u.uCrop.value;
    last = now; lx = e.clientX; ly = e.clientY; u.uRip.value[turn].set(from + x * wide, y, 0, 1); turn = (turn + 1) % RIPPLES;
  }, { passive: true });

  // draw only while on screen and the tab is visible
  let seen = true, raf = 0, prev = 0;
  const frame = now => {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - prev) / 1000 || 0); prev = now;
    u.uTime.value += dt; u.uPower.value += (cfg.power - u.uPower.value) * Math.min(1, dt * 1.4);
    for (const r of u.uRip.value) if (r.w > 0) { r.z += dt; if (r.z > 3.2) r.w = 0; }
    renderer.render(scene, cam);
  };
  const sync = () => { const on = seen && !document.hidden; if (on && !raf) { prev = performance.now(); raf = requestAnimationFrame(frame); } if (!on && raf) { cancelAnimationFrame(raf); raf = 0; } el.dataset.running = on; };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }).observe(el);
  document.addEventListener('visibilitychange', sync);
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); seen = false; sync(); el.classList.remove('is-live'); canvas.remove(); });

  renderer.render(scene, cam); el.classList.add('is-live'); sync();
}
