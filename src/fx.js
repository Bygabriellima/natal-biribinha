import gsap from 'gsap';
// Uma tela só para neve, faíscas e o nome no céu
const cv = document.getElementById('fx'), c = cv.getContext('2d');
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
let w = 0, h = 0, dpr = 1, neve = [], p = [], cad = null, prox = 5, nome = null, vento = 0;
export const forca = { neve: 1, ceu: 1 };
export function ajustar() {
  dpr = Math.min(devicePixelRatio || 1, 2); w = cv.clientWidth; h = cv.clientHeight;
  cv.width = w * dpr; cv.height = h * dpr;
  const n = Math.round(Math.min(130, w * h / 6500) * (calmo ? .35 : 1));
  neve = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, r: 1 + Math.random() * 2.7, f: Math.random() * 6.3 }));
}
export const setVento = v => { vento = v; };
const CORES = ['#FFC15A', '#FF6F59', '#FFF3E0', '#FF9FB6', '#8FE3C8'];
export function estouro(x, y, n = 34, forte = 1) {
  if (calmo) n = Math.ceil(n / 3);
  for (let i = 0; i < n && p.length < 700; i++) {
    const a = Math.random() * 6.283, v = (60 + Math.random() * 270) * forte;
    p.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, t: 0, d: .5 + Math.random() * .7, r: 1.5 + Math.random() * 3.2, c: CORES[i % 5], e: i % 4 === 0 });
  }
}
// Fogos com formato: circulo, coracao, estrela ou espiral
export function fogo(x, y, forma = 'circulo', k = 1) {
  const n = calmo ? 26 : 74, c1 = CORES[Math.floor(Math.random() * 5)], c2 = CORES[Math.floor(Math.random() * 5)];
  for (let i = 0; i < n && p.length < 1300; i++) {
    const a = i / n * 6.283; let ux, uy;
    if (forma === 'coracao') { ux = 16 * Math.sin(a) ** 3 / 15; uy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 15; }
    else if (forma === 'estrela') { const f = a / 6.283 * 10 % 1, r = Math.floor(a / 6.283 * 10) % 2 ? .45 + .55 * f : 1 - .55 * f; ux = Math.sin(a) * r; uy = -Math.cos(a) * r; }
    else if (forma === 'espiral') { const r = .2 + i / n * .9; ux = Math.cos(a * 3) * r; uy = Math.sin(a * 3) * r; }
    else { const r = i % 2 ? 1 : .55; ux = Math.cos(a) * r; uy = Math.sin(a) * r; }
    const v = 330 * k; p.push({ x, y, vx: ux * v, vy: uy * v, t: 0, d: 1.5 + Math.random() * .5, r: 2.4 + Math.random() * 1.5, c: forma === 'coracao' ? (i % 3 ? '#FF6F59' : '#FF9FB6') : i % 2 ? c1 : c2, g: 42 });
  }
}
// Brilho pequeno que segue o dedo ou o mouse
export function brilho(x, y, n = 1) { if (calmo) return; for (let i = 0; i < n && p.length < 500; i++) p.push({ x: x + (Math.random() - .5) * 14, y: y + (Math.random() - .5) * 14, vx: (Math.random() - .5) * 50, vy: (Math.random() - .5) * 50, t: 0, d: .35 + Math.random() * .4, r: 1.6 + Math.random() * 1.8, c: i % 2 ? '#FFF3E0' : '#FFD27A', e: true, g: 60 }); }
export function limpar() { cad = null; prox = 3 + Math.random() * 4; p = []; nome = null; vento = 0; }
export async function escreverNome(texto, cx, cy, larg, origens) {
  await document.fonts.load('800 100px Fraunces').catch(() => {});
  const o = document.createElement('canvas'), k = o.getContext('2d', { willReadFrequently: true });
  o.width = 1000; o.height = 330;
  k.font = '800 200px Fraunces, serif'; const m = k.measureText(texto).width;
  const fs = Math.min(290, 200 * 960 / m); k.font = `800 ${fs}px Fraunces, serif`; k.textAlign = 'center'; k.textBaseline = 'middle'; k.fillText(texto, 500, 165);
  const d = k.getImageData(0, 0, 1000, 330).data, pts = [], g = 11;
  for (let y = 0; y < 330; y += g) for (let x = 0; x < 1000; x += g) if (d[(y * 1000 + x) * 4 + 3] > 120) pts.push([x, y]);
  const s = larg / 1000;
  nome = pts.map(([x, y]) => {
    const q = origens[Math.floor(Math.random() * origens.length)];
    return { x0: q[0] + (Math.random() - .5) * 60, y0: q[1], x1: cx + (x - 500 + (Math.random() - .5) * 5) * s, y1: cy + (y - 165 + (Math.random() - .5) * 5) * s,
      k: 0, r: Math.max(1.5, 5 * s) * (.75 + Math.random() * .6), f: Math.random() * 6.3, c: Math.random() < .2 ? '#FF9F8C' : Math.random() < .3 ? '#FFFFFF' : '#FFD27A', b: (Math.random() - .5) * w * .5 };
  });
  nome.sort((a, b) => a.x1 - b.x1);
  nome.forEach((n, i) => gsap.to(n, { k: 1, duration: calmo ? .6 : 2.6 + Math.random() * 1.6, delay: i / nome.length * 3.6, ease: 'power2.inOut' }));
}
export function quadro(t, dt) {
  c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
  c.fillStyle = '#fff'; c.globalAlpha = .8;
  const lim = neve.length * forca.neve; c.beginPath();
  for (let i = 0; i < lim; i++) {
    const f = neve[i];
    f.y += (16 + f.r * 17) * dt; f.x += (Math.sin(t + f.f) * 12 + vento * f.r) * dt;
    if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; } if (f.x > w + 5) f.x = -5; if (f.x < -5) f.x = w + 5;
    c.moveTo(f.x + f.r, f.y); c.arc(f.x, f.y, f.r, 0, 6.283);
  }
  c.fill();
  // estrela cadente de vez em quando
  if (forca.ceu && forca.neve && !calmo) {
    if (!cad && (prox -= dt) < 0) { const e = Math.random() < .5; cad = { x: w * (e ? .05 + Math.random() * .35 : .6 + Math.random() * .35), y: h * (.03 + Math.random() * .13), vx: (e ? 1 : -1) * (w * .35 + 220), t: 0 }; prox = 5 + Math.random() * 7; }
    if (cad) { cad.t += dt; const k = cad.t / .9; if (k > 1) cad = null; else { cad.x += cad.vx * dt; cad.y += Math.abs(cad.vx) * .32 * dt; const L = cad.vx * .2, g = c.createLinearGradient(cad.x, cad.y, cad.x - L, cad.y - Math.abs(L) * .32); g.addColorStop(0, '#FFF6DC'); g.addColorStop(1, '#FFF6DC00'); c.globalAlpha = Math.sin(k * 3.14); c.strokeStyle = g; c.lineWidth = 2.6; c.lineCap = 'round'; c.beginPath(); c.moveTo(cad.x, cad.y); c.lineTo(cad.x - L, cad.y - Math.abs(L) * .32); c.stroke(); } }
  }
  for (let i = p.length; i--;) {
    const q = p[i]; q.t += dt; if (q.t > q.d) { p.splice(i, 1); continue; }
    q.vx *= 1 - 2.6 * dt; q.vy = q.vy * (1 - 2.6 * dt) + (q.g ?? 330) * dt; q.x += q.vx * dt; q.y += q.vy * dt;
    const k = 1 - q.t / q.d; c.globalAlpha = k; c.fillStyle = q.c;
    if (q.e) { const R = q.r * 3 * k; c.beginPath(); for (let j = 0; j < 8; j++) { const a = j * .7854, u = j % 2 ? R * .28 : R; c.lineTo(q.x + Math.cos(a) * u, q.y + Math.sin(a) * u); } c.fill(); }
    else { c.beginPath(); c.arc(q.x, q.y, q.r, 0, 6.283); c.fill(); }
  }
  if (nome) for (const n of nome) {
    if (!n.k) continue; const u = 1 - n.k, x = n.x0 * u + n.x1 * n.k + Math.sin(n.k * 3.14) * n.b, y = n.y0 * u + n.y1 * n.k;
    const br = .72 + .28 * Math.sin(t * 2.6 + n.f);
    c.fillStyle = n.c; c.globalAlpha = .17 * br; c.beginPath(); c.arc(x, y, n.r * 2.7, 0, 6.283); c.fill();
    c.globalAlpha = br; c.beginPath(); c.arc(x, y, n.r, 0, 6.283); c.fill();
  }
  c.globalAlpha = 1;
}
