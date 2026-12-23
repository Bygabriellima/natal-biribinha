import gsap from 'gsap';
import { leve } from './audio.js';
// Todo o desenho original: céu, montes, casas, árvores, presentes e o casal
export const NS = 'http://www.w3.org/2000/svg';
export function G(html = '', pai, cls) { const g = document.createElementNS(NS, 'g'); if (cls) g.setAttribute('class', cls); g.innerHTML = html; pai?.appendChild(g); return g; }
export const por = (g, x, y, s = 1) => { g.setAttribute('transform', `translate(${x} ${y}) scale(${s})`); return g; };
const R = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const monte = (y, amp, len, f) => x => y + Math.sin(x / len + f) * amp + Math.sin(x / len * 2.3 + f * 2) * amp * .35;
export function caminho(f, W) { let d = `M-60 1100L-60 ${f(-60)}`; for (let x = -40; x <= W + 60; x += 20) d += `L${x} ${f(x).toFixed(1)}`; return d + `L${W + 60} 1100Z`; }

export const DEFS = `<defs>
<linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1B1446"/><stop offset=".45" stop-color="#43308A"/><stop offset=".75" stop-color="#8A5AA8"/><stop offset="1" stop-color="#C77FA8"/></linearGradient>
<linearGradient id="ceu2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A2380" stop-opacity=".2"/><stop offset=".45" stop-color="#B9548F" stop-opacity=".75"/><stop offset=".75" stop-color="#FFA36B"/></linearGradient>
<radialGradient id="brilho"><stop offset="0" stop-color="#FFD27A" stop-opacity=".85"/><stop offset="1" stop-color="#FFD27A" stop-opacity="0"/></radialGradient>
<linearGradient id="feixe" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFE3A0" stop-opacity=".95"/><stop offset="1" stop-color="#FFE3A0" stop-opacity="0"/></linearGradient>
</defs>`;

export function ceu(W, claro = 0) {
  const r = R(77); let s = '';
  for (let i = 0; i < W / 14; i++) { const x = r() * W, y = r() * 520, k = r() * 2.2 + .8; s += `<circle class="pisca" cx="${x | 0}" cy="${y | 0}" r="${k.toFixed(1)}" opacity="${(.4 + r() * .6).toFixed(2)}"/>`; }
  return `<rect x="-60" y="-800" width="${W + 120}" height="800" fill="#1B1446"/><rect x="-60" y="-1" width="${W + 120}" height="1100" fill="url(#ceu)"/><rect class="claro" x="-60" y="-1" width="${W + 120}" height="1100" fill="url(#ceu2)" opacity="${claro}"/>
  <g fill="#FFF3E0">${s}</g>`;
}
export const lua = (x, y, r) => `<g transform="translate(${x} ${y})"><circle r="${r * 1.7}" fill="#FFF3E0" opacity=".07"/><circle r="${r * 1.32}" fill="#FFF3E0" opacity=".1"/><circle r="${r}" fill="#FFF0CF"/><circle cx="${-r * .3}" cy="${-r * .25}" r="${r * .2}" fill="#F3DBB0"/><circle cx="${r * .32}" cy="${r * .2}" r="${r * .27}" fill="#F3DBB0"/><circle cx="${-r * .2}" cy="${r * .5}" r="${r * .11}" fill="#F3DBB0"/></g>`;

export function pinheiro(x, y, s = 1, c = '#2F7D6B', c2 = '#24655B') {
  const an = (yy, w, h) => `<path d="M0 ${yy - h}Q${w * .32} ${yy - h * .3} ${w} ${yy}Q${w * .5} ${yy + 13} 0 ${yy + 9}Q${-w * .5} ${yy + 13} ${-w} ${yy}Q${-w * .32} ${yy - h * .3} 0 ${yy - h}Z" fill="${c}"/><path d="M0 ${yy - h}Q${w * .32} ${yy - h * .3} ${w} ${yy}Q${w * .5} ${yy + 13} 0 ${yy + 9}Z" fill="${c2}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="2" rx="46" ry="8" fill="#5b479a" opacity=".22"/><rect x="-7" y="-26" width="14" height="28" rx="4" fill="#6B4037"/>${an(-22, 50, 62)}${an(-56, 40, 56)}${an(-90, 29, 52)}<path d="M0-142Q8-120 18-106Q9-112 3-104Q-4-112-10-104Q-14-110-18-106Q-8-120 0-142Z" fill="#fff"/></g>`;
}
const neveBeira = (hw, y, n) => { let d = '', p = hw * 2 / n; for (let i = 0; i < n; i++) d += `q${-p / 2} ${i % 2 ? 17 : 25} ${-p} 0`; return d; };
export const PAREDES = ['#FF7A66', '#4FB6A8', '#FFB84D', '#F4668F', '#8E7BEE', '#F6E3C2', '#4C9BDB', '#E4577A', '#5FBF8A'];
export function casa(i, w, h, cor) {
  const t = i % 4, ap = w * (t === 1 ? .82 : .52), hw = w / 2 + 11; let teto, sombra, neve;
  if (t === 2) { // teto redondo
    const d = `M${-hw} ${-h}Q${-hw} ${-h - ap * 1.25} 0 ${-h - ap * 1.25}Q${hw} ${-h - ap * 1.25} ${hw} ${-h}Z`;
    teto = `<path d="${d}" fill="#4B357F"/>`; sombra = d; const k = hw * .93;
    neve = `<path d="M${-k} ${-h - ap * .5}Q${-hw * .85} ${-h - ap * 1.36} 0 ${-h - ap * 1.36}Q${hw * .85} ${-h - ap * 1.36} ${k} ${-h - ap * .5}${neveBeira(k, 0, 5)}Z" fill="#fff"/>`;
  } else {
    const d = `M${-hw} ${-h}L0 ${-h - ap}L${hw} ${-h}Z`, f = .64, k = hw * f + 4, y = -h - ap * (1 - f);
    teto = `<path d="${d}" fill="#4B357F" stroke="#4B357F" stroke-width="8" stroke-linejoin="round"/>`; sombra = d;
    neve = `<path d="M0 ${-h - ap - 7}L${k} ${y}${neveBeira(k, y, 4)}Z" fill="#fff" stroke="#fff" stroke-width="7" stroke-linejoin="round"/>`;
  }
  const jan = (x, y, a, b) => `<g transform="translate(${x} ${y})"><path class="jan" d="M${-a / 2} 0V${-b + a / 2}A${a / 2} ${a / 2} 0 0 1 ${a / 2} ${-b + a / 2}V0Z" fill="#2B2060"/><path d="M0 0V${-b}M${-a / 2} ${-b * .45}H${a / 2}" stroke="${cor}" stroke-width="3.5"/><rect x="${-a / 2 - 4}" y="-2" width="${a + 8}" height="7" rx="3" fill="#fff"/></g>`;
  let js = ''; const and = Math.max(1, Math.floor(h / 66)), a = Math.min(25, w * .2);
  for (let k = 0; k < and; k++) { const y = -h + 52 + k * 60; if (y > -34 && k) continue; js += jan(-w * .27, y, a, 36) + jan(w * .27, y, a, 36); }
  if (t !== 2) js += `<circle class="jan" cy="${-h - ap * .2}" r="${w * .06}" fill="#2B2060"/>`;
  const ph = Math.min(50, h * .42), pw = ph * .56;
  return `<ellipse class="brilho" cy="${-h * .55}" rx="${w * 1.05}" ry="${h * 1.1}" fill="url(#brilho)" opacity="0"/>
  <ellipse cy="3" rx="${w * .62}" ry="9" fill="#5b479a" opacity=".25"/><rect x="${w * .2}" y="${-h - ap * .95}" width="${w * .15}" height="${ap * .8}" rx="3" fill="#8D4A58"/><rect x="${w * .2 - 4}" y="${-h - ap * .95 - 9}" width="${w * .15 + 8}" height="12" rx="6" fill="#fff"/>
  <rect x="${-w / 2}" y="${-h - 2}" width="${w}" height="${h + 4}" rx="4" fill="${cor}"/><rect x="${w * .28}" y="${-h}" width="${w * .22}" height="${h}" fill="#3a1b5a" opacity=".12"/>${teto}${js}
  <path d="M${-pw / 2} 0V${-ph + pw / 2}A${pw / 2} ${pw / 2} 0 0 1 ${pw / 2} ${-ph + pw / 2}V0Z" fill="#5C3450"/><circle cx="${pw * .25}" cy="${-ph * .42}" r="2.6" fill="#FFC15A"/><circle cy="${-ph * .68}" r="${pw * .25}" fill="none" stroke="#5FBF8A" stroke-width="5"/>
  <g class="sombra" fill="#231A58" opacity=".5"><rect x="${-w / 2}" y="${-h - 2}" width="${w}" height="${h + 4}"/><path d="${sombra}"/></g>${neve}<path class="foco" opacity="0" d="M${-w / 2 - 10} 8V${-h - 8}H${w / 2 + 10}V8Z" fill="none" stroke="#fff" stroke-width="5"/>`;
}
export function acender(g, d = .5) {
  g.classList.add('acesa');
  gsap.to(g.querySelectorAll('.jan'), { fill: '#FFD978', duration: d }); gsap.to(g.querySelector('.sombra'), { opacity: 0, duration: d });
  gsap.fromTo(g.querySelector('.brilho'), { opacity: 1 }, { opacity: .5, duration: d * 3 });
}
export function apagar(g, d = .25) {
  g.classList.remove('acesa');
  gsap.to(g.querySelectorAll('.jan'), { fill: '#2B2060', duration: d }); gsap.to(g.querySelector('.sombra'), { opacity: .5, duration: d }); gsap.to(g.querySelector('.brilho'), { opacity: 0, duration: d });
}

export const presente = (a = '#FF6F59', b = '#FFE3A0', t = 60) => `<g transform="scale(${t / 60})"><rect x="-30" y="-48" width="60" height="48" rx="5" fill="${a}"/><rect x="12" y="-48" width="18" height="48" rx="5" fill="#3a1b5a" opacity=".15"/><rect x="-7" y="-48" width="14" height="48" fill="${b}"/><rect x="-34" y="-56" width="68" height="15" rx="5" fill="${a}"/><rect x="-7" y="-56" width="14" height="15" fill="${b}"/><path d="M0-56C-10-82-34-76-26-62C-22-55-8-55 0-56C8-55 22-55 26-62C34-76 10-82 0-56Z" fill="${b}"/><circle cy="-57" r="6" fill="${b}"/></g>`;
export const biribinha = `<g><path d="M0-4C-5-14-12-22-15-26L-6-23L-2-29L2-23L9-28L8-19C6-14 3-9 0-4Z" fill="#FFF3E0"/><circle r="9" fill="#FFF3E0"/><path d="M-9 0A9 9 0 0 0 9 0Z" fill="#FF6F59"/></g>`;
export const estrela = (r, c = '#FFC15A', c2 = '#FFDD94') => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .48 : r; d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return `<path d="${d}Z" fill="${c}" stroke="${c}" stroke-width="${r * .22}" stroke-linejoin="round"/><circle r="${r * .3}" fill="${c2}"/>`; };
export const CORACAO = 'M0 18C-30-2-26-26-12-26C-5-26-1-21 0-16C1-21 5-26 12-26C26-26 30-2 0 18Z';
export const img = (src, w, h) => `<image href="./${src}.svg" x="${-w / 2}" y="${-h}" width="${w}" height="${h}" preserveAspectRatio="xMidYMax meet"/>`;

// Enfeites: desenhados pendurados a partir de (0,0)
const bola = (c, d) => `<rect x="-5" y="-2" width="10" height="8" rx="2" fill="#FFC15A"/><circle cy="24" r="20" fill="${c}"/>${d}<circle cx="-7" cy="17" r="4.5" fill="#fff" opacity=".6"/>`;
export const ENFEITES = [
  bola('#FF6F59', '<path d="M-19 20Q0 30 19 20V28Q0 38-19 28Z" fill="#FFF3E0"/>'),
  bola('#F4B942', '<path d="M0 12L4 20L12 21L6 27L8 35L0 31L-8 35L-6 27L-12 21L-4 20Z" fill="#fff"/>'),
  `<g transform="translate(0 26)"><path d="${CORACAO}" fill="#F4668F"/><circle cx="-11" cy="-15" r="4" fill="#fff" opacity=".6"/></g>`,
  bola('#8E7BEE', '<g fill="#FFF3E0"><circle cx="-8" cy="30" r="3"/><circle cx="4" cy="24" r="3"/><circle cx="10" cy="34" r="3"/><circle cx="0" cy="38" r="2.4"/></g>'),
  `<g transform="translate(0 46)">${img('objetos/cookie-man', 46, 50)}</g>`,
  `<g transform="translate(0 50)">${img('objetos/candycane-red', 40, 54)}</g>`,
  `<g transform="translate(0 30) scale(1.25)">${biribinha}</g>`,
];
// Árvore dela: base em (0,0), topo em (0,-520)
export function arvore() {
  const c = [[-40, 190, 200], [-150, 158, 190], [-255, 124, 170], [-350, 88, 165]];
  const an = ([y, w, h], i) => `<path d="M0 ${y - h}Q${w * .3} ${y - h * .3} ${w} ${y}Q${w * .8} ${y + 26} ${w * .55} ${y + 9}Q${w * .3} ${y + 34} 0 ${y + 15}Q${-w * .3} ${y + 34} ${-w * .55} ${y + 9}Q${-w * .8} ${y + 26} ${-w} ${y}Q${-w * .3} ${y - h * .3} 0 ${y - h}Z" fill="${['#1F6B5C', '#277B67', '#2F8B72', '#3A9B7E'][i]}"/><path d="M0 ${y - h}Q${w * .3} ${y - h * .3} ${w} ${y}Q${w * .8} ${y + 26} ${w * .55} ${y + 9}Q${w * .3} ${y + 34} 0 ${y + 15}Z" fill="#123C4A" opacity=".16"/>`;
  let l = '';
  c.forEach(([y, w], j) => { const n = 9 - j * 2; for (let i = 0; i < n; i++) { const u = i / (n - 1) * 2 - 1; l += `<circle class="lampada" cx="${(u * w * .8).toFixed(0)}" cy="${(y - 26 + (1 - u * u) * 24).toFixed(0)}" r="6" fill="${['#FFD978', '#FF9F8C', '#FFF3E0'][i % 3]}"/>`; } });
  return `<ellipse class="brilho" cy="-230" rx="330" ry="360" fill="url(#brilho)" opacity="0"/><ellipse cy="6" rx="170" ry="20" fill="#5b479a" opacity=".28"/><rect x="-22" y="-50" width="44" height="56" rx="8" fill="#6B4037"/>${c.map(an).join('')}<g class="luzes" opacity=".35">${l}</g><g class="enf"></g><g class="topo" transform="translate(0 -522)"></g>`;
}
export const naArvore = (x, y) => y > -500 && y < -20 && Math.abs(x) < 16 + (y + 510) * .37;
export function enfeitar(gA, e) { const g = G(`<g class="bal">${ENFEITES[e.t]}</g>`, gA.querySelector('.enf')); por(g, e.x, e.y - 14, .95); return g.firstChild; }

// ---------- O casal ----------
const BOCAS = {
  feliz: '<path d="M-17-222Q0-219 17-222Q14-201 0-201Q-14-201-17-222Z" fill="#7A2436"/><path d="M-15-221Q0-218 15-221Q14-214 0-213.500Q-14-214-15-221Z" fill="#fff"/>',
  ooh: '<ellipse cy="-212" rx="8" ry="10" fill="#7A2436"/>',
  triste: '<path d="M-12-206Q0-218 12-206" fill="none" stroke="#7A2436" stroke-width="5" stroke-linecap="round"/>',
  doce: '<path d="M-14-218Q0-203 14-218" fill="none" stroke="#7A2436" stroke-width="5" stroke-linecap="round"/>',
};
const cachos = (l, c, r = 17) => l.map(([x, y, k = 1]) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="${c}"/>`).join('');
const riscos = l => l.map(([x, y]) => `<path d="M${x - 7} ${y + 3}a7.500 7.500 0 1 1 9 6" fill="none" stroke="#8A5236" stroke-width="3" stroke-linecap="round"/>`).join('');
// Roupas que ela escolhe no capítulo 15
export const CORES = { ela: [['#FF6F59', '#E2503F'], ['#F4668F', '#D9487A'], ['#8E5BD6', '#7443BC'], ['#3E8FD0', '#2F74AE'], ['#2F8B72', '#236E5B'], ['#D8333C', '#B3242E']], ele: [['#2F8B72', '#236E5B'], ['#D8433C', '#B53430'], ['#3E6FC0', '#2F589E'], ['#7A56C4', '#6342A8'], ['#E39A2E', '#C47F1C'], ['#3A3450', '#2A263C']] };
export const CHAPEUS = ['', `<path d="M-46-272C-42-334 14-350 48-326C66-314 72-296 70-280C60-296 50-300 42-296Q48-284 46-272Z" fill="#E23B3B"/><circle cx="70" cy="-276" r="13" fill="#fff"/><rect x="-56" y="-286" width="112" height="24" rx="12" fill="#fff"/>`,
  `<path d="M-36-284L-44-330L-20-308L0-340L20-308L44-330L36-284Q0-276-36-284Z" fill="#FFC15A"/><circle cy="-300" r="6" fill="#FF6F59"/><circle cx="-20" cy="-297" r="4.500" fill="#4FB6A8"/><circle cx="20" cy="-297" r="4.500" fill="#4FB6A8"/>`,
  `<path d="M-50-272C-54-330 54-330 50-272Z" fill="#4C9BDB"/><path d="M-30-312L-24-276M0-318V-276M30-312L24-276" stroke="#8CC4EE" stroke-width="7"/><rect x="-56" y="-286" width="112" height="22" rx="10" fill="#8CC4EE"/><circle cy="-322" r="15" fill="#FFF3E0"/>`,
  `<path d="M-34-284V-342H34V-284Z" fill="#3A2B66"/><path d="M-34-302H34V-288H-34Z" fill="#FF6F59"/><rect x="-56" y="-290" width="112" height="13" rx="6" fill="#3A2B66"/>`,
  `<g transform="translate(34 -292) rotate(16)"><path d="M0 0C-34-26-50 0-40 20C-28 30-10 14 0 6C10 14 28 30 40 20C50 0 34-26 0 0Z" fill="#E23B3B"/><circle cy="4" r="9" fill="#B3242E"/></g>`];
export const ROUPA = { ela: { cor: 0, chapeu: 0 }, ele: { cor: 0, chapeu: 0 } };
export class Pessoa {
  constructor(quem, pai, { velho = false } = {}) {
    const ela = this.ela = quem === 'ela', rp = ROUPA[quem], pele = ela ? '#F0C5A3' : '#FAD8C1', somb = ela ? '#DBA684' : '#EDB99C', [roupa, roupa2] = CORES[quem][rp.cor] || CORES[quem][0], calca = ela ? '#3C2A6E' : '#37427A';
    const perna = `<path d="M0 0V72" stroke="${calca}" stroke-width="24" stroke-linecap="round"/><path d="M-13 66H12V80Q30 82 30 94V97H-13Z" fill="${ela ? '#7A3B2E' : '#4A2E2A'}"/><rect x="-15" y="60" width="29" height="13" rx="6" fill="${ela ? '#FFF3E0' : '#5d3b35'}"/>`;
    const braco = `<path d="M0 0V54" stroke="${roupa2}" stroke-width="25" stroke-linecap="round"/><rect x="-15" y="50" width="30" height="13" rx="6" fill="#FFF3E0"/><circle cy="73" r="14" fill="${ela ? '#FFC15A' : '#FF9F5A'}"/>`;
    const corpo = ela
      ? `<path d="M-34-186Q0-196 34-186Q44-150 60-82Q0-62-60-82Q-44-150-34-186Z" fill="${roupa}"/><path d="M12-190L34-186Q44-150 60-82Q40-75 18-73Z" fill="${roupa2}" opacity=".45"/><path d="M-60-88Q0-66 60-88L62-74Q0-52-62-74Z" fill="#FFF3E0"/><circle cx="0" cy="-140" r="5" fill="#FFF3E0"/><circle cx="0" cy="-114" r="5" fill="#FFF3E0"/>`
      : `<path d="M-40-186Q0-196 40-186Q48-140 46-84Q0-76-46-84Q-48-140-40-186Z" fill="${roupa}"/><path d="M-45-146L-30-132L-15-146L0-132L15-146L30-132L45-146V-130L30-116L15-130L0-116L-15-130L-30-116L-45-130Z" fill="#FFF3E0"/><path d="M-46-92Q0-84 46-92V-80Q0-71-46-80Z" fill="${roupa2}"/>`;
    const gola = ela ? `<path d="M-38-188Q0-170 38-188Q42-168 30-166Q0-156-30-166Q-42-168-38-188Z" fill="#FFC15A"/><path d="M14-170L30-168L36-122L16-120Z" fill="#F2A93B"/><path d="M17-122v9M24-122v9M31-123v9" stroke="#F2A93B" stroke-width="4"/>` : `<path d="M-28-189Q0-176 28-189V-178Q0-166-28-178Z" fill="${roupa2}"/>`;
    const tras = ela ? cachos([[-50, -268], [-62, -246, 1.1], [-68, -222, 1.12], [-68, -197, 1.12], [-54, -178, 1.05], [-36, -180, 1.1], [50, -268], [62, -246, 1.1], [68, -222, 1.12], [68, -197, 1.12], [54, -178, 1.05], [36, -180, 1.1], [-34, -288, 1.1], [-12, -298, 1.15], [12, -298, 1.15], [34, -288, 1.1], [0, -270, 2]], '#3B2119', 19) + riscos([[-66, -222], [-62, -196], [66, -220], [61, -194], [-52, -250], [52, -250]]) : '';
    const frente = ela
      ? cachos([[-44, -260, .8], [-31, -276, .95], [-13, -285, 1], [7, -286, 1], [26, -279, .95], [42, -263, .82]], '#4A2A1F', 17) + riscos([[-29, -277], [-8, -287], [17, -284], [37, -266]]) + `<g transform="translate(-42 -274) rotate(-18)">${estrela(10)}</g><circle cx="-51" cy="-216" r="4.500" fill="#FFC15A"/><circle cx="51" cy="-216" r="4.500" fill="#FFC15A"/>`
      : `<path d="M-51.500-240C-55-272-32-291 0-291C32-291 55-272 51.500-240Q47-241 46-250Q43-266 30-268Q0-273-30-268Q-43-266-46-250Q-47-241-51.500-240Z" fill="#5B4234"/><path d="M-51.500-240Q-52-226-48-222Q-45-232-46-250ZM51.500-240Q52-226 48-222Q45-232 46-250Z" fill="#5B4234" opacity=".45"/><g fill="#7a5c4a">${[[-28, -277], [-14, -282], [0, -284], [14, -282], [28, -277], [-7, -276], [7, -276], [-21, -272], [21, -272], [-39, -265], [39, -265]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.700"/>`).join('')}</g>`;
    const orelha = ela ? '' : `<circle cx="-51" cy="-232" r="11" fill="${pele}"/><circle cx="51" cy="-232" r="11" fill="${somb}"/>`;
    const sob = ela ? '#3B2119' : '#5B4234';
    const envelhece = h => velho ? h.replaceAll('#3B2119', '#CFC8DC').replaceAll('#4A2A1F', '#E6E1EE').replaceAll('#8A5236', '#AFA6C2').replaceAll('#5B4234', '#D5CFE0').replaceAll('#7a5c4a', '#B9B1C8') : h;
    const oculos = velho ? '<g fill="#ffffff33" stroke="#4B357F" stroke-width="4"><circle cx="-19" cy="-238" r="14"/><circle cx="19" cy="-238" r="14"/><path d="M-5-240Q0-244 5-240" fill="none"/></g>' : '';
    this.root = G(envelhece(`<ellipse class="chao" cy="2" rx="62" ry="10" fill="#4a3890" opacity=".28"/><g class="vira"><g class="pula">
      <g transform="translate(-19 -97)"><g class="pE">${perna}</g></g><g transform="translate(19 -97)"><g class="pD">${perna}</g></g>
      <g class="cabT">${tras}</g><g transform="translate(-36 -168)"><g class="bE">${braco}</g></g>${corpo}<g transform="translate(36 -168)"><g class="bD">${braco}</g></g>
      <g class="cab"><rect x="-13" y="-196" width="26" height="22" rx="8" fill="${somb}"/>${orelha}<circle cy="-236" r="51" fill="${pele}"/>
        <ellipse cx="-31" cy="-219" rx="9" ry="6.500" fill="#FF6F59" opacity=".38"/><ellipse cx="31" cy="-219" rx="9" ry="6.500" fill="#FF6F59" opacity=".38"/>
        <g class="olhos"><circle cx="-19" cy="-238" r="6.500" fill="#2B1626"/><circle cx="19" cy="-238" r="6.500" fill="#2B1626"/><circle cx="-17" cy="-240.500" r="2.200" fill="#fff"/><circle cx="21" cy="-240.500" r="2.200" fill="#fff"/>${ela ? '<path d="M-25-243l-6-4M-22-246l-4-6M25-243l6-4M22-246l4-6" stroke="#2B1626" stroke-width="3" stroke-linecap="round"/>' : ''}</g>
        <path class="sobr" d="M-27-255Q-19-260-12-256M27-255Q19-260 12-256" fill="none" stroke="${sob}" stroke-width="${ela ? 3.5 : 5}" stroke-linecap="round"/>
        <path d="M-3-232Q4-222-3-222" fill="none" stroke="${somb}" stroke-width="4" stroke-linecap="round"/><g class="boca">${BOCAS.feliz}</g>${frente}${oculos}<g class="acess"${ela ? ' transform="translate(0 -9)"' : ''}>${CHAPEUS[rp.chapeu] || ''}</g><g class="chapeu"></g></g>${gola}<g class="mao"></g>
      </g></g>`), pai, 'pessoa');
    for (const k of ['vira', 'pula', 'pE', 'pD', 'bE', 'bD', 'cab', 'cabT', 'olhos', 'boca', 'chapeu', 'mao', 'chao']) this[k] = this.root.querySelector('.' + k);
    gsap.set([this.pE, this.pD, this.bE, this.bD, this.vira, this.pula], { svgOrigin: '0 0' });
    gsap.set(this.bE, { rotation: 14 }); gsap.set(this.bD, { rotation: -14 });
    gsap.set([this.cab, this.cabT], { svgOrigin: '0 -190' });
    gsap.to([this.cab, this.cabT], { y: 2.5, duration: 1.3, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.set(this.olhos, { svgOrigin: '0 -238' });
    gsap.timeline({ repeat: -1, repeatDelay: 2.4 + Math.random() * 2 }).to(this.olhos, { scaleY: .1, duration: .07 }).to(this.olhos, { scaleY: 1, duration: .09 });
  }
  em(x, y, s = 1) { this.x = x; this.y = y; gsap.set(this.root, { x, y, scale: s, svgOrigin: '0 0' }); return this; }
  humor(m) { this.boca.innerHTML = BOCAS[m]; if (m === 'ooh') leve(['susto1', 'susto2', 'susto3'], .22, 600); else if (m === 'triste') leve(['aff'], .25, 900); return this; }
  lado(d) { gsap.to(this.vira, { scaleX: d, duration: .15 }); return this; }
  bracos(e, d, dur = .35) { gsap.killTweensOf([this.bE, this.bD]); gsap.to(this.bE, { rotation: e, duration: dur, ease: 'back.out(2)' }); gsap.to(this.bD, { rotation: d, duration: dur, ease: 'back.out(2)' }); return this; }
  andar(on) {
    if (on && !this._a) {
      this._a = gsap.timeline({ repeat: -1, yoyo: true, defaults: { duration: .19, ease: 'sine.inOut' } }).fromTo(this.pE, { rotation: 27 }, { rotation: -27 }, 0).fromTo(this.pD, { rotation: -27 }, { rotation: 27 }, 0);
      this._b = gsap.to(this.pula, { y: -9, duration: .095, repeat: -1, yoyo: true });
    } else if (!on && this._a) { this._a.kill(); this._b.kill(); this._a = null; gsap.to([this.pE, this.pD], { rotation: 0, duration: .15 }); gsap.to(this.pula, { y: 0, duration: .1 }); }
    return this;
  }
  ir(x, dur, y = this.y) {
    this.lado(x < this.x ? -1 : 1).andar(true); this.x = x; this.y = y; for (let i = 0; i * .27 < dur; i++) gsap.delayedCall(i * .27, () => leve(['neve-toque'], .13, 110));
    return new Promise(ok => gsap.to(this.root, { x, y, duration: dur, ease: 'none', onComplete: () => { this.andar(false); ok(); } }));
  }
  pular(n = 1, a = 46) { leve(['pulo1', 'pulo2'], .16, 500); if (n > 2) leve(['oba1', 'oba2', 'oba3'], .2, 1500); gsap.timeline({ repeat: n - 1 }).to(this.pula, { y: -a, duration: .22, ease: 'power2.out' }).to(this.pula, { y: 0, duration: .22, ease: 'power2.in' }); return this; }
  acenar() { gsap.killTweensOf(this.bD); gsap.timeline().to(this.bD, { rotation: -150, duration: .3 }).to(this.bD, { rotation: -120, duration: .16, repeat: 5, yoyo: true }).to(this.bD, { rotation: -14, duration: .3 }); return this; }
}

// Aurora: cortinas de luz feitas de faixas verticais que balançam devagar
export function aurora(W, y = 330) {
  const cor = (id, c, o) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="0"/><stop offset=".72" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
  const f = (id, d, fase, L) => { let s = ''; for (let x = -40, i = 0; x < W + 40; x += 13, i++) { const b = y + d + Math.sin(x / 95 + fase) * 34 + Math.sin(x / 37 + fase) * 9, h = L * (.72 + .28 * Math.sin(i * 1.7 + fase)); s += `<rect x="${x}" y="${(b - h).toFixed(1)}" width="13.4" height="${h.toFixed(1)}" fill="url(#${id})" opacity="${(.5 + .5 * Math.abs(Math.sin(x / 150 + fase))).toFixed(2)}"/>`; } return `<g class="aur">${s}</g>`; };
  return `<defs>${cor('aur1', '#5EE6B8', .5)}${cor('aur2', '#C77BF0', .42)}</defs>${f('aur2', -50, 2, 190)}${f('aur1', 0, 0, 170)}`;
}
