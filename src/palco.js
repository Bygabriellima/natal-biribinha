import gsap from 'gsap';
import { G, DEFS, ROUPA, biribinha } from './arte.js';
import * as fx from './fx.js';
import { som, musica, ambiente, fala, sopro, leve } from './audio.js';
// Palco: tamanho do mundo, troca de cena, legendas, cartões
export const mundo = document.getElementById('mundo');
const leg = document.getElementById('legenda'), hud = document.getElementById('hud'), iris = document.getElementById('iris');
export const painel = document.getElementById('painel');
export const V = { W: 462, H: 1000, s: 1, pe: true };
export const estado = { enfeites: [], avulso: false, viu: false, cena: null, segredos: [] };
try { Object.assign(estado, JSON.parse(localStorage.getItem('biribinha') || '{}'), { avulso: false }); } catch {}
if (estado.roupa) for (const q of ['ela', 'ele']) Object.assign(ROUPA[q], estado.roupa[q]);
export const salvar = () => { try { localStorage.setItem('biribinha', JSON.stringify({ enfeites: estado.enfeites, viu: estado.viu, cena: estado.cena, segredos: estado.segredos, roupa: ROUPA })); } catch {} };
export const toque = matchMedia('(pointer:coarse)').matches;
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;

let cenas = {}, atual = null, indo = false, pend = null, passos = [], ctl = new AbortController();
export const registrar = c => { cenas = c; };
export const aoQuadro = f => passos.push(f);
export const ouvir = (el, ev, f, o = {}) => el.addEventListener(ev, f, { ...o, signal: ctl.signal });
export function medir() {
  const w = innerWidth, h = innerHeight;
  V.W = Math.max(462, Math.round(1000 * w / h)); V.s = Math.max(w / V.W, h / 1000); V.pe = V.W < 760;
  V.dx = (w - V.W * V.s) / 2; V.dy = h - 1000 * V.s;
  mundo.setAttribute('viewBox', `0 0 ${V.W} 1000`); fx.ajustar();
}
export const tela = (x, y) => [x * V.s + V.dx, y * V.s + V.dy];
export const ponto = e => ({ x: (e.clientX - V.dx) / V.s, y: (e.clientY - V.dy) / V.s });
export const estouro = (x, y, n, f) => fx.estouro(...tela(x, y), n, f);
export const espera = s => new Promise(ok => gsap.delayedCall(s, ok));
export const anima = (alvo, v) => new Promise(ok => gsap.to(alvo, { ...v, onComplete: ok }));

// Íris: fecha num círculo e abre de novo
const [i1, i2] = iris.children;
function abrirIris(abre, cx = innerWidth / 2, cy = innerHeight * .6) {
  const m = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 40, L = m * 2 + 200, o = { r: abre ? 0 : m };
  const poe = () => { [i1, i2].forEach((c, i) => { c.setAttribute('cx', cx); c.setAttribute('cy', cy); c.setAttribute('stroke-width', L); c.setAttribute('r', Math.max(0, o.r) + L / 2 + (i ? 26 * Math.min(1, o.r / 60) : 0)); }); };
  iris.style.display = 'block'; poe();
  if (calmo) { o.r = abre ? m : 0; poe(); iris.style.display = abre ? 'none' : 'block'; return Promise.resolve(); }
  return anima(o, { r: abre ? m : 0, duration: abre ? .75 : .5, ease: abre ? 'power2.out' : 'power2.in', onUpdate: poe }).then(() => { if (abre) iris.style.display = 'none'; });
}
export const CAPS = { h1: 'A noite em que tudo apagou', h2: 'O vento', hk: 'O biscoito fujão', hy: 'O gigante da montanha', hd: 'Ladeira abaixo', hs: 'A banda sem música', hf: 'Os bilhetes na floresta', hg: 'Guerra de neve', hq: 'Chocolate quente', ho: 'O correio do Natal', hi: 'O lago congelado', hr: 'O trem perdido', hp: 'Papai Noel dormiu', hc: 'O relógio parado', hv: 'Roupa de festa', ha: 'A nossa árvore', h4: 'A estrela', final: 'O maior presente do mundo', hm: 'Meia-noite', hz: 'Muitos Natais depois' };
export const TOTAL = Object.keys(CAPS).length;
async function capitulo(nome) {
  const c = document.createElement('div'); c.id = 'capitulo'; c.innerHTML = `<span>Capítulo ${Object.keys(CAPS).indexOf(nome) + 1}</span><b>${CAPS[nome]}</b>${nome === 'h1' ? '<em>Tem uma biribinha dourada escondida em cada capítulo.</em>' : ''}`;
  document.getElementById('app').append(c); som('capitulo', .4); await anima(c, { startAt: { opacity: 0 }, opacity: 1, duration: .5 }); await espera(nome === 'h1' ? 3.4 : 1.7); await anima(c, { opacity: 0, duration: .35 }); c.remove();
}
// Uma biribinha dourada escondida por capítulo
const ONDE = { h1: [.08, 640], h2: [.93, 420], hk: [.44, 700], hy: [.1, 560], hd: [.92, 620], hs: [.5, 330], hf: [.12, 690], hg: [.9, 500], hq: [.09, 660], ho: [.5, 330], hi: [.88, 610], hr: [.1, 560], hp: [.55, 700], hc: [.12, 640], hv: [.91, 330], ha: [.1, 600], h4: [.9, 640], final: [.09, 560], hm: [.88, 330], hz: [.12, 420] };
function segredo(nome, cam) {
  if (estado.segredos.includes(nome)) return; const [x, y] = ONDE[nome];
  const g = G(`<g class="b"><circle r="30" fill="transparent"/><circle class="h" r="20" fill="#FFD27A" opacity=".25"/><g transform="translate(0 7) scale(.85)">${biribinha.replaceAll('#FFF3E0', '#FFD978').replaceAll('#FF6F59', '#E39A2E')}</g></g>`, cam); g.style.cursor = 'pointer'; g.setAttribute('transform', `translate(${x * V.W} ${y})`); g.setAttribute('class', 'segredo');
  const b = g.firstChild; gsap.fromTo(b, { rotation: -14, svgOrigin: '0 0' }, { rotation: 14, duration: .5, yoyo: true, repeat: -1, repeatDelay: .25, ease: 'sine.inOut' }); gsap.to(g.querySelector('.h'), { opacity: .7, duration: .8, yoyo: true, repeat: -1 });
  ouvir(g, 'pointerdown', e => { e.stopPropagation(); if (estado.segredos.includes(nome)) return; estado.segredos.push(nome); salvar(); estouro(x * V.W, y, 80, 1.5); som('uau', .5); som('sino1', .25); g.remove(); const n = estado.segredos.length; aviso(n === TOTAL ? 'Todas as biribinhas! A carta secreta está na festa.' : `Biribinha dourada: ${n} de ${TOTAL}`); });
}
export function aviso(t) { const d = document.createElement('div'); d.className = 'aviso'; d.textContent = t; document.getElementById('app').append(d); gsap.timeline({ onComplete: () => d.remove() }).from(d, { y: 60, opacity: 0, duration: .4, ease: 'back.out(1.7)' }).to(d, { opacity: 0, duration: .4, delay: 2.4 }); }
// Direção por arrasto, toque ou setas: 0 cima, 1 direita, 2 baixo, 3 esquerda
export function direcao(onde, f) {
  let o = null, foi = false; const eixo = (dx, dy) => Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 1 : 3) : (dy > 0 ? 2 : 0);
  ouvir(mundo, 'pointerdown', e => { o = ponto(e); foi = false; }); ouvir(window, 'pointerup', e => { if (o && !foi) { const c = onde(), q = ponto(e); if (Math.hypot(q.x - c.x, q.y - c.y) > 24) f(eixo(q.x - c.x, q.y - c.y), true); } o = null; });
  ouvir(window, 'pointermove', e => { if (!o) return; const q = ponto(e), dx = q.x - o.x, dy = q.y - o.y; if (Math.hypot(dx, dy) > 30) { foi = true; o = q; f(eixo(dx, dy), false); } });
  ouvir(window, 'keydown', e => { const i = ['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].indexOf(e.key); if (i >= 0 && !e.repeat) { e.preventDefault(); f(i, false); } });
}
const FOGO = ['lareira', .3], SERRA = ['serra', .16], AMB = { hk: FOGO, jm: FOGO, hq: FOGO, jq: FOGO, hv: FOGO, jv: FOGO, hy: SERRA, jb: SERRA, hd: SERRA, hf: SERRA, jl: SERRA, hi: SERRA, ji: SERRA, hr: SERRA, h2: SERRA, jt: ['esqui', .16], jw: SERRA }, SEMCEU = ['ji', 'jr', 'jt'];
export async function ir(nome, foco, { refaz } = {}) {
  if (indo) { pend = nome; return; }
  indo = true; atual = nome; sopro(false);
  await abrirIris(false, ...(foco || []));
  gsap.globalTimeline.getChildren(true, true, true).forEach(t => t.kill()); // para tudo da cena anterior
  if (!estado.avulso) { estado.cena = ['capa', 'festa'].includes(nome) ? (nome === 'festa' ? null : estado.cena) : nome; salvar(); }
  ctl.abort(); ctl = new AbortController(); passos = []; soltar = null;
  leg.innerHTML = ''; painel.innerHTML = ''; hud.hidden = true; mundo.style.cursor = ''; fx.limpar(); fx.forca.neve = 1; fx.forca.ceu = SEMCEU.includes(nome) ? 0 : 1; ambiente(...(AMB[nome] || [null]));
  medir(); mundo.innerHTML = DEFS; leg.style.top = ''; if (CAPS[nome] && !estado.avulso && !refaz) await capitulo(nome); const cam = G('', mundo, 'cam');
  cenas[nome](cam); if (CAPS[nome] && !estado.avulso) segredo(nome, cam);
  sopro(true); await abrirIris(true); indo = false;
  if (pend) { const p = pend; pend = null; ir(p); }
}
let antW = innerWidth, antH = innerHeight, tz;
addEventListener('resize', () => { clearTimeout(tz); tz = setTimeout(() => {
  const dw = Math.abs(innerWidth - antW), dh = Math.abs(innerHeight - antH);
  if (dw < 2 && dh < 130 && dh < innerHeight * .2) { medir(); return; } // só a barra do navegador
  antW = innerWidth; antH = innerHeight; if (atual) ir(atual, null, { refaz: true });
}, 250); });
gsap.ticker.lagSmoothing(200, 33);
gsap.ticker.add((t, ms) => { const dt = Math.min(ms / 1000, .05); for (const f of passos) f(dt, t); fx.quadro(t, dt); });

// Legenda: passa sozinha, toque adianta
let soltar = null, corta = null;
const NOMES = { ele: 'Ele', ela: 'Biribinha', noel: 'Mamãe Noel', yeti: 'Gigante', banda: 'A banda', bilhete: 'Bilhete', carta: 'Cartinha', correio: 'Carteiro', urso: 'Maquinista', noelzao: 'Papai Noel' };
export function diz(txt, { quem, dur, fica } = {}) {
  return new Promise(ok => {
    fala(quem, txt); corta?.(); const id = quem === 'ele' ? 'ele' : quem === 'ela' ? '' : 'outro';
    leg.innerHTML = `${quem ? `<span class="quem ${id}">${NOMES[quem]}</span><br>` : ''}<span class="t">${txt}</span>`;
    gsap.fromTo(leg.lastChild, { opacity: 0 }, { opacity: 1, duration: .35 });
    let livre = false; const t0 = performance.now();
    corta = () => { if (livre) return; livre = true; d.kill(); gsap.killTweensOf(leg); ok(); };
    const fim = () => { if (livre) return; livre = true; d.kill(); soltar = null; if (fica) return ok(); gsap.to(leg, { opacity: 0, duration: .2, onComplete: () => { leg.innerHTML = ''; leg.style.opacity = 1; ok(); } }); };
    gsap.killTweensOf(leg);
    leg.style.opacity = 1;
    const d = gsap.delayedCall(dur || 1.9 + txt.length * .058, fim);
    soltar = () => { if (performance.now() - t0 > 450) fim(); };
  });
}
export const calar = () => { corta?.(); leg.innerHTML = ''; };
let bx = 0, by = 0; addEventListener('pointermove', e => { if (Math.hypot(e.clientX - bx, e.clientY - by) < 26) return; bx = e.clientX; by = e.clientY; fx.brilho(bx, by); }, { passive: true });
addEventListener('pointerdown', e => fx.brilho(e.clientX, e.clientY, 9), { passive: true });
document.getElementById('app').addEventListener('pointerdown', e => { if (!e.target.closest('button,a,.cartao,.carta')) soltar?.(); });
addEventListener('keydown', e => { if ([' ', 'Enter', 'ArrowRight'].includes(e.key) && !e.target.closest?.('button,a,[tabindex]')) soltar?.(); });

export function botao(txt, f, cls = '') { const b = document.createElement('button'); b.className = 'bt ' + cls; b.textContent = txt; b.addEventListener('click', e => { som('clique'); f(e); }); return b; }
export function convite(titulo, texto) {
  return new Promise(ok => {
    const c = document.createElement('section'); c.className = 'cartao'; c.innerHTML = `<h2>${titulo}</h2><p>${texto}</p>`;
    const b = botao('Jogar', () => { b.disabled = true; gsap.to(c, { y: -40, opacity: 0, duration: .25, onComplete: () => { c.remove(); ok(); } }); });
    c.append(b); painel.append(c); som('bolha', .35); gsap.from(c, { y: 60, scale: .9, opacity: 0, duration: .5, ease: 'back.out(1.6)' }); b.focus({ preventScroll: true });
  });
}
export function placar(nome, total) {
  hud.hidden = false; hud.innerHTML = `<span>${nome}</span><i><b></b></i><span class="n">0/${total}</span>`;
  const meio = Math.ceil(total / 2); let foi = false;
  return n => { if (n >= meio && !foi && total > 5) { foi = true; som('metade', .3); gsap.fromTo(hud, { scale: 1.12 }, { scale: 1, duration: .5, ease: 'elastic.out(1.5,.4)' }); } hud.querySelector('b').style.transform = `scaleX(${Math.min(1, n / total)})`; hud.querySelector('.n').textContent = `${Math.min(n, total)}/${total}`; };
}
export async function venceu(txt, x = V.W / 2, y = 420) {
  hud.hidden = true; som('vitoria', .5); leve(['viva1', 'viva2', 'viva3'], .35);
  for (let i = 0; i < 6; i++) gsap.delayedCall(i * .22, () => estouro(x + (Math.random() - .5) * V.W * .8, y + (Math.random() - .5) * 260, 40, 1.2));
  await diz(txt, { dur: 3 });
}
export { musica };
