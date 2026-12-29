// The 3D park. The model is built in Blender from the printed park map (see NOTES.md).
// Loaded by map.js the first time someone opens the 3D view.
import * as T from '../assets/vendor/three-0.188.0.park.min.js';

const A = 'assets/park/', I = 'assets/img/';
// Places people can tap. at: x, height, z in metres. from: camera offset. main: always labelled
const PLACES = {
  reception: { t: 'Reception and kiosk', at: [98.8, 8, 147], from: [-26, 30, 62], main: 1, img: 'reception-480.webp', p: 'Monday to Friday 8:30 am – 5:00 pm. Saturday and Sunday 9:00 am – 4:00 pm.', a: ['contact.html', 'Contact reception'] },
  glamping: { t: 'Glamping tents', at: [-40.6, 7, 196], from: [16, 24, 52], main: 1, img: 'glamping-tent-480.webp', p: 'Riverview Glamping Tents, marked GT 1 and GT 2. Sleeps up to 4.', a: ['accommodation.html#glamping', 'See the tents'] },
  villas: { t: 'Riverview villas', at: [46.5, 7, -212.2], from: [-52, 34, 14], main: 1, img: 'villa-balcony-480.webp', p: 'V 1 and V 2, with balconies over the Edward River.', a: ['accommodation.html#villas', 'See the villas'] },
  'cabins-w': { t: 'Cabins 1 to 4', at: [-89.6, 7, 128.8], from: [30, 36, 58], main: 1, p: 'Self-contained cabins around Wakool Loop, near the river.', a: ['accommodation.html#cabins', 'Compare cabins'] },
  'cabins-e': { t: 'Cabins 5 to 9', at: [106.4, 7, 91], from: [-34, 36, 56], main: 1, p: 'Self-contained cabins near the playground and camp kitchen.', a: ['accommodation.html#cabins', 'Compare cabins'] },
  'cabins-r': { t: 'Cabins 10 and 11', at: [63, 7, -226.2], from: [-46, 32, 22], main: 1, p: 'Self-contained cabins by the gate to the river walk.', a: ['accommodation.html#cabins', 'Compare cabins'] },
  play: { t: 'Playground', at: [103.6, 8, 133.8], from: [-30, 26, -34], main: 1, img: 'playground-480.webp', p: 'Shaded playground and the giant jumping pillow, beside the kiosk.', a: ['facilities.html', 'See all facilities'] },
  kitchen: { t: 'Camp kitchen', at: [83.4, 6, 121.2], from: [-24, 20, 34], main: 1, p: 'For all guests. The park also has free BBQs and a pizza oven.', a: ['facilities.html', 'See all facilities'] },
  camp: { t: 'Camp sites', at: [13.4, 4, 179.2], from: [0, 48, 76], main: 1, img: 'sites-tents-480.webp', p: 'Powered (CP) and unpowered (UP, UnP) sites around Island Sanctuary Lane.', a: ['accommodation.html#sites', 'See sites and prices'] },
  ramp: { t: 'Boat ramp', at: [74.2, 5, 211.4], from: [-30, 26, 52], main: 1, img: 'beach-boats-480.webp', p: 'On the Edward River, a short distance from McLean Beach.', a: ['attractions.html#river', 'On the river'] },
  b1: { t: 'Amenities block 1', at: [50.4, 5, 136.6], from: [-20, 24, 40], p: 'Toilets, showers and a family room.' },
  b2: { t: 'Amenities block 2', at: [-34.4, 5, 14], from: [10, 24, 40], p: 'Toilets, showers and a family room.' },
  b3: { t: 'Amenities block 3', at: [69.4, 5, -19.9], from: [0, 24, 42], p: 'Toilets, showers and a laundry.' },
  b4: { t: 'Amenities block 4', at: [48.2, 5, -165.8], from: [0, 24, 42], p: 'Toilets, showers and a laundry.' },
  school: { t: 'School House', at: [-27.7, 7, -9.2], from: [-30, 26, 34], p: 'Marked School House on the park map.' },
  dump: { t: 'Dump point', at: [69.7, 3, 133.6], from: [-14, 18, 30], p: 'Next to amenities block 1.' },
  gate: { t: 'Gate to the river walk', at: [81.2, 4, -229], from: [-30, 26, 34], p: 'Exit gate at the top of the park.' },
  e1: { t: 'Evacuation point', at: [48.7, 3, -181.4], from: [0, 34, 46], p: 'One of three evacuation points on the park map.' },
  e2: { t: 'Evacuation point', at: [98.6, 3, -23], from: [0, 34, 46], p: 'One of three evacuation points on the park map.' },
  e3: { t: 'Evacuation point', at: [110.9, 3, 169.4], from: [0, 34, 46], p: 'One of three evacuation points on the park map.' },
};
const EDGE = { x: 180, z0: -240, z1: 235 };

export async function initPark(box, { calm, small }) {
  const stage = box.querySelector('.p3__stage'), pinsBox = box.querySelector('.p3__pins'), card = box.querySelector('.p3__card'), find = box.querySelector('.p3__find');
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'high-performance' });
  if (!gl) throw new Error('No WebGL');
  const r = new T.WebGLRenderer({ canvas, context: gl, antialias: true, alpha: true });
  r.setClearColor(0, 0);
  const cap = small ? 1.5 : 2;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(34, 1, 2, 2400);

  const tex = f => new T.TextureLoader().loadAsync(A + f);
  const loader = new T.GLTFLoader(); loader.setMeshoptDecoder(T.MeshoptDecoder);
  const [gltf, ground, leaf, data] = await Promise.all([
    loader.loadAsync(A + 'park.glb'), tex(small ? 'ground-1536.webp' : 'ground-3074.webp'), tex('leaf.webp'),
    fetch(A + 'park.json').then(x => { if (!x.ok) throw new Error(x.status); return x.json(); })]);
  const lib = {}; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse(o => { if (o.isMesh) (lib[o.parent === gltf.scene ? o.name : o.parent.name] ||= []).push(o); });
  const parts = n => lib['lib_' + n] || lib[n] || [];

  // Ground: sunlight and shadows are already baked in to the picture
  ground.colorSpace = T.SRGBColorSpace; ground.flipY = false; ground.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy());
  const grain = "float gh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gh(i),gh(i+vec2(1,0)),f.x),mix(gh(i+vec2(0,1)),gh(i+vec2(1,1)),f.x),f.y);}";
  const gm = new T.MeshBasicMaterial({ map: ground });
  gm.onBeforeCompile = s => { // fine grain close up, so the grass never looks blurry
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;\n' + grain).replace('#include <map_fragment>', '#include <map_fragment>\nfloat gd=1.-smoothstep(30.,150.,distance(cameraPosition,vW));if(gd>0.)diffuseColor.rgb*=1.+gd*(.34*(gn(vW.xz*5.)-.5)+.3*(gn(vW.xz*13.)-.5));');
  };
  const add = (m, mat) => { m.material = mat; m.removeFromParent(); m.matrixAutoUpdate = false; m.matrix.copy(m.matrixWorld); scene.add(m); return m; };
  parts('ground').forEach(m => add(m, gm));
  parts('wateredge').forEach(m => add(m, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, opacity: .9 })));
  const water = new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, uniforms: { t: { value: 0 } },
    vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: grain + 'varying vec3 w;uniform float t;float h(vec2 p){return gn(p*.22+vec2(t*.10,t*.05))+.5*gn(p*.6-vec2(t*.12,-t*.08))+.22*gn(p*1.7+vec2(-t*.2,t*.16));}void main(){vec3 V=normalize(cameraPosition-w);float d=distance(cameraPosition,w),k=1./(1.+d*.006);vec2 e=vec2(.35,0.);float a=h(w.xz);vec3 n=normalize(vec3((a-h(w.xz+e.xy))*k,.9,(a-h(w.xz+e.yx))*k));float f=.03+.97*pow(1.-max(dot(V,n),0.),5.);vec3 sun=normalize(vec3(-.576,.682,.45));float g=pow(max(dot(reflect(-sun,n),V),0.),90.);vec3 deep=mix(vec3(.012,.22,.36),vec3(.04,.34,.48),a*.6);vec3 c=mix(deep,vec3(.62,.79,.88),min(1.,f*1.25+.05))+vec3(1.,.93,.78)*g*.7;gl_FragColor=vec4(pow(c,vec3(1./2.2)),.9);}' });
  parts('water').forEach(m => add(m, water));

  // Buildings, vans and trees: one draw call for each kind
  scene.add(new T.HemisphereLight(0xe4f2ff, 0x99a06c, 2.1)); const sun = new T.DirectionalLight(0xfff0d6, 2.9); sun.position.set(-.576, .682, .45); scene.add(sun);
  const paint = new T.MeshLambertMaterial({ vertexColors: true });
  const edge = []; // the island's outline and rock base, used to frame the first view
  const rock = new T.MeshLambertMaterial({ vertexColors: true, color: 0xd9e0f2 });
  parts('rock').forEach(m => { add(m, rock); const p = m.geometry.attributes.position; for (let i = 0; i < p.count; i += 5) { const o = new T.Vector3().fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); edge.push(o); if (o.y > -8) edge.push(new T.Vector3(o.x, o.z < 0 ? 16 : 2, o.z)); } });
  leaf.colorSpace = T.NoColorSpace; leaf.wrapS = leaf.wrapT = T.RepeatWrapping;
  const leaves = new T.MeshLambertMaterial({ vertexColors: true, map: leaf, side: T.DoubleSide, alphaTest: .42 });
  leaves.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader
      .replace('#include <map_fragment>', 'vec4 lf=texture2D(map,vMapUv);vec2 lx=dFdx(vMapUv*512.),ly=dFdy(vMapUv*512.);float lod=max(0.,.5*log2(max(dot(lx,lx),dot(ly,ly))));diffuseColor.rgb*=.5+lf.r*1.15;diffuseColor.a=lf.g*(1.+lod*.28);')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.95)*vec3(.95,1.,.96);')
      .replace('#include <normal_fragment_begin>', 'float faceDirection=gl_FrontFacing?1.:-1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;');
  };
  const m4 = new T.Matrix4(), q = new T.Quaternion(), up = new T.Vector3(0, 1, 0), v = new T.Vector3(), one = new T.Vector3(), col = new T.Color();
  for (const [kind, list] of Object.entries(data.items)) for (const part of parts(kind)) {
    const im = new T.InstancedMesh(part.geometry, part.geometry.attributes.uv ? leaves : paint, list.length);
    list.forEach(([x, y, z, rot, k, tint], i) => { m4.compose(v.set(x, y, z), q.setFromAxisAngle(up, rot), one.setScalar(k)).multiply(part.matrixWorld); im.setMatrixAt(i, m4); if (tint) im.setColorAt(i, col.set(tint)); });
    im.computeBoundingSphere(); im.matrixAutoUpdate = false; scene.add(im);
  }

  // Site numbers: small signs that appear when you zoom in
  const signs = [...data.sites.map(s => ({ n: s[0], at: s.slice(1, 4), where: s[4] })), ...data.cabins.map(c => ({ n: c[0].replace(/(\D+)(\d+)/, '$1 $2'), at: [c[1], c[2] + 4.5, c[3]], where: '' }))];
  await document.fonts?.load?.('700 26px "Montserrat Variable"').catch(() => {});
  const CW = 112, CH = 48, COLS = 9, rows = Math.ceil(signs.length / COLS), ac = document.createElement('canvas'); ac.width = CW * COLS; ac.height = CH * rows; const g2 = ac.getContext('2d');
  g2.font = '700 26px "Montserrat Variable", sans-serif'; g2.textAlign = 'center'; g2.textBaseline = 'middle';
  signs.forEach((s, i) => { const x = i % COLS * CW, y = (i / COLS | 0) * CH, w = Math.min(CW - 6, g2.measureText(s.n).width + 26); g2.fillStyle = '#fff'; g2.beginPath(); g2.roundRect(x + (CW - w) / 2, y + 5, w, CH - 10, 19); g2.fill(); g2.fillStyle = '#06344C'; g2.fillText(s.n, x + CW / 2, y + CH / 2 + 2); });
  const sg = new T.InstancedBufferGeometry(); sg.setAttribute('position', new T.BufferAttribute(new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 1, 0]), 3)); sg.setIndex([0, 1, 2, 0, 2, 3]);
  sg.setAttribute('at', new T.InstancedBufferAttribute(new Float32Array(signs.flatMap(s => [s.at[0], s.at[1] + 3.4, s.at[2]])), 3)); sg.setAttribute('cell', new T.InstancedBufferAttribute(new Float32Array(signs.flatMap((_, i) => [i % COLS, i / COLS | 0])), 2)); sg.instanceCount = signs.length;
  const signMat = new T.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { map: { value: Object.assign(new T.CanvasTexture(ac), { flipY: false, colorSpace: T.NoColorSpace }) }, vp: { value: new T.Vector2(1, 1) }, grid: { value: new T.Vector2(COLS, rows) }, far: { value: 175 } },
    vertexShader: 'attribute vec3 at;attribute vec2 cell;uniform vec2 vp,grid;uniform float far;varying vec2 u;varying float a;void main(){vec4 p=projectionMatrix*viewMatrix*vec4(at,1.);float d=p.w;a=1.-smoothstep(far*.8,far,d);float k=clamp(70./d,.55,1.);p.xy+=position.xy*vec2(56.,24.)*k*2./vp*p.w;if(a<=0.)p=vec4(2.,2.,2.,1.);u=vec2((cell.x+position.x+.5)/grid.x,(cell.y+1.-position.y)/grid.y);gl_Position=p;}',
    fragmentShader: 'uniform sampler2D map;varying vec2 u;varying float a;void main(){vec4 c=texture2D(map,u);gl_FragColor=vec4(c.rgb,c.a*a*.96);}' });
  const signMesh = new T.Mesh(sg, signMat); signMesh.frustumCulled = false; signMesh.renderOrder = 5; scene.add(signMesh);

  // Camera
  const c = new T.MapControls(cam, canvas); c.enableDamping = !calm; c.dampingFactor = .09; c.maxPolarAngle = 1.43; c.minDistance = 18; c.maxDistance = 1200; c.zoomToCursor = true; c.zoomSpeed = .9; c.rotateSpeed = .7; c.touches = { ONE: T.TOUCH.PAN, TWO: T.TOUCH.DOLLY_ROTATE };
  const wide = () => { // the whole model, clear of the buttons, on any screen shape
    const W = Math.max(1, stage.clientWidth), H = Math.max(1, stage.clientHeight), tall = W < H * 1.05, dir = new T.Vector3(...(tall ? [-.12, .74, .67] : [-.5, .56, .72])).normalize();
    const pad = tall ? [6, 92, 6, 78] : [24, 22, 74, 80], k = cam.clone(), t = new T.Vector3(), side = new T.Vector3(), ahead = new T.Vector3(-dir.x, 0, -dir.z).normalize(), tan = Math.tan(k.fov * Math.PI / 360);
    side.crossVectors(ahead, up); let d = 700;
    for (let n = 0; n < 14; n++) {
      k.position.copy(dir).multiplyScalar(d).add(t); k.lookAt(t); k.updateMatrixWorld(); let x0 = 9e9, x1 = -9e9, y0 = 9e9, y1 = -9e9;
      for (const o of edge) { v.copy(o).project(k); const a = (v.x + 1) / 2 * W, b = (1 - v.y) / 2 * H; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); }
      const px = 2 * d * tan / H; t.addScaledVector(side, ((x0 + x1) / 2 - (pad[0] + W - pad[2]) / 2) * px).addScaledVector(ahead, -((y0 + y1) / 2 - (pad[1] + H - pad[3]) / 2) * px / dir.y);
      d = Math.min(1150, Math.max(300, d * Math.max((x1 - x0) / (W - pad[0] - pad[2]), (y1 - y0) / (H - pad[1] - pad[3]))));
    }
    return { p: dir.multiplyScalar(d).add(t).toArray(), t: t.toArray() };
  };
  let fly = null, busy = 0, live = false, raf = 0, last = 0, dirty = true;
  const place = (p, t) => { cam.position.set(...p); c.target.set(...t); };
  const goTo = (p, t, ms = 1500) => {
    if (calm) { fly = null; place(p, t); poke(); return; }
    const p0 = cam.position.clone(), t0 = c.target.clone(), p1 = new T.Vector3(...p), t1 = new T.Vector3(...t), lift = Math.min(70, p0.distanceTo(p1) * .16);
    fly = { t0: performance.now(), ms: Math.min(2400, ms), step: k => { const e = k < .5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2; cam.position.lerpVectors(p0, p1, e); cam.position.y += Math.sin(Math.PI * e) * lift; c.target.lerpVectors(t0, t1, e); } }; poke();
  };
  const poke = () => { dirty = true; busy = performance.now() + 900; };
  c.addEventListener('start', () => { fly = null; poke(); }); c.addEventListener('change', () => { const x = Math.min(EDGE.x, Math.max(-EDGE.x, c.target.x)), z = Math.min(EDGE.z1, Math.max(EDGE.z0, c.target.z)), y = Math.min(12, Math.max(-20, c.target.y)); if (x !== c.target.x || z !== c.target.z || y !== c.target.y) { cam.position.x += x - c.target.x; cam.position.z += z - c.target.z; cam.position.y += y - c.target.y; c.target.set(x, y, z); } poke(); });

  // Labels you can tap
  const pins = Object.entries(PLACES).map(([k, o]) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'p3__pin' + (o.main ? '' : ' p3__pin--s'); b.textContent = o.t; b.addEventListener('click', () => visit(k)); pinsBox.append(b); return { k, o, b, v: new T.Vector3(...o.at), on: null, w: 0 }; });
  let over = []; // panels and buttons that labels must stay clear of
  const blocks = () => { const s = stage.getBoundingClientRect(); over = [find, card, box.querySelector('.p3__go'), box.closest('.modal')?.querySelector('.pm__zoom')].filter(e => e?.offsetWidth).map(e => { const b = e.getBoundingClientRect(); return [b.left - s.left, b.top - s.top, b.right - s.left, b.bottom - s.top]; }); };
  pinsBox.addEventListener('wheel', e => { e.preventDefault(); canvas.dispatchEvent(new WheelEvent('wheel', e)); }, { passive: false }); // zoom works over the labels too
  let mark = null; const markPin = document.createElement('span'); markPin.className = 'p3__mark'; markPin.hidden = true; pinsBox.append(markPin);
  const layout = () => {
    const W = stage.clientWidth, H = stage.clientHeight, used = [...over], dist = cam.position.distanceTo(c.target);
    for (const p of pins) {
      v.copy(p.v).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H; p.w ||= p.b.offsetWidth || 90;
      let on = v.z < 1 && x > p.w / 2 && x < W - p.w / 2 && y > 40 && y < H - 6 && (p.o.main || dist < 300);
      if (on) { const a = [x - p.w / 2 - 3, y - 40, x + p.w / 2 + 3, y]; on = !used.some(u => a[0] < u[2] && a[2] > u[0] && a[1] < u[3] && a[3] > u[1]); if (on) used.push(a); }
      if (on) p.b.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
      if (on !== p.on) { p.on = on; p.b.style.visibility = on ? 'visible' : 'hidden'; }
    }
    if (mark) { v.copy(mark).project(cam); markPin.style.transform = `translate(${((v.x + 1) / 2 * W).toFixed(1)}px,${((1 - v.y) / 2 * H).toFixed(1)}px)`; markPin.hidden = v.z > 1; }
  };
  const close = () => { card.hidden = true; card.innerHTML = ''; mark = null; markPin.hidden = true; blocks(); poke(); };
  const show = o => {
    card.innerHTML = `${o.img ? `<img src="${I + o.img}" alt="" width="480" height="320">` : ''}<div><h3></h3><p></p>${o.a ? `<a class="link" href="${o.a[0]}">${o.a[1]}</a>` : ''}</div><button type="button" class="round" aria-label="Close details"><svg class="ico" aria-hidden="true"><use href="${I}icons.svg#x"></use></svg></button>`;
    card.querySelector('h3').textContent = o.t; card.querySelector('p').textContent = o.p; card.hidden = false; card.querySelector('button').addEventListener('click', close); blocks();
  };
  const near = (at, off) => { const k = Math.max(1, 1.15 / (stage.clientWidth / stage.clientHeight)); goTo([at[0] + off[0] * k, off[1] * k + 2, at[2] + off[2] * k], [at[0], 2, at[2]], 1000 + cam.position.distanceTo(v.set(...at)) * 2.4); };
  function visit(k) { const o = PLACES[k]; mark = null; markPin.hidden = true; near(o.at, o.from); show(o); }
  const key = s => s.toUpperCase().replace(/\s+/g, '').replace(/^SITE|^CABIN(?=\d)/, m => m === 'CABIN' ? 'C' : '').replace(/^VILLA/, 'V');
  const search = text => {
    const w = key(text); if (!w) return null;
    const hit = s => { const k = key(s.n); return k === w || k.split('-').includes(w); };
    let list = signs.filter(hit); if (!list.length && /^\d+$/.test(w)) list = signs.filter(s => key(s.n).replace(/^\D+|^0+/g, '') === String(+w));
    return list;
  };
  let asked = '', turn = 0;
  const lookUp = text => {
    const list = search(text); if (!list?.length) return { ok: false };
    turn = key(text) === asked ? (turn + 1) % list.length : 0; asked = key(text); const s = list[turn];
    near(s.at, [-16, 34, 44]); mark = new T.Vector3(s.at[0], s.at[1] + 3.4, s.at[2]);
    show({ t: /^\d/.test(s.n) ? `Site ${s.n}` : s.n, p: `${s.where ? s.where[0].toUpperCase() + s.where.slice(1) + '. ' : ''}${list.length > 1 ? `The map has ${list.length} places numbered ${+text ? +text : text}. Search again to see the next one.` : 'Shown as on the park map.'}` });
    return { ok: true, name: s.n };
  };

  const size = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; r.setPixelRatio(Math.min(devicePixelRatio, cap)); r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); signMat.uniforms.vp.value.set(w, h); blocks(); poke(); };
  new ResizeObserver(size).observe(stage); new ResizeObserver(blocks).observe(find); size();
  const frame = now => {
    raf = live ? requestAnimationFrame(frame) : 0; if (!live) return;
    if (fly) { const k = Math.min(1, (now - fly.t0) / fly.ms); fly.step(Math.max(0, k)); poke(); if (k >= 1) fly = null; }
    c.update();
    const active = fly || now < busy; if (!active && (calm ? !dirty : now - last < 48)) return; // resting: the water moves at about 20 frames a second
    last = now; dirty = false; if (!calm) water.uniforms.t.value = now / 1000 % 3600; r.render(scene, cam); layout();
  };
  const play = on => { on = on && !document.hidden; if (on === live) return; live = on; if (on) { poke(); raf ||= requestAnimationFrame(frame); } };
  let wanted = false; document.addEventListener('visibilitychange', () => play(wanted));
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); play(false); box.classList.remove('is-live'); });

  const home = wide(); place(home.p, home.t); c.update(); r.render(scene, cam); stage.append(canvas); box.classList.add('is-live'); find.hidden = false; box.querySelector('.p3__go').hidden = false; blocks(); layout();
  const spin = a => { const o = cam.position.clone().sub(c.target).applyAxisAngle(up, a).add(c.target); goTo(o.toArray(), c.target.toArray(), 500); };
  const dolly = k => { const o = cam.position.clone().sub(c.target), l = Math.min(c.maxDistance, Math.max(c.minDistance, o.length() * k)); goTo(o.setLength(l).add(c.target).toArray(), c.target.toArray(), 450); };
  const shift = (x, z) => { const f = c.target.clone().sub(cam.position).setY(0).normalize(), s = cam.position.distanceTo(c.target) * .14, d = f.clone().multiplyScalar(-z * s).add(new T.Vector3(-f.z, 0, f.x).multiplyScalar(x * s)); goTo(cam.position.clone().add(d).toArray(), c.target.clone().add(d).toArray(), 300); };
  return { play: on => { wanted = on; play(on); }, visit, lookUp, reset: () => { close(); const w = wide(); goTo(w.p, w.t); }, in: () => dolly(.62), out: () => dolly(1.6), left: () => spin(-.6), right: () => spin(.6), shift, info: () => ({ frame: r.info.render.frame, calls: r.info.render.calls, tris: r.info.render.triangles, dist: cam.position.distanceTo(c.target), pos: cam.position.toArray(), target: c.target.toArray() }) };
}
