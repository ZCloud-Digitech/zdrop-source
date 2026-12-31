// The 3D Zdrop mark on the home page. Built into site/mark.js, see site-src/README.md.
import * as T from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { OUTLINE, LANES } from './shape.js';

const canvas = document.querySelector('#mark');
const hero = canvas.parentElement;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const DEPTH = 0.13;

const renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.toneMapping = T.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(26, 1, 0.1, 60);

// A square picture painted with canvas calls.
const draw = (paint) => {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  paint(c.getContext('2d'));
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

// A product photographer's studio: a dark room with a few softboxes. The metal
// shows nothing but this room, so the lights are what makes it look real.
function studio() {
  const room = new T.Scene();
  room.add(new T.Mesh(new T.SphereGeometry(20, 32, 16), new T.MeshBasicMaterial({ color: 0x050506, side: T.BackSide })));
  // Softboxes are brightest in the middle, which gives the metal its soft gradients.
  const glow = draw(g => {
    g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
    const f = g.createRadialGradient(128, 128, 0, 128, 128, 150);
    f.addColorStop(0, '#fff'); f.addColorStop(0.5, '#9a9a9a'); f.addColorStop(1, '#0c0c0c');
    g.fillStyle = f; g.fillRect(0, 0, 256, 256);
  });
  const box = (w, h, x, y, z, power, tint = 0xffffff) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: glow, color: new T.Color(tint).multiplyScalar(power), side: T.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  box(11, 5, 0, 11, 3, 7);
  box(2.2, 12, -10, 2, 5, 9, 0xeaf1ff);
  box(1.2, 11, 10, 1, 4, 11, 0xfff3e6);
  box(5, 1.2, 4, 3, 12, 5);
  box(9, 2, -3, -8, 7, 0.9, 0xdfe8ff);
  box(3, 8, 3, 2, -11, 5);
  // A wide, dim fill behind the camera, so the front of the mark never turns black.
  box(44, 26, 5, 1, 14, 2.4);
  const pm = new T.PMREMGenerator(renderer);
  const map = pm.fromScene(room, 0.012).texture;
  pm.dispose();
  return map;
}
scene.environment = studio();

const path = ring => ring.map(([x, y]) => new T.Vector2(x, y));
const shapes = OUTLINE.map(({ o, h }) => {
  const s = new T.Shape(path(o));
  s.holes = h.map(r => new T.Path(path(r)));
  return s;
});
const bevel = 0.055;
let body = new T.ExtrudeGeometry(shapes, {
  depth: DEPTH * 2 - bevel * 2, steps: 1, curveSegments: 1,
  bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 9,
});
body.translate(0, 0, -(DEPTH - bevel));
body = toCreasedNormals(body, 0.5);
{
  // Keep the front and back perfectly flat, or their triangles show in the reflections.
  const p = body.attributes.position, n = body.attributes.normal;
  const z = DEPTH - 1e-4;
  for (let i = 0; i < p.count; i += 3) {
    const side = Math.sign(p.getZ(i));
    if ([0, 1, 2].every(k => p.getZ(i + k) * side > z)) for (let k = 0; k < 3; k++) n.setXYZ(i + k, 0, 0, side);
  }
}
const steel = new T.MeshPhysicalMaterial({
  color: 0xe9ebef, metalness: 1, roughness: 0.13, clearcoat: 0.6, clearcoatRoughness: 0.04, envMapIntensity: 1.1,
});
const mark = new T.Group();
mark.add(new T.Mesh(body, steel));

// The files. They are the only thing on the page with colour.
const sky = (g, stops) => {
  const f = g.createLinearGradient(0, 0, 0, 256);
  stops.forEach(([at, c]) => f.addColorStop(at, c));
  g.fillStyle = f;
  g.fillRect(0, 0, 256, 256);
};
const ridge = (g, base, rough, color, seed) => {
  g.fillStyle = color;
  g.beginPath();
  g.moveTo(0, 256);
  for (let x = 0; x <= 256; x += 2) {
    const y = [1, 2.3, 5.1, 11, 23].reduce((s, k, i) => s + Math.sin(x * k / 38 + seed * (i + 1)) / (i + 1.3), 0);
    g.lineTo(x, base - y * rough);
  }
  g.lineTo(256, 256);
  g.fill();
};
const FILES = [
  draw(g => {
    sky(g, [[0, '#20355e'], [0.4, '#c4627a'], [0.62, '#ffb46b'], [1, '#ffd9a0']]);
    const sun = g.createRadialGradient(168, 142, 4, 168, 142, 70);
    sun.addColorStop(0, '#fffbe6'); sun.addColorStop(0.2, '#ffe7ae'); sun.addColorStop(1, '#ffb46b00');
    g.fillStyle = sun; g.fillRect(0, 0, 256, 256);
    ridge(g, 172, 16, '#8a4c6b', 1.3); ridge(g, 198, 14, '#4b2f55', 4.1); ridge(g, 228, 10, '#1c1830', 2.2);
  }),
  draw(g => {
    sky(g, [[0, '#0b5f73'], [0.45, '#2fa7a8'], [0.5, '#bfe9dc'], [0.56, '#1a8a96'], [1, '#063a4f']]);
    ridge(g, 128, 7, '#0d4452', 6.4);
    g.fillStyle = '#1a8a96'; g.fillRect(0, 132, 256, 124);
    for (let i = 0; i < 90; i++) {
      g.fillStyle = `rgba(214,250,240,${0.08 + (i % 7) / 30})`;
      g.fillRect((i * 67) % 256, 136 + (i * 31) % 116, 10 + (i % 5) * 9, 1.6);
    }
    g.fillStyle = '#ffffffee'; g.beginPath(); g.arc(128, 128, 44, 0, 7); g.fill();
    g.fillStyle = '#0b3944'; g.beginPath(); g.moveTo(114, 104); g.lineTo(154, 128); g.lineTo(114, 152); g.fill();
  }),
  draw(g => {
    g.fillStyle = '#f7f7f4'; g.fillRect(0, 0, 256, 256);
    g.fillStyle = '#d8372b'; g.fillRect(34, 36, 82, 40);
    g.fillStyle = '#fff'; g.font = '700 27px system-ui'; g.textBaseline = 'middle'; g.fillText('PDF', 49, 58);
    g.fillStyle = '#b9bcc2';
    [104, 126, 148, 170, 192, 214].forEach((y, i) => g.fillRect(34, y, i % 3 === 2 ? 118 : 188, 9));
  }),
];
const S = 0.21, R = 0.055;
const card = new T.Shape();
card.moveTo(-S + R, -S);
card.lineTo(S - R, -S); card.absarc(S - R, -S + R, R, -Math.PI / 2, 0);
card.lineTo(S, S - R); card.absarc(S - R, S - R, R, 0, Math.PI / 2);
card.lineTo(-S + R, S); card.absarc(-S + R, S - R, R, Math.PI / 2, Math.PI);
card.lineTo(-S, -S + R); card.absarc(-S + R, -S + R, R, Math.PI, Math.PI * 1.5);
const slab = new T.ExtrudeGeometry(card, { depth: 0.03, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 4, curveSegments: 12 });
const face = new T.ShapeGeometry(card, 12);
{
  const p = face.attributes.position, uv = face.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / S / 2 + 0.5, p.getY(i) / S / 2 + 0.5);
}
const frame = new T.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.25, clearcoat: 1, envMapIntensity: 0.9 });
const lanes = LANES.map(l => {
  const c = new T.CurvePath();
  for (let i = 1; i < l.length; i++) c.add(new T.LineCurve(new T.Vector2(...l[i - 1]), new T.Vector2(...l[i])));
  return c;
});
const files = [[0, 0, 0], [1, 1, 0.12], [2, 0, 0.5], [0, 1, 0.62]].map(([tex, lane, offset]) => {
  const g = new T.Group();
  g.add(new T.Mesh(slab, frame));
  const front = new T.Mesh(face, new T.MeshPhysicalMaterial({
    map: FILES[tex], emissiveMap: FILES[tex], emissive: 0xffffff, emissiveIntensity: 0.42,
    roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.55,
  }));
  front.position.z = 0.0435;
  g.add(front);
  mark.add(g);
  return { g, lane: lanes[lane], offset };
});

// A polished black floor: the mark again, upside down, under a dark sheet.
const FLOOR = -1.47;
const world = new T.Group();
world.add(mark);
const mirror = new T.Group();
mirror.scale.y = -1;
mirror.position.y = FLOOR * 2;
const twin = mark.clone();
const dull = new Map();
twin.traverse(o => {
  if (!o.material) return;
  if (!dull.has(o.material)) {
    const m = o.material.clone();
    m.roughness = 0.34; m.clearcoat = 0;
    dull.set(o.material, m);
  }
  o.material = dull.get(o.material);
});
mirror.add(twin);
world.add(mirror);
const fade = draw(g => {
  const f = g.createLinearGradient(0, 0, 0, 256);
  f.addColorStop(0, 'rgba(0,0,0,.66)'); f.addColorStop(0.4, 'rgba(0,0,0,.96)'); f.addColorStop(1, '#000');
  g.clearRect(0, 0, 256, 256); g.fillStyle = f; g.fillRect(0, 0, 256, 256);
});
const sheet = new T.Mesh(new T.PlaneGeometry(40, 3.6), new T.MeshBasicMaterial({ map: fade, transparent: true, depthTest: false }));
sheet.position.set(0, FLOOR - 1.8, 0);
sheet.renderOrder = 5;
world.add(sheet);
scene.add(world);

const ease = x => x * x * (3 - 2 * x);
const aim = { x: 0, y: 0 }, at = { x: 0, y: 0 };
let scroll = 0;
function pose(t) {
  const turn = -0.42 + at.x * 0.28 + scroll * 1.1 + Math.sin(t * 0.32) * 0.05;
  mark.rotation.set(0.05 + at.y * 0.12, turn, 0);
  twin.rotation.copy(mark.rotation);
  scene.environmentRotation.y = Math.sin(t * 0.21) * 0.4 + at.x * 0.3;
  files.forEach(({ g, lane, offset }, i) => {
    const u = (t / 9 + offset) % 1;
    const p = lane.getPointAt(0.97 - ease(u) * 0.94);
    const size = ease(Math.min(1, Math.min(u, 1 - u) * 9));
    g.position.set(p.x, p.y, DEPTH + 0.05 + Math.sin(u * Math.PI) * 0.1);
    g.rotation.set(Math.sin(t * 0.9 + i * 2) * 0.09, Math.sin(t * 0.7 + i) * 0.16, 0);
    g.scale.setScalar(Math.max(0.001, size));
    const copy = twin.children[i + 1];
    copy.position.copy(g.position); copy.rotation.copy(g.rotation); copy.scale.copy(g.scale);
  });
}
function fit() {
  const w = hero.clientWidth, h = canvas.clientHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const wide = w > 860;
  camera.position.set(0, 0.35, wide ? 9.4 : Math.max(9.2, 4.1 / Math.tan(T.MathUtils.degToRad(13)) / camera.aspect / 2.1));
  camera.lookAt(0, -0.12, 0);
  // On a wide screen the mark stands to the right of the headline.
  camera.setViewOffset(w, h, wide ? -w * 0.2 : 0, h * (wide ? 0.005 : 0.03), w, h);
}
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  aim.x = e.clientX / innerWidth * 2 - 1;
  aim.y = e.clientY / innerHeight * 2 - 1;
}, { passive: true });

let shown = true, clock = 0, last = 0, queued = false;
function frameLoop(now) {
  queued = false;
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const go = !still.matches;
  if (go) {
    clock += dt;
    const k = 1 - Math.exp(-4 * dt);
    at.x += (aim.x - at.x) * k; at.y += (aim.y - at.y) * k;
    scroll += (Math.min(1, scrollY / innerHeight) - scroll) * (1 - Math.exp(-9 * dt));
  }
  pose(clock + 2.2);
  renderer.render(scene, camera);
  if (go && shown && !document.hidden) queue();
}
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(frameLoop); } };
new IntersectionObserver(([e]) => { shown = e.isIntersecting; if (shown) queue(); }).observe(hero);
new ResizeObserver(() => { fit(); queue(); }).observe(canvas);
document.addEventListener('visibilitychange', queue);
still.addEventListener('change', queue);
canvas.addEventListener('webglcontextlost', () => hero.classList.remove('live'));
fit();
pose(2.2);
renderer.render(scene, camera);
hero.classList.add('live');
queue();
