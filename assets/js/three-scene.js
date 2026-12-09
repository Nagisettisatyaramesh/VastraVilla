/* Vastra Villa — Three.js scenes
   initHero         : flowing silk ribbons (wine/rose + champagne zari) with drifting gold dust, slow camera drift,
                      scroll-responsive twist. Sits behind the hero portrait.
   initInstallation : "Signature Collection" — three silk sarees hanging in a lit gallery; scroll moves the camera.
   initViewer       : product page 3D view — drag to rotate a draped saree. */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ok = () => { try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; } };

function renderer(container, alpha = true) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha, powerPreference: "high-performance" });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping;
  r.toneMappingExposure = 1.05;
  container.appendChild(r.domElement);
  return r;
}

function run(container, r, scene, camera, tick) {
  let vis = true, last = performance.now(), t = 0;
  new IntersectionObserver(([e]) => (vis = e.isIntersecting), { rootMargin: "100px" }).observe(container);
  const fit = () => {
    const w = container.clientWidth, h = container.clientHeight; if (!w || !h) return;
    r.setSize(w, h, false); r.domElement.style.width = "100%"; r.domElement.style.height = "100%";
    camera.aspect = w / h; camera.updateProjectionMatrix();
  };
  new ResizeObserver(fit).observe(container); fit();
  r.setAnimationLoop(() => {
    const now = performance.now(), dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!vis) return;
    t += reduce ? dt * 0.3 : dt;
    tick(t, dt);
    r.render(scene, camera);
  });
}

/* ---------- textures ---------- */
function silkTexture(stops, border) {
  const c = document.createElement("canvas"); c.width = 2048; c.height = 256;
  const g = c.getContext("2d");
  const grd = g.createLinearGradient(0, 0, c.width, 0);
  stops.forEach(([o, col]) => grd.addColorStop(o, col));
  g.fillStyle = grd; g.fillRect(0, 0, c.width, c.height);
  g.globalAlpha = 0.06; g.fillStyle = "#000";
  for (let y = 0; y < c.height; y += 3) g.fillRect(0, y, c.width, 1);
  g.globalAlpha = 0.05; g.fillStyle = "#fff";
  for (let x = 0; x < c.width; x += 4) g.fillRect(x, 0, 1, c.height);
  g.globalAlpha = 1;
  if (border) {
    const z = g.createLinearGradient(0, c.height - 40, 0, c.height);
    z.addColorStop(0, "#8a6a35"); z.addColorStop(.35, "#f0d79c"); z.addColorStop(.6, "#c3a16b"); z.addColorStop(1, "#7a5a2a");
    g.fillStyle = z; g.fillRect(0, c.height - 34, c.width, 26);
    g.fillStyle = "rgba(240,215,156,.9)"; g.fillRect(0, c.height - 46, c.width, 3);
    g.fillStyle = "rgba(60,20,30,.55)";
    for (let x = 0; x < c.width; x += 22) { g.beginPath(); g.moveTo(x, c.height - 8); g.lineTo(x + 11, c.height - 30); g.lineTo(x + 22, c.height - 8); g.fill(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}
async function sareeTexture(p, r) {
  const cv = await window.SareeArt.canvas(p, 800, 1000);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = r.capabilities.getMaxAnisotropy();
  return t;
}
function dotSprite() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d"), rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  rg.addColorStop(0, "rgba(255,236,190,1)"); rg.addColorStop(.25, "rgba(226,205,163,.8)"); rg.addColorStop(1, "rgba(226,205,163,0)");
  g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/* ---------- silk ribbon ---------- */
function ribbon(tex, L, W, opts) {
  const geo = new THREE.PlaneGeometry(L, W, 220, 36);
  const base = geo.attributes.position.array.slice();
  const mat = new THREE.MeshPhysicalMaterial({
    map: tex, side: THREE.DoubleSide, roughness: 0.38, metalness: 0.04,
    sheen: 1, sheenRoughness: 0.28, sheenColor: new THREE.Color(opts.sheen || 0xffd9b0), clearcoat: 0.12, clearcoatRoughness: 0.5
  });
  const mesh = new THREE.Mesh(geo, mat);
  const ph = opts.phase || 0;
  mesh.userData.update = (t, s) => {
    const p = geo.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) {
      const x0 = base[i], y0 = base[i + 1];
      const u = x0 / L + 0.5;
      const th = Math.sin(u * 2.3 + t * 0.22 + ph) * 1.15 + s * 1.6 * (u - 0.3);
      const fold = Math.sin(u * 13 - t * 0.6 + ph) * 0.09 + Math.sin(u * 27 + t * 0.4) * 0.025;
      p[i] = x0;
      p[i + 1] = y0 * Math.cos(th) + Math.sin(u * 3.1 + t * 0.35 + ph) * opts.amp - s * 1.4 * u;
      p[i + 2] = y0 * Math.sin(th) + fold * (0.6 + Math.abs(y0)) + Math.cos(u * 4.2 + t * 0.3 + ph) * 0.5;
    }
    geo.attributes.position.needsUpdate = true;
    geo.computeVertexNormals();
  };
  return mesh;
}

function dust(n = 420, spread = [16, 9, 8]) {
  const g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), sp = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    pos[i * 3] = (Math.random() - .5) * spread[0]; pos[i * 3 + 1] = (Math.random() - .5) * spread[1]; pos[i * 3 + 2] = (Math.random() - .5) * spread[2] - 1;
    sp[i] = .04 + Math.random() * .16;
  }
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const m = new THREE.PointsMaterial({ map: dotSprite(), size: .07, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .85 });
  const pts = new THREE.Points(g, m);
  pts.userData.update = (t, dt) => {
    const a = g.attributes.position.array;
    for (let i = 0; i < n; i++) {
      a[i * 3 + 1] += sp[i] * dt; a[i * 3] += Math.sin(t * .3 + i) * .0015;
      if (a[i * 3 + 1] > spread[1] / 2) a[i * 3 + 1] = -spread[1] / 2;
    }
    g.attributes.position.needsUpdate = true;
    m.opacity = .65 + Math.sin(t * 1.3) * .2;
  };
  return pts;
}

export function initHero(container) {
  if (!ok()) { container.classList.add("no-webgl"); return; }
  const r = renderer(container);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x2c0f19, 9, 20);
  const cam = new THREE.PerspectiveCamera(36, 1, .1, 60);
  cam.position.set(0, 0, 9);

  scene.add(new THREE.HemisphereLight(0xffe9d6, 0x2c0f19, .9));
  const key = new THREE.DirectionalLight(0xffdcb0, 2.8); key.position.set(5, 6, 6); scene.add(key);
  const rim = new THREE.PointLight(0xc3a16b, 60, 30); rim.position.set(-6, 3, -3); scene.add(rim);
  const rose = new THREE.PointLight(0xd98a9a, 25, 20); rose.position.set(2, -4, 4); scene.add(rose);

  const group = new THREE.Group(); scene.add(group);
  const silk = ribbon(silkTexture([[0, "#3d1322"], [.3, "#6a2235"], [.55, "#b4646e"], [.75, "#d9b9b4"], [1, "#5a1d2e"]], true), 24, 2.1, { amp: .8, phase: 0 });
  silk.rotation.z = -0.26; silk.position.set(.6, 1.1, -2.2); group.add(silk);
  const zari = ribbon(silkTexture([[0, "#6b4a22"], [.35, "#c3a16b"], [.55, "#f1dcae"], [.8, "#a8834a"], [1, "#5e3f1c"]], false), 20, .9, { amp: .6, phase: 2.2, sheen: 0xfff0c8 });
  zari.rotation.z = -0.1; zari.position.set(1.5, -3.1, -.4); group.add(zari);
  const d = dust(); scene.add(d);
  container.classList.add("ready");

  const m = { x: 0, y: 0 }, sm = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => { m.x = e.clientX / innerWidth - .5; m.y = e.clientY / innerHeight - .5; }, { passive: true });
  run(container, r, scene, cam, (t, dt) => {
    const s = Math.min(scrollY / innerHeight, 1.2);
    silk.userData.update(t, s); zari.userData.update(t * 1.1, s * 1.2); d.userData.update(t, dt);
    sm.x += (m.x - sm.x) * .03; sm.y += (m.y - sm.y) * .03;
    const narrow = cam.aspect < 1;
    cam.position.x = Math.sin(t * .05) * .5 + sm.x * .8;
    cam.position.y = Math.cos(t * .07) * .25 - sm.y * .5 - s * .8;
    cam.position.z = (narrow ? 12 : 9) + s * 1.5;
    cam.lookAt(0, -s * .6, 0);
    group.rotation.y = sm.x * .1;
  });
}

/* ---------- hanging cloth (installation + viewer) ---------- */
function cloth(tex, w = 2.2, h = 2.9) {
  const geo = new THREE.PlaneGeometry(w, h, 44, 60), base = geo.attributes.position.array.slice();
  const mat = new THREE.MeshPhysicalMaterial({ map: tex, side: THREE.DoubleSide, roughness: .46, metalness: .06, sheen: 1, sheenRoughness: .3, sheenColor: new THREE.Color(0xffe2b8) });
  const mesh = new THREE.Mesh(geo, mat), g = new THREE.Group(); g.add(mesh);
  const gold = new THREE.MeshStandardMaterial({ color: 0xc3a16b, metalness: 1, roughness: .28 });
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, w + .36, 20), gold); rod.rotation.z = Math.PI / 2; rod.position.y = h / 2 + .02; g.add(rod);
  [-1, 1].forEach((s) => { const f = new THREE.Mesh(new THREE.SphereGeometry(.065, 20, 14), gold); f.position.set(s * (w / 2 + .2), h / 2 + .02, 0); g.add(f); });
  const ph = Math.random() * 10;
  g.userData.update = (t, amp = 1) => {
    const p = geo.attributes.position.array;
    for (let i = 0; i < p.length; i += 3) {
      const x0 = base[i], y0 = base[i + 1], a = (h / 2 - y0) / h;
      p[i] = x0 + Math.sin(t * .6 + ph) * .04 * a * a * amp;
      p[i + 2] = Math.cos(x0 * 7.5) * .045 * (.4 + a) + (Math.sin(x0 * 2.4 + t * 1.1 + ph) * .11 + Math.sin(y0 * 2 + t * .8 + ph) * .05) * a * amp;
    }
    geo.attributes.position.needsUpdate = true; geo.computeVertexNormals();
  };
  g.userData.update(0);
  return g;
}

export async function initInstallation(container, products) {
  if (!ok()) { container.classList.add("no-webgl"); return null; }
  const r = renderer(container);
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x2c0f19, 7, 16);
  const cam = new THREE.PerspectiveCamera(34, 1, .1, 50);
  scene.add(new THREE.HemisphereLight(0xffeedd, 0x2c0f19, .55));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ color: 0x3a1422, roughness: .55, metalness: .2 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -1.75; scene.add(floor);
  const stage = new THREE.Group(); scene.add(stage);
  const R = 3.4, items = [];
  for (let i = 0; i < products.length; i++) {
    const tex = await sareeTexture(products[i], r);
    const c = cloth(tex, 1.9, 2.6);
    const a = (i - (products.length - 1) / 2) * .62;
    c.position.set(Math.sin(a) * R, .2, -Math.cos(a) * R + R);
    c.rotation.y = -a;
    stage.add(c);
    const spot = new THREE.SpotLight(0xffe0b0, 0, 12, .42, .6, 1.2);
    spot.position.set(c.position.x * 1.05, 4.6, c.position.z + 1.6); spot.target = c; scene.add(spot);
    items.push({ c, spot });
  }
  const motes = dust(160, [12, 6, 8]); scene.add(motes);
  container.classList.add("ready");
  let prog = 0, sp = 0;
  run(container, r, scene, cam, (t, dt) => {
    sp += (prog - sp) * .06;
    const idx = Math.min(items.length - 1, Math.floor(sp * items.length));
    items.forEach((it, i) => {
      it.c.userData.update(t, 1);
      const target = i === idx ? 85 : 16;
      it.spot.intensity += (target - it.spot.intensity) * .06;
    });
    motes.userData.update(t, dt);
    const a = (sp - .5) * 1.1;
    const narrow = cam.aspect < .9;
    const dist = narrow ? 9.5 : 6.6;
    cam.position.set(Math.sin(a) * dist * .5, .55 + Math.sin(t * .2) * .05, dist);
    cam.lookAt(Math.sin(a) * 1.6, .1, 1.2);
  });
  return { setProgress(p) { prog = Math.max(0, Math.min(.999, p)); } };
}

export async function initViewer(container, product) {
  if (!ok()) { container.classList.add("no-webgl"); return; }
  const r = renderer(container);
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(32, 1, .1, 50); cam.position.set(0, .1, 7.8);
  scene.add(new THREE.HemisphereLight(0xfff4e6, 0x6a2c40, 1.1));
  const key = new THREE.DirectionalLight(0xffe4c0, 2.4); key.position.set(3, 4, 5); scene.add(key);
  const rim = new THREE.PointLight(0xc3a16b, 26, 20); rim.position.set(-3, 2, -2); scene.add(rim);
  const c = cloth(await sareeTexture(product, r), 2.4, 3.1); scene.add(c);
  const ctl = new OrbitControls(cam, r.domElement);
  Object.assign(ctl, { enableDamping: true, enablePan: false, minDistance: 3.4, maxDistance: 11, minPolarAngle: Math.PI * .3, maxPolarAngle: Math.PI * .62, autoRotate: !reduce, autoRotateSpeed: 1.1 });
  r.domElement.addEventListener("pointerdown", () => (ctl.autoRotate = false));
  container.classList.add("ready");
  run(container, r, scene, cam, (t) => { c.userData.update(t); ctl.update(); });
}

window.VV3D = { initHero, initInstallation, initViewer };
window.dispatchEvent(new Event("vv3d-ready"));
