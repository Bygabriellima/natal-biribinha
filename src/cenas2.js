import gsap from 'gsap';
import * as A from './arte.js';
import { G, por, img, Pessoa } from './arte.js';
import * as P from './palco.js';
import { V, estado, diz, espera, anima, estouro, ir } from './palco.js';
import { som, musica, nota, proximaNota } from './audio.js';
import { forca } from './fx.js';
import { auroraEm, rnd, segue, pisca, S, CH, boneco, cidade, fundoCampo, montaArvore } from './cenas.js';
import { BILHETES } from './carta.js';

export const mistura = l => { for (let i = l.length; i--;) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
export const tecla = e => e.key === 'Enter' || e.key === ' ';
export const botaoSvg = (g, nome) => { g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', nome); };
export const amigo = (cam, src, x, y, h) => { const g = G(`<ellipse rx="${h * .28}" ry="${h * .04}" cy="1" fill="#2a1c66" opacity=".25"/><g>${img('personagens/' + src, h * 1.3, h)}</g>`, cam); por(g, x, y); return g; };
export const pulinhos = g => gsap.to(g.lastChild, { y: -14, duration: .28, yoyo: true, repeat: -1, ease: 'power1.out' });
export const gorroNeve = '<path d="M-56-262C-62-310-26-326 0-320C32-328 62-306 56-262Q30-280 0-270Q-30-282-56-262Z" fill="#fff"/>';

// ---------- Cenário: cozinha ----------
export function cozinha(cam) {
  forca.neve = 0;
  const { W, pe } = V, k = pe ? 1 : 1.35, ch = 800; let faixas = '', piso = '', luz = '';
  for (let x = 0; x < W; x += 66) faixas += `<rect x="${x}" y="0" width="33" height="${ch}" fill="#6B3466" opacity=".5"/>`;
  for (let i = 0; i < W / 92 + 1; i++) for (let j = 0; j < 3; j++) if ((i + j) % 2) piso += `<rect x="${i * 92 - 20}" y="${ch + j * 70}" width="92" height="70" fill="#A85645"/>`;
  for (let i = 0; i <= W / 58; i++) { const x = i * 58, y = 22 + Math.sin(i * 1.3) * 12; luz += `<circle class="pisca" cx="${x}" cy="${y + 14}" r="8" fill="${['#FFD978', '#FF9F8C', '#8FE3C8'][i % 3]}"/>`; }
  G(`<rect width="${W}" height="${ch}" fill="#5A2C5E"/>${faixas}<rect y="${ch - 150}" width="${W}" height="150" fill="#8A4668"/><rect y="${ch - 160}" width="${W}" height="16" fill="#F0B98A"/><rect y="${ch}" width="${W}" height="300" fill="#C46A52"/>${piso}<rect y="${ch}" width="${W}" height="10" fill="#4A2150" opacity=".35"/>
    <path d="M0 22Q${W / 4} 56 ${W / 2} 22T${W} 22" fill="none" stroke="#3E6B4F" stroke-width="7"/>${luz}`, cam); pisca(cam);
  const jan = G(`<rect x="-88" y="-190" width="176" height="190" rx="14" fill="#F6E3C2"/><rect x="-74" y="-176" width="148" height="160" rx="8" fill="#2E2272"/><circle cx="34" cy="-130" r="18" fill="#FFF0CF"/><path d="M-74-60Q-30-92 10-66T74-64V-16H-74Z" fill="#E7E0FB"/>${A.pinheiro(-34, -34, .5)}<path d="M0-176V-16M-74-96H74" stroke="#F6E3C2" stroke-width="9"/><rect x="-98" y="-10" width="196" height="17" rx="7" fill="#FFF3E0"/>`, cam); por(jan, pe ? 122 : W * .24, pe ? 545 : 560, pe ? .85 : 1.3);
  const forno = G(`<ellipse class="fogo" cy="-90" rx="210" ry="200" fill="url(#brilho)" opacity=".5"/><rect x="-26" y="-900" width="52" height="700" fill="#7A3B2E"/><path d="M-104 0V-160Q-104-216 0-216Q104-216 104-160V0Z" fill="#D8433C"/><path d="M58 0V-206Q104-196 104-160V0Z" fill="#3a1b5a" opacity=".16"/><rect x="-70" y="-116" width="140" height="84" rx="14" fill="#3B1D3E"/><path class="chama" d="M-46-36C-54-66-30-72-28-92C-10-80-8-70-6-62C2-80 6-90 16-98C18-78 50-70 42-36Z" fill="#FFB84D"/><path d="M-20-36C-24-54-8-58-4-70C6-58 22-54 16-36Z" fill="#FFE3A0"/><circle cx="-60" cy="-160" r="9" fill="#FFF3E0"/><circle cx="-30" cy="-168" r="9" fill="#FFF3E0"/><rect x="-80" y="-22" width="160" height="10" rx="5" fill="#FFF3E0"/>`, cam); por(forno, pe ? W - 104 : W * .78, ch + 14, pe ? .92 : 1.4);
  gsap.to(forno.querySelector('.chama'), { scaleY: 1.14, svgOrigin: '0 -36', duration: .28, yoyo: true, repeat: -1 }); gsap.to(forno.querySelector('.fogo'), { opacity: .75, duration: .9, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  if (!pe) { const p = G('<rect x="-210" y="0" width="420" height="18" rx="6" fill="#F0B98A"/>', cam); por(p, W * .5, 470, 1.1); p.insertAdjacentHTML('beforeend', ['mug-red', 'mug-green', 'cookie-tree', 'mug-red'].map((n, i) => `<g transform="translate(${-150 + i * 100} 2)">${img('objetos/' + n, 70, 74)}</g>`).join('')); }
}

// ---------- 3. O biscoito fujão ----------
async function hk(cam) {
  musica('aconchego'); cozinha(cam); const { W, pe } = V, y = CH(), s = S();
  const bis = amigo(cam, 'gingerbread-man', -80, y - 40, 110); pulinhos(bis); const noel = amigo(cam, 'mrs-claus', W * (pe ? .52 : .5), y - 62, pe ? 260 : 320), mesa = G(`<rect x="-120" y="-86" width="240" height="22" rx="9" fill="#F0B98A"/><path d="M-98-66V6M98-66V6" stroke="#B5744F" stroke-width="17" stroke-linecap="round"/><g transform="translate(-54 -84)">${img('objetos/mug-red', 58, 60)}</g><g transform="translate(16 -84)">${img('objetos/cookie-choc-chip', 46, 46)}</g><g transform="translate(66 -84)">${img('objetos/cookie-tree', 50, 58)}</g>`, cam); por(mesa, W * (pe ? .52 : .5), y - 12, pe ? .78 : 1.2);
  const ela = new Pessoa('ela', cam).em(-90, y + 14, s), ele = new Pessoa('ele', cam).em(-200, y + 14, s);
  await espera(.5); som('boing', .4); gsap.to(bis, { x: W + 160, duration: 2, ease: 'none' }); await espera(.9); ela.ir(W * (pe ? .17 : .27), 1); ele.ir(pe ? W * .85 : W * .7, 1.9).then(() => ele.lado(-1));
  await diz('Ele entrou aqui! Eu vi o pezinho.', { quem: 'ela' });
  gsap.to(noel.lastChild, { rotation: 4, svgOrigin: '0 0', duration: .25, yoyo: true, repeat: 7 });
  await diz('Calma, gente. Ele foge toda noite e volta com fome.', { quem: 'noel' }); ele.bracos(60, -60);
  await diz('A gente só queria saber qual é o maior presente do mundo.', { quem: 'ele' });
  await diz('Ah, isso eu sei. Mas olha a bagunça que ele deixou.', { quem: 'noel' }); ela.pular(1);
  await diz('Arrumem a minha cozinha, que eu conto.', { quem: 'noel' }); ir('jm');
}

// ---------- Jogo: memória ----------
async function jm(cam) {
  musica('patins'); cozinha(cam); G(`<rect width="${V.W}" height="1000" fill="#2A1446" opacity=".45"/>`, cam); const { W, pe } = V, cols = pe ? 4 : 8, rows = 16 / cols, w = Math.min((W - 28) / cols, pe ? 118 : 172), h = pe ? w * 1.26 : w * 1.3, y0 = (pe ? 455 : 450) - h * (rows - 1) / 2, x0 = W / 2 - w * (cols - 1) / 2;
  const ela = new Pessoa('ela', cam).em(W / 2 - (pe ? 62 : 90), 980, pe ? .6 : .72), ele = new Pessoa('ele', cam).em(W / 2 + (pe ? 62 : 90), 980, pe ? .6 : .72); ele.lado(-1);
  const im = n => `<g transform="translate(0 36)">${img('objetos/' + n, 74, 74)}</g>`, F = [im('cookie-man'), im('cookie-tree'), im('cookie-choc-chip'), im('mug-red'), im('mug-green'), im('chocolate-swirl'), `<g transform="scale(1.35)"><path d="${A.CORACAO}" fill="#F4668F"/></g>`, `<g transform="translate(0 10) scale(2)">${A.biribinha}</g>`];
  const costas = '<rect x="-50" y="-63" width="100" height="126" rx="16" fill="#D8433C"/><rect x="-41" y="-54" width="82" height="108" rx="11" fill="none" stroke="#FFE3A0" stroke-width="4"/>' + A.estrela(20) + '<rect class="foco" opacity="0" x="-52" y="-65" width="104" height="130" rx="18" fill="none" stroke="#fff" stroke-width="6"/>', frente = f => `<rect x="-50" y="-63" width="100" height="126" rx="16" fill="#FFF3E0"/>${F[f]}`;
  const cartas = mistura([...F.keys(), ...F.keys()]).map((f, i) => { const g = G(`<g>${costas}</g>`, cam); por(g, x0 + i % cols * w, y0 + Math.floor(i / cols) * h, w / 110); botaoSvg(g, 'Carta ' + (i + 1)); g.dataset.f = f; return { g, d: g.firstChild, f, x: x0 + i % cols * w, y: y0 + Math.floor(i / cols) * h }; });
  const vira = (c, on) => { som('clique', .5); c.on = on; return gsap.timeline().to(c.d, { scaleX: 0, svgOrigin: '0 0', duration: .13, ease: 'power1.in' }).add(() => { c.d.innerHTML = on ? frente(c.f) : costas; }).to(c.d, { scaleX: 1, duration: .16, ease: 'back.out(2)' }); };
  await P.convite('A cozinha', 'Vire duas cartas de cada vez e encontre os pares.');
  cartas.forEach(c => vira(c, true)); await espera(1.6); cartas.forEach(c => vira(c, false)); await espera(.4);
  const pl = P.placar('Pares', 8); let aberta = null, trava = false, n = 0;
  const toca = async c => {
    if (trava || c.on) return; vira(c, true); if (!aberta) { aberta = c; return; } const a = aberta; aberta = null; trava = true; await espera(.45);
    if (a.f === c.f) { pl(++n); proximaNota(); som('ponto', .3); [a, c].forEach(q => { estouro(q.x, q.y, 24, .8); gsap.fromTo(q.d, { scale: 1.16, svgOrigin: '0 0' }, { scale: 1, duration: .5, ease: 'elastic.out(1.3,.4)' }); }); ela.pular(1); trava = false; if (n === 8) { ele.pular(3); await P.venceu('Cozinha brilhando. O biscoito prometeu se comportar.'); segue('hy'); } }
    else { gsap.to([a.d, c.d], { x: 5, duration: .06, yoyo: true, repeat: 5 }); await espera(.65); gsap.set([a.d, c.d], { x: 0 }); vira(a, false); vira(c, false); await espera(.2); trava = false; }
  };
  cartas.forEach(c => { P.ouvir(c.g, 'pointerdown', () => toca(c)); P.ouvir(c.g, 'keydown', e => { if (tecla(e)) { e.preventDefault(); toca(c); } }); });
}

// ---------- Cenário: montanha ----------
export function montanha(cam) {
  const { W, pe } = V, pico = (x, y, w, c, d) => { const h = 860 - y; return `<path d="M${x - w} 860L${x} ${y}L${x + w} 860Z" fill="${c}"/><path d="M${x} ${y}L${x + w} 860H${x + w * .25}Z" fill="${d}"/><path d="M${x} ${y}L${x + w * .3} ${y + h * .3}L${x + w * .13} ${y + h * .24}L${x + w * .02} ${y + h * .34}L${x - w * .12} ${y + h * .24}L${x - w * .3} ${y + h * .3}Z" fill="#fff"/>`; };
  G(A.ceu(W, .45) + A.lua(W * (pe ? .85 : .88), pe ? 285 : 190, pe ? 30 : 56), cam); pisca(cam); auroraEm(cam, pe ? 440 : 400);
  const n = pe ? [[.1, 430, 190], [.62, 330, 250], [1.02, 470, 170]] : [[.06, 430, 330], [.3, 540, 260], [.55, 320, 430], [.8, 500, 300], [1, 410, 330]];
  const a = A.monte(790, 14, W / 5, 2), b = A.monte(870, 7, W / 4, 1); G(n.map(([x, y, w], i) => pico(x * W, y, w, i % 2 ? '#7A66C4' : '#6B55B8', i % 2 ? '#6350AC' : '#57449F')).join('') + `<path d="${A.caminho(a, W)}" fill="#F4F0FF"/>` + A.pinheiro(W * .06, a(W * .06) + 10, pe ? .9 : 1.4) + A.pinheiro(W * .95, a(W * .95) + 12, pe ? .8 : 1.5) + `<path d="${A.caminho(b, W)}" fill="#E4DCFA"/>`, cam);
}
// ---------- 4. O gigante da montanha ----------
async function hy(cam) {
  musica('historia'); montanha(cam); const { W, pe } = V, y = CH(), s = S();
  const yeti = amigo(cam, 'snow-monster', W * (pe ? .6 : .62), 1500, pe ? 430 : 520), monte = G(`<path d="M-240 260C-200 60-90 0 0 0S200 60 240 260Z" fill="#F4F0FF"/><path d="M60 260C110 110 90 40 40 6C150 24 210 90 240 260Z" fill="#D8CFF5"/>`, cam); por(monte, W * (pe ? .6 : .62), 790, pe ? .95 : 1.3);
  const ele = new Pessoa('ele', cam).em(-190, y + 10, s), ela = new Pessoa('ela', cam).em(-80, y + 12, s);
  await espera(.4); const ex = W * (pe ? .4 : .36); ela.ir(ex, 2); ele.ir(ex - (pe ? 112 : 160), 2.2);
  await diz('A Mamãe Noel cumpriu a promessa e contou o que sabia.'); ele.bracos(14, -90);
  await diz('Não se compra, não se embrulha e não vem com nota fiscal.', { quem: 'ele' }); ela.bracos(14, -120);
  await diz('E o resto, só o gigante da montanha sabe.', { quem: 'ela' });
  musica(null); som('gigante', .7); ele.humor('ooh'); ela.humor('ooh').bracos(14, -14); for (let i = 0; i < 3; i++) { som('splash', .8); gsap.fromTo(cam, { x: -7 }, { x: 0, duration: .35, ease: 'elastic.out(2,.2)' }); await espera(.55); }
  som('vento', .4); anima(yeti, { attr: { transform: `translate(${W * (pe ? .6 : .62)} ${pe ? 900 : 910}) scale(1)` }, duration: .9, ease: 'back.out(1.3)' }); estouro(W * .6, 770, 60, 1.2);
  ela.lado(1); await diz('Quem tá aí?', { quem: 'yeti', dur: 2.2 }); ele.bracos(150, -150).humor('triste');
  gsap.to(ele.cab, { rotation: 5, duration: .06, yoyo: true, repeat: 30 }); await diz('Vai você na frente. Eu cuido da retaguarda.', { quem: 'ele' }); ele.bracos(14, -14); musica('historia');
  ela.humor('feliz').acenar(); await diz('Oi, seu gigante! Por que essa cara?', { quem: 'ela' });
  gsap.to(yeti.lastChild, { y: 10, duration: .7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  await diz('Faz trezentos invernos que eu não tenho um amigo do meu tamanho.', { quem: 'yeti' }); ele.humor('doce'); ela.pular(1, 60);
  await diz('Do seu tamanho? Deixa comigo.', { quem: 'ela' }); ir('jb');
}

// ---------- Jogo: boneco gigante ----------
async function jb(cam) {
  musica('jogo'); montanha(cam); const { W, pe } = V, cx = W / 2, base = 925;
  const yeti = amigo(cam, 'snow-monster', pe ? W * .86 : cx + 330, pe ? 850 : 900, pe ? 200 : 380), ele = new Pessoa('ele', cam).em(pe ? 52 : cx - 380, pe ? 872 : 930, pe ? .5 : .8), ela = new Pessoa('ela', cam).em(pe ? 78 : cx - 270, pe ? 955 : 940, pe ? .6 : .82);
  await P.convite('Um amigo gigante', `A bola vai de um lado para o outro. ${P.toque ? 'Toque' : 'Clique'} na hora certa para soltar e empilhar.`);
  const R = [76, 69, 62, 56, 50, 45, 42], pl = P.placar('Bolas', R.length), torre = G('', cam), somb = G('<path stroke="#FFF3E0" stroke-width="3" stroke-dasharray="3 13" stroke-linecap="round" opacity=".5"/>', cam).firstChild; let i = 0, x = cx, topo = base, tx = cx, g, cai = false, t = 0;
  const bola = r => `<circle r="${r}" fill="#fff"/><path d="M${r * .35} ${-r * .93}A${r} ${r} 0 0 1 ${-r * .2} ${r * .98}A${r * 1.25} ${r * 1.25} 0 0 0 ${r * .35} ${-r * .93}Z" fill="#DDD4F7"/>`;
  const nova = () => { t = Math.random() * 6; g = G(bola(R[i]), cam); cai = false; };
  nova();
  P.aoQuadro(dt => { if (!g || cai) return; t += dt * (1.5 + i * .2); x = cx + Math.sin(t) * (pe ? 165 : 250); g.setAttribute('transform', `translate(${x} 175)`); somb.setAttribute('d', `M${x} ${185 + R[i]}V${topo - 8}`); });
  const solta = async () => {
    if (!g || cai) return; cai = true; somb.setAttribute('d', ''); som('jogar', .4); const r = R[i], y = topo - r * .9, dx = x - tx, max = (i ? R[i - 1] : 150) * .72; await anima(g, { attr: { transform: `translate(${x} ${y})` }, duration: .42, ease: 'power2.in' });
    if (Math.abs(dx) > max) { som('ops'); const l = Math.sign(dx); await anima(g, { attr: { transform: `translate(${x + l * 190} ${base + 160}) rotate(${l * 200})` }, duration: .6, ease: 'power1.in' }); g.remove(); ele.humor('ooh'); gsap.delayedCall(.7, () => ele.humor('feliz')); nova(); return; }
    som('neve-toque'); proximaNota(); torre.append(g); if (Math.abs(dx) < 9 && i) { estouro(x, y, 50, 1.1); som('uau', .4); diz('Perfeito!', { dur: .9 }); } else estouro(x, topo, 18, .6);
    gsap.fromTo(torre, { rotation: Math.sign(dx || 1) * 1.6, svgOrigin: `${cx} ${base}` }, { rotation: 0, duration: 1.1, ease: 'elastic.out(1.4,.25)' }); tx = x; topo = y - r * .72; pl(++i); ela.pular(1);
    if (i < R.length) { nova(); return; } g = null; termina(x, y);
  };
  const termina = async (x, y) => {
    const f = G('', torre); f.innerHTML = `<g transform="translate(${x} ${y})"><circle cx="-14" cy="-8" r="5" fill="#2B1626"/><circle cx="14" cy="-8" r="5" fill="#2B1626"/><path d="M0 0L36 8L0 13Z" fill="#FF9F5A"/><path d="M-15 20Q0 30 15 20" fill="none" stroke="#2B1626" stroke-width="4" stroke-linecap="round"/><path d="M-34-32H34V-41H22V-78H-22V-41H-34Z" fill="#4B357F" stroke="#4B357F" stroke-width="6" stroke-linejoin="round"/><path d="M-24-48H24" stroke="#FF6F59" stroke-width="10"/><path d="M-38 38Q0 56 38 38" fill="none" stroke="#4FB6A8" stroke-width="16" stroke-linecap="round"/><path d="M-46 100L-104 58M46 100L104 58" stroke="#6B4037" stroke-width="8" stroke-linecap="round"/></g>`;
    gsap.from(f, { y: -200, opacity: 0, duration: .6, ease: 'bounce.out' }); pulinhos(yeti); ele.pular(4).bracos(150, -150); ela.pular(4).bracos(150, -150); await P.venceu('Trezentos invernos esperando. Valeu cada um.', cx, 420); segue('hd');
  };
  P.ouvir(P.mundo, 'pointerdown', solta); P.ouvir(window, 'keydown', e => { if (tecla(e) && !e.repeat) solta(); });
}

// ---------- 5. Ladeira abaixo ----------
const trenoFrente = `<path d="M-88 2V-12M88 2V-12" stroke="#8D5A34" stroke-width="13" stroke-linecap="round"/><path d="M-84-8L-98-72Q0-94 98-72L84-8Q0 8-84-8Z" fill="#D8433C"/><path d="M-98-72Q0-94 98-72L95-59Q0-80-95-59Z" fill="#FFC15A"/><path d="M40-2Q66-5 84-8L98-72Q76-79 52-82Z" fill="#3a1b5a" opacity=".16"/><g transform="translate(0 -36)">${A.estrela(17)}</g>`;
export const montaTreno = (pai, yx = 1) => { const g = G('<ellipse class="som" cy="4" rx="100" ry="13" fill="#4a3890" opacity=".3"/><g class="corpo"></g>', pai), c = g.querySelector('.corpo'); const ela = new Pessoa('ela', c).em(-36, -6, .62), ele = new Pessoa('ele', c).em(38, -6, .62); [ela, ele].forEach(p => { p.chao.remove(); }); G(trenoFrente, c); return { g, c, ela, ele, sombra: g.querySelector('.som') }; };
async function hd(cam) {
  musica('historia'); montanha(cam); const { W, pe } = V, y = CH(), s = S(); const amigoN = G(boneco, cam), yx = W * (pe ? .8 : .7); por(amigoN, W * (pe ? .53 : .56), 868, pe ? 1.15 : 1.7); const yeti = amigo(cam, 'snow-monster', yx, 880, pe ? 270 : 420); pulinhos(yeti);
  const ela = new Pessoa('ela', cam).em(W * (pe ? .34 : .34), y + 10, s), ele = new Pessoa('ele', cam).em(W * (pe ? .13 : .22), y + 4, s);
  await espera(.5); await diz('O maior presente do mundo? É aquele que deixa a noite quentinha.', { quem: 'yeti' }); ele.bracos(14, -150).pular(1);
  await diz('Um aquecedor!', { quem: 'ele', dur: 2.2 }); ela.lado(-1).humor('doce'); await diz('Não é um aquecedor.', { quem: 'ela', dur: 2.4 }); ele.humor('triste').bracos(14, -14); ela.lado(1).humor('feliz');
  await diz('Levem o meu trenó. A cidade fica logo ali embaixo.', { quem: 'yeti' });
  som('jogar'); estouro(ela.x, y - 100, 40); ela.root.remove(); ele.root.remove(); const t = montaTreno(cam); gsap.set(t.g, { x: W * .3, y: y + 10, scale: pe ? 1 : 1.25, svgOrigin: '0 0' }); gsap.from(t.c, { y: -160, duration: .5, ease: 'bounce.out' }); await espera(.8);
  t.ele.humor('ooh'); await diz('Onde fica o freio?', { quem: 'ele', dur: 2.4 }); t.ela.bracos(150, -150); await diz('Que freio?', { quem: 'ela', dur: 1.8 });
  som('vento', .6); som('apito'); gsap.to(t.g, { x: W + 260, y: y + 190, rotation: 16, duration: 1.1, ease: 'power2.in' }); await espera(1.2); ir('jt');
}

// ---------- Jogo: trenó ----------
async function jt(cam) {
  musica('correria'); const { W, pe } = V, L = Math.max(45, W / 2 - 430), D = W - L, sy = 330; let faixa = ''; for (let i = 0; i < 26; i++) faixa += `<ellipse cx="${rnd(0, W) | 0}" cy="${rnd(0, 1000) | 0}" rx="${rnd(16, 60) | 0}" ry="5" fill="#DDD4F7"/>`;
  G(`<rect width="${W}" height="1000" fill="#F4F0FF"/>`, cam); const chao = G(`<g>${faixa}</g><g transform="translate(0 1000)">${faixa}</g>`, cam), rastro = G('<path fill="none" stroke="#CFC5F1" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path fill="none" stroke="#CFC5F1" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>', cam), tras = G('', cam), t = montaTreno(cam), frente = G('', cam), esc = pe ? .72 : .85; G(`<defs><linearGradient id="nevoa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#43308A"/><stop offset=".45" stop-color="#8E7BD0" stop-opacity=".75"/><stop offset="1" stop-color="#F4F0FF" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="250" fill="url(#nevoa)"/>`, cam);
  let x = W / 2, alvo = x, tec = 0, v = 0, dist = 0, prox = 0, n = 0, z = 0, vz = 0, tonto = 0, fim = false, onda = 0; const it = [], trilha = []; gsap.set(t.g, { x, y: sy, scale: esc, svgOrigin: '0 0' });
  await P.convite('Ladeira abaixo', `${P.toque ? 'Arraste o dedo' : 'Mexa o mouse ou use as setas'} para guiar o trenó. Pegue 25 corações, desvie das árvores e voe nas rampas.`);
  const TOT = 25, pl = P.placar('Corações', TOT), mira = e => { alvo = Math.max(L, Math.min(D, P.ponto(e).x)); };
  P.ouvir(P.mundo, 'pointerdown', mira); P.ouvir(P.mundo, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) mira(e); }); P.ouvir(window, 'keydown', e => { if (e.key === 'ArrowLeft') tec = -1; if (e.key === 'ArrowRight') tec = 1; }); P.ouvir(window, 'keyup', e => { if (e.key.startsWith('Arrow')) tec = 0; });
  const poe = (tipo, px, py = 1080) => { const g = G(tipo === 'c' ? `<g><path d="${A.CORACAO}" fill="#FF6F59" transform="scale(1.25)"/><circle cx="-13" cy="-19" r="5" fill="#fff" opacity=".6"/></g>` : tipo === 'a' ? A.pinheiro(0, 0, pe ? .95 : 1.15) : '<path d="M-62 0L-50-34H50L62 0Z" fill="#8E7BEE"/><path d="M-50-34H50L46-44H-46Z" fill="#FFC15A"/><path d="M-16-8L0-24L16-8" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>', frente); it.push({ g, tipo, x: px, y: py }); };
  P.aoQuadro(dt => {
    if (tec) alvo = Math.max(L, Math.min(D, alvo + tec * 640 * dt)); const meta = fim ? 60 : 400 + n * 7; v += (meta - v) * dt * 1.6; tonto -= dt; const dx = alvo - x; x += Math.max(-760 * dt, Math.min(760 * dt, dx * 7 * dt)); dist += v * dt;
    if (z > 0 || vz > 0) { z += vz * dt; vz -= 620 * dt; if (z <= 0) { z = 0; vz = 0; som('neve-toque'); estouro(x, sy, 26, .8); t.ela.bracos(14, -14); t.ele.bracos(14, -14).humor('feliz'); } }
    gsap.set(t.g, { x, rotation: tonto > 0 ? Math.sin(tonto * 22) * 14 : Math.max(-15, Math.min(15, -dx * .07)) }); gsap.set(t.c, { y: -z }); t.sombra.setAttribute('opacity', .3 - Math.min(.2, z / 500));
    chao.setAttribute('transform', `translate(0 ${-(dist % 1000)})`); trilha.unshift([x, dist, z > 0]); if (trilha.length > 70) trilha.pop();
    [-52, 52].forEach((o, k) => { let d = '', m = 'M'; for (let j = 0; j < trilha.length; j += 2) { const q = trilha[j]; if (q[2]) { m = 'M'; continue; } d += `${m}${(q[0] + o * esc * 1.3).toFixed(0)} ${(sy - 4 - (dist - q[1])).toFixed(0)}`; m = 'L'; } rastro.children[k].setAttribute('d', d); });
    if (!fim && dist > prox) { prox = dist + 118; onda += rnd(.35, .62); const cam1 = W / 2 + Math.sin(onda) * (D - L) * .42, r = Math.random(); if (r < .12 && dist > 700) { poe('r', cam1); poe('a', cam1, 1310); poe('c', cam1, 1200); prox += 330; } else { poe('c', cam1); if (dist > 500 && r < .72) { let q = rnd(L, D); if (Math.abs(q - cam1) < 105) q = cam1 + (q < cam1 ? -1 : 1) * 125; if (q > L - 40 && q < D + 40) poe('a', q, 1130); } } if (!pe) { poe('a', rnd(-20, L - 90), 1130); poe('a', rnd(D + 90, W + 20), 1130); } }
    for (let i = it.length; i--;) {
      const q = it[i]; q.y -= v * dt; por(q.g, q.x, q.y); if (q.y < sy - 6 && !q.b) { q.b = true; tras.append(q.g); } if (q.y < -60) { q.g.remove(); it.splice(i, 1); continue; } if (fim || Math.abs(q.y - sy) > 40) continue; const d = Math.abs(q.x - x);
      if (q.tipo === 'c' && d < 78 * esc + 14) { q.g.remove(); it.splice(i, 1); pl(++n); som('ponto', .3); proximaNota(); estouro(q.x, sy - z - 30, 18, .7); if (n >= TOT) { fim = true; acaba(); } }
      else if (q.tipo === 'r' && d < 80 && !z) { vz = 430; z = 1; som('boing', .4); t.ela.bracos(150, -150); t.ele.bracos(150, -150).humor('ooh'); }
      else if (q.tipo === 'a' && d < 48 && z < 40 && tonto < 0 && !q.b) { tonto = .9; v = 90; som('splash'); som('ops', .4); estouro(q.x, q.y - 60, 46, 1); [t.ela, t.ele].forEach(p => { p.humor('ooh').chapeu.innerHTML = gorroNeve; gsap.delayedCall(1, () => { p.humor('feliz').chapeu.innerHTML = ''; }); }); gsap.to(q.g.firstChild, { opacity: .35, duration: .2 }); }
    }
  });
  const acaba = async () => { t.ela.bracos(150, -150); await P.venceu('25 corações e nenhum freio.', W / 2, 500); segue('hs'); };
}

// ---------- 6. A banda sem música ----------
async function hs(cam) {
  musica(null); cidade(cam, { acesa: true }); const { W, pe } = V, y = CH(), s = S(); const b1 = amigo(cam, 'elf-jam-guitar', W * (pe ? .62 : .64), y - 34, pe ? 215 : 250), b2 = amigo(cam, 'elf-jam-sing', W * (pe ? .88 : .77), y - 24, pe ? 180 : 210);
  const t = montaTreno(cam); gsap.set(t.g, { x: -240, y: y - 30, rotation: 12, scale: pe ? .9 : 1.1, svgOrigin: '0 0' }); t.ela.bracos(150, -150); t.ele.humor('ooh').bracos(150, -150);
  await espera(.3); som('vento', .5); await anima(t.g, { x: W * .27, y, rotation: 0, duration: .9, ease: 'power1.in' }); som('splash', .9); estouro(W * .27, y - 60, 110, 1.6); gsap.fromTo(cam, { x: 9 }, { x: 0, duration: .5, ease: 'elastic.out(2,.2)' }); t.g.remove();
  const ela = new Pessoa('ela', cam).em(W * (pe ? .33 : .36), y + 8, s), ele = new Pessoa('ele', cam).em(W * (pe ? .12 : .24), y + 12, s); ela.chapeu.innerHTML = ele.chapeu.innerHTML = gorroNeve; ele.humor('ooh');
  await diz('Pousaram na praça. Mais ou menos.'); gsap.to([ela.cab, ele.cab], { rotation: 9, duration: .07, yoyo: true, repeat: 9 }); await espera(.5); ela.chapeu.innerHTML = ele.chapeu.innerHTML = ''; estouro(ela.x, y - 260 * s, 20); ele.humor('feliz');
  ela.lado(1); await diz('Que silêncio. Cadê a música do Natal?', { quem: 'ela' }); [b1, b2].forEach(b => gsap.to(b.lastChild, { rotation: 5, svgOrigin: '0 0', duration: .7, yoyo: true, repeat: -1, ease: 'sine.inOut' }));
  await diz('A gente esqueceu. Uma música inteira, assim, puf.', { quem: 'banda' }); ele.bracos(14, -120);
  await diz('Aquela que faz tam, tararam?', { quem: 'ele' }); som('ops'); await diz('Nenhuma música faz isso.', { quem: 'banda', dur: 2.6 }); ela.pular(1); ele.humor('triste').bracos(14, -14);
  await diz('Os sinos da praça lembram. Eu toco com vocês.', { quem: 'ela' }); ir('js');
}

// ---------- Jogo: os sinos ----------
const sino = c => `<path d="M0-74V-52" stroke="#3E6B4F" stroke-width="6"/><circle class="halo" r="70" cy="-4" fill="#FFD27A" opacity="0"/><circle cy="44" r="11" fill="#FFE3A0"/><path d="M-46 36C-40 10-42-20-28-38C-16-54 16-54 28-38C42-20 40 10 46 36Q0 48-46 36Z" fill="${c}"/><path d="M12-48C24-46 28-38 28-38C42-20 40 10 46 36Q34 40 18 41C26 10 24-28 12-48Z" fill="#3a1b5a" opacity=".16"/><path d="M-50 32Q0 48 50 32L52 41Q0 57-52 41Z" fill="#FFF3E0"/><path d="M-22-28Q-30-10-32 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".55"/><rect class="foco" opacity="0" x="-60" y="-62" width="120" height="124" rx="18" fill="none" stroke="#fff" stroke-width="5"/>`;
async function js(cam) {
  musica(null); cidade(cam, { acesa: true, aoFundo: true }); const { W, pe } = V, M = [76, 79, 81, 83, 84, 86], CO = ['#8E7BEE', '#4C9BDB', '#4FB6A8', '#FFB84D', '#FF6F59', '#F4668F']; G(`<rect width="${W}" height="1000" fill="#1B1446" opacity=".42"/>`, cam);
  const cols = pe ? 3 : 6, pas = pe ? 142 : Math.min(200, W / 7), e0 = pe ? 1.12 : 1.4; G((pe ? [330, 530] : [370]).map(y => `<path d="M0 ${y - 74}Q${W / 2} ${y - 100} ${W} ${y - 74}" fill="none" stroke="#3E6B4F" stroke-width="11" stroke-linecap="round"/>`).join(''), cam);
  const sinos = M.map((m, i) => { const x = W / 2 + (i % cols - (cols - 1) / 2) * pas, y = pe ? 336 + Math.floor(i / 3) * 200 : 376, g = G(`<g>${sino(CO[i])}</g>`, cam); por(g, x, y, e0); botaoSvg(g, 'Sino ' + (i + 1)); g.dataset.m = m; return { g, d: g.firstChild, h: g.querySelector('.halo'), m, x, y }; }), por_ = Object.fromEntries(sinos.map(q => [q.m, q]));
  const y = CH() + 20, b1 = amigo(cam, 'elf-jam-guitar', W * (pe ? .13 : .3), y, pe ? 185 : 235), b2 = amigo(cam, 'elf-jam-sing', W * (pe ? .89 : .7), y, pe ? 155 : 200), ela = new Pessoa('ela', cam).em(W / 2 - (pe ? 52 : 70), y, pe ? .68 : .8), ele = new Pessoa('ele', cam).em(W / 2 + (pe ? 52 : 70), y, pe ? .68 : .8);
  const bate = (q, forte = true) => { nota(q.m, 0, .32); nota(q.m - 12, 0, .1); gsap.fromTo(q.d, { rotation: 13, svgOrigin: '0 -74' }, { rotation: 0, duration: 1.1, ease: 'elastic.out(1.6,.22)', overwrite: 'auto' }); gsap.fromTo(q.h, { opacity: .85 }, { opacity: 0, duration: .55 }); if (forte) estouro(q.x, q.y + 30, 12, .6); };
  await P.convite('Os sinos', `Ouça os sinos e repita a mesma sequência ${P.toque ? 'tocando' : 'clicando'} neles. Pode errar à vontade.`);
  const G_ = 79, A_ = 81, E_ = 76, D_ = 86, B_ = 83, C_ = 84, fases = [[G_, A_, G_, E_], [D_, D_, B_], [C_, C_, G_], [G_, A_, G_, E_, D_, D_, B_, C_, C_, G_]], pl = P.placar('Partes', 4); let vez = null, brilho;
  const guia = q => { brilho?.kill(); if (q) brilho = gsap.fromTo(q.h, { opacity: .15 }, { opacity: .7, duration: .45, yoyo: true, repeat: -1 }); }, toca = q => { bate(q); vez?.(q); };
  sinos.forEach(q => { P.ouvir(q.g, 'pointerdown', () => toca(q)); P.ouvir(q.g, 'keydown', e => { if (tecla(e)) { e.preventDefault(); toca(q); } }); });
  for (let f = 0; f < fases.length; f++) {
    const s = fases[f], guiado = f === 3; let ok = false, erros = 0;
    while (!ok) {
      if (!guiado) { diz('Escute…', { fica: true, dur: 1 }); await espera(.7); for (const m of s) { bate(por_[m], false); await espera(.62); } }
      diz(guiado ? 'Agora tudo junto! Siga o sino que brilha.' : 'Sua vez!', { fica: true, dur: 1 }); let i = 0, falta;
      ok = await new Promise(r => { const mostra = () => { clearTimeout(falta); if (guiado || erros > 1) guia(por_[s[i]]); }; vez = q => { if (q.m !== s[i]) { if (guiado) return; erros++; vez = null; guia(null); som('ops', .5); ele.humor('ooh'); gsap.delayedCall(.8, () => ele.humor('feliz')); return r(false); } i++; brilho?.kill(); if (i === s.length) { vez = null; r(true); } else mostra(); }; mostra(); });
      brilho?.kill(); if (!ok) { diz('Quase! Mais uma vez.', { fica: true, dur: 1 }); await espera(1.1); }
    }
    pl(f + 1); P.calar(); ela.pular(2); som('uau', .35); if (f < 3) await espera(1);
  }
  pulinhos(b1); pulinhos(b2); ele.pular(3); await P.venceu('É essa! A música voltou.'); segue('hb');
}

// ---------- A dança ----------
async function hb(cam) {
  musica('ninar', .4); cidade(cam, { acesa: true, claro: .6, aoFundo: true }); const { W, pe } = V, y = CH() - 5, cx = W / 2, s = pe ? .9 : 1; const b1 = amigo(cam, 'elf-jam-guitar', W * (pe ? .1 : .2), y - 60, pe ? 150 : 210), b2 = amigo(cam, 'elf-jam-sing', W * (pe ? .92 : .8), y - 60, pe ? 128 : 180); pulinhos(b1); pulinhos(b2);
  G(`<ellipse cx="${cx}" cy="${y - 4}" rx="${pe ? 190 : 330}" ry="${pe ? 42 : 56}" fill="#FFE3A0" opacity=".5"/>`, cam); const par = G('<g></g>', cam), d = par.firstChild, ela = new Pessoa('ela', d).em(-54 * s, 4, s), ele = new Pessoa('ele', d).em(54 * s, 0, s); ele.lado(-1); par.setAttribute('transform', `translate(${cx} ${y})`); ela.humor('doce').bracos(14, -70); ele.humor('doce').bracos(14, -70);
  const balanco = gsap.fromTo(d, { rotation: -3.5, svgOrigin: '0 0' }, { rotation: 3.5, duration: 1.05, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  await espera(.6); await diz('A banda tocou, e a praça inteira ficou quietinha para ouvir.'); await diz('Ele não sabia dançar.', { dur: 2.8 }); await diz('Ela também não ligava.', { dur: 2.8 });
  diz(`${P.toque ? 'Toque' : 'Clique'} para girar os dois.`, { fica: true, dur: 1 }); let n = 0;
  await new Promise(ok => { let ocupado = false; const gira = () => { if (ocupado) return; ocupado = true; n++; som('luz', .4); proximaNota(); gsap.timeline({ onComplete: () => { ocupado = false; if (n >= 6) ok(); } }).to(d, { scaleX: -1, duration: .3, ease: 'sine.in' }).to(d, { scaleX: 1, duration: .3, ease: 'sine.out' }); for (let i = 0; i < 7; i++) { const c = G(`<path d="${i % 2 ? A.CORACAO : 'M0-14L4-4L14 0L4 4L0 14L-4 4L-14 0L-4-4Z'}" fill="${['#FF6F59', '#FFC15A', '#F4668F'][i % 3]}"/>`, cam), a = i / 7 * 6.28; gsap.set(c, { x: cx + Math.cos(a) * 90, y: y - 150 + Math.sin(a) * 40, scale: .5 }); gsap.to(c, { x: cx + Math.cos(a + 1) * 200, y: y - 330 + Math.sin(a) * 110, scale: 1, opacity: 0, duration: 1.7, ease: 'power1.out', onComplete: () => c.remove() }); } }; P.ouvir(P.mundo, 'pointerdown', gira); P.ouvir(window, 'keydown', e => { if (tecla(e)) gira(); }); });
  P.calar(); balanco.timeScale(.7); await espera(.4); await diz('Dançaram assim mesmo, no meio da neve, até a última nota.'); ir('hf');
}

// ---------- 7. Os bilhetes na floresta ----------
const bilhete = `<g><rect x="-27" y="-19" width="54" height="38" rx="5" fill="#FFF3E0"/><path d="M-27-15L0 6L27-15" fill="none" stroke="#E0C6A2" stroke-width="4" stroke-linejoin="round"/><path d="${A.CORACAO}" transform="translate(0 6) scale(.42)" fill="#FF6F59"/></g>`;
export function floresta(cam, claro = .1) {
  const { W, pe } = V; G(A.ceu(W, claro) + A.lua(W * (pe ? .85 : .88), pe ? 285 : 180, pe ? 30 : 52), cam); pisca(cam); const L = [[470, '#4A3790', .9, '#3A2E7E', '#33286F'], [610, '#6B55B8', 1.1, '#2C5A6B', '#264D5F'], [760, '#A394DC', 1.35, '#2F7D6B', '#24655B'], [900, '#E4DCFA', 1.7, '#3A9B7E', '#2F8B72']];
  return L.map(([y, c, k, c1, c2], j) => { const f = A.monte(y, 14, W / 5, j * 1.7), g = G(`<path d="${A.caminho(f, W)}" fill="${c}"/>`, cam), pas = 92 * k; let p = ''; for (let x = (j % 2) * pas * .5 - 10; x < W + 40; x += pas) p += A.pinheiro(x, f(x) + 10 + (Math.round(x) * 7 % 13), k * (.85 + (Math.round(x) * 3 % 5) * .07), c1, c2); if (j < 3 || !pe) g.insertAdjacentHTML('beforeend', j < 3 ? p : ''); return f; });
}
async function hf(cam) {
  musica('neve'); floresta(cam, .35); const { W, pe } = V, y = CH(), s = S() * 1.05, x = W * (pe ? .36 : .42); const ela = new Pessoa('ela', cam).em(-90, y, s); const tx = W * (pe ? .77 : .62), tr = G(A.pinheiro(0, 0, pe ? 2 : 2.6, '#3A9B7E', '#2F8B72'), cam); por(tr, tx, y + 6); const b = G(bilhete, cam); gsap.set(b, { x: tx - 4, y: y - (pe ? 120 : 150), rotation: -8, scale: 1.2 });
  await espera(.3); ela.ir(x, 1.8); await diz('Quando a música acabou, ele tinha sumido.'); ela.humor('ooh').lado(-1); await espera(.6); ela.lado(1); await diz('Ué. Cadê ele?', { quem: 'ela', dur: 2.4 });
  gsap.to(b, { scale: 1.6, duration: .4, yoyo: true, repeat: 5 }); som('sino1', .2); await diz('Tem um bilhete na árvore.', { quem: 'ela', dur: 2.6 }); await ela.ir(tx - (pe ? 100 : 150), .6); ela.bracos(14, -110); som('presente', .5);
  await diz('“Biribinha, não é que eu me perdi. Eu escondi umas coisas para você.”', { quem: 'bilhete' }); await diz('“Leva a lanterna. São oito.”', { quem: 'bilhete', dur: 3 }); ela.humor('feliz').pular(2); som('luz'); await espera(.7); ir('jl');
}
async function jl(cam) {
  musica('neve', .22); floresta(cam, 0); const { W, pe } = V, bichos = [['brown-bear', pe ? .16 : .12, 640, 120], ['penguin-presents', pe ? .8 : .87, 815, 84], ['gingerbread-man', pe ? .5 : .5, 905, 90]]; bichos.forEach(([n, x, y, h]) => por(amigo(cam, n, 0, 0, h * (pe ? 1 : 1.3)), x * W, y));
  const cols = pe ? 2 : 4, rows = 8 / cols, y0 = pe ? 380 : 430, y1 = 930, celas = mistura([...Array(8).keys()]).map(i => [(i % cols + .5) / cols * W + rnd(-.24, .24) * W / cols, y0 + (Math.floor(i / cols) + .5) / rows * (y1 - y0) + rnd(-.24, .24) * (y1 - y0) / rows]);
  const bil = celas.map(([x, y]) => { const g = G(bilhete, cam); g.classList.add('bil'); gsap.set(g, { x, y, rotation: rnd(-18, 18), scale: pe ? 1 : 1.2 }); return { g, x, y }; });
  G('', cam).innerHTML = bichos.map(([, x, y, h], i) => { const yy = y - h * (pe ? 1 : 1.3) * .75; return `<g class="olho" fill="#FFE9B0"><circle cx="${x * W - 9}" cy="${yy}" r="4.500"/><circle cx="${x * W + 9}" cy="${yy}" r="4.500"/></g>`; }).join('');
  const T = 3400, esc = G(`<defs><radialGradient id="lanterna"><stop offset="0" stop-color="#FFE3A0" stop-opacity=".12"/><stop offset=".052" stop-color="#FFD27A" stop-opacity=".12"/><stop offset=".075" stop-color="#0E0930" stop-opacity=".78"/><stop offset=".1" stop-color="#0E0930" stop-opacity=".95"/><stop offset="1" stop-color="#0E0930" stop-opacity=".95"/></radialGradient></defs><rect x="${-T}" y="${-T}" width="${T * 2}" height="${T * 2}" fill="url(#lanterna)"/>`, cam); let lx = W / 2, ly = 620, ax = lx, ay = ly, tx = 0, ty = 0; const k = pe ? .62 : .85; esc.setAttribute('transform', `translate(${lx} ${ly}) scale(${k})`);
  const olhos = cam.querySelectorAll('.olho'); esc.after(...[...olhos]); olhos.forEach((o, i) => gsap.timeline({ repeat: -1, repeatDelay: 1.7 + i * .8 }).to(o, { opacity: 0, duration: .06 }).to(o, { opacity: 1, duration: .1, delay: .08 }));
  await P.convite('Os bilhetes', `${P.toque ? 'Arraste o dedo' : 'Mexa o mouse'} para mover a lanterna e encontre os 8 bilhetes que ele escondeu.`);
  const pl = P.placar('Bilhetes', 8); let n = 0, pausa = 0, foco = 0, quem = null; const mira = e => { const p = P.ponto(e); ax = p.x; ay = p.y - (e.pointerType === 'touch' ? 62 : 0); };
  P.ouvir(P.mundo, 'pointerdown', mira); P.ouvir(P.mundo, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) mira(e); }); const K = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }; P.ouvir(window, 'keydown', e => { if (K[e.key]) [tx, ty] = K[e.key]; }); P.ouvir(window, 'keyup', e => { if (K[e.key]) tx = ty = 0; });
  P.aoQuadro(dt => {
    ax = Math.max(0, Math.min(W, ax + tx * 420 * dt)); ay = Math.max(200, Math.min(985, ay + ty * 420 * dt)); const f = Math.min(1, dt * 11); lx += (ax - lx) * f; ly += (ay - ly) * f; esc.setAttribute('transform', `translate(${lx} ${ly}) scale(${k})`); pausa -= dt;
    olhos.forEach((o, i) => { const [, x, y, h] = bichos[i]; o.style.visibility = Math.hypot(x * W - lx, y - h * .7 - ly) < 150 * k ? 'hidden' : ''; });
    if (pausa > 0 || n >= 8) return; const q = bil.find(b => !b.ok && Math.hypot(b.x - lx, b.y - ly) < (pe ? 58 : 66)); if (q !== quem) { quem = q; foco = 0; } if (!q) return; foco += dt; if (foco < .22) return;
    q.ok = true; quem = null; pausa = 2.6; som('presente', .5); som('sino1', .15); proximaNota(); estouro(q.x, q.y, 36, .9); cam.append(q.g); gsap.to(q.g, { x: W / 2, y: pe ? 330 : 300, rotation: 360, scale: 2.2, duration: .7, ease: 'back.out(1.3)' }); gsap.to(q.g, { opacity: 0, scale: 3, duration: .5, delay: 2.1 }); const txt = BILHETES[n]; pl(++n); if (n < 8) diz(txt, { dur: 4.6 }); else acaba(txt);
  });
  const acaba = async txt => {
    await diz(txt, { dur: 4.6 }); const y = CH(), s = S(), ele = new Pessoa('ele', cam).em(W / 2 + 230, y, s), ela = new Pessoa('ela', cam).em(W / 2 - 230, y, s); gsap.to(esc, { opacity: 0, duration: 1.4 }); olhos.forEach(o => o.remove()); gsap.to(cam.querySelector('.claro'), { opacity: .5, duration: 1.4 }); ele.ir(W / 2 + 50 * s, 1.3); await ela.ir(W / 2 - 50 * s, 1.3); ela.humor('doce').bracos(14, -45); ele.humor('doce').bracos(14, -45); estouro(W / 2, y - 220, 60, 1.2);
    await diz('Achei você.', { quem: 'ela', dur: 2.6 }); await diz('Eu nunca fui longe.', { quem: 'ele', dur: 3 }); await P.venceu('Oito bilhetes. E ainda faltou papel.'); segue('hg');
  };
}

// ---------- 8. A nossa árvore ----------
async function ha(cam) {
  musica('historia'); fundoCampo(cam); const { W, pe } = V, y = CH(), s = S(), ant = estado.enfeites; estado.enfeites = []; montaArvore(cam, W / 2, pe ? 800 : 815, pe ? .82 : 1); estado.enfeites = ant;
  const ela = new Pessoa('ela', cam).em(W * (pe ? .2 : .3), y, s), ele = new Pessoa('ele', cam).em(W * (pe ? .8 : .7), y, s); ele.lado(-1).humor('triste');
  await espera(.5); await diz('Procurei na cidade, na montanha, na floresta, no lago e até na chaminé.', { quem: 'ele' }); ele.bracos(50, -50); await diz('E nada do maior presente do mundo.', { quem: 'ele' });
  ela.bracos(14, -90); await diz('Então para um pouquinho. Vem montar a árvore comigo.', { quem: 'ela' }); ele.humor('feliz').bracos(14, -14).pular(1);
  await diz('Eu trouxe o pisca-pisca do ano passado!', { quem: 'ele' }); let fio = ''; for (let i = 0; i < 15; i++) { const a = i * 2.4, r = 20 + i % 4 * 11; fio += `<circle cx="${(Math.cos(a) * r).toFixed(0)}" cy="${(Math.sin(a) * r - 50).toFixed(0)}" r="7" fill="${['#FFD978', '#FF9F8C', '#8FE3C8', '#F4668F'][i % 4]}"/>`; }
  const bolo = G(`<g fill="none" stroke="#3E6B4F" stroke-width="7"><ellipse cy="-50" rx="54" ry="34"/><ellipse cy="-50" rx="34" ry="54"/><ellipse cy="-50" rx="54" ry="30" transform="rotate(45 0 -50)"/><ellipse cy="-50" rx="54" ry="30" transform="rotate(-45 0 -50)"/><path d="M40-20Q90 10 120-10"/></g>${fio}`, cam); som('boing', .4); await anima(bolo, { startAt: { x: ele.x, y: y - 300, rotation: 0 }, x: W / 2, y: y + 10, rotation: -360, duration: .9, ease: 'bounce.out' }); ela.humor('triste');
  await diz('Deu um nozinho.', { quem: 'ele', dur: 2.4 }); await diz('Um?', { quem: 'ela', dur: 2.2 }); ir('jp');
}

// ---------- Jogo: pisca-pisca embolado ----------
async function jp(cam) {
  musica('relogio'); fundoCampo(cam, .3); const { W, pe } = V; G(`<rect width="${W}" height="1000" fill="#1B1446" opacity=".5"/>`, cam); const C = pe ? 4 : 6, L = pe ? 5 : 3, t = pe ? Math.min(106, (W - 26) / 4) : 172, x0 = W / 2 - t * (C - 1) / 2, y0 = (pe ? 455 : 450) - t * (L - 1) / 2, N = C * L, DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
  const sol = Array(N).fill(0), viz = (i, d) => { const x = i % C + DX[d], y = Math.floor(i / C) + DY[d]; return x < 0 || y < 0 || x >= C || y >= L ? -1 : y * C + x; }, orig = Math.floor(L / 2) * C, visto = new Set([orig]), pilha = [orig];
  while (pilha.length) { const i = pilha[pilha.length - 1 - (Math.random() < .3 ? Math.floor(Math.random() * pilha.length) : 0)], op = [0, 1, 2, 3].filter(d => { const v = viz(i, d); return v >= 0 && !visto.has(v); }); if (!op.length) { pilha.splice(pilha.indexOf(i), 1); continue; } const d = op[Math.floor(Math.random() * op.length)], v = viz(i, d); sol[i] |= 1 << d; sol[v] |= 1 << (d + 2) % 4; visto.add(v); pilha.push(v); }
  const gira = b => (b << 1 | b >> 3) & 15, est = sol.map(b => { let r = Math.floor(Math.random() * 4); while (r--) b = gira(b); return b; }); if (est.every((b, i) => b === sol[i])) est[0] = gira(est[0]);
  const COR = ['#FFD978', '#FF9F8C', '#8FE3C8', '#FF9FC0'], P0 = [[0, -50], [50, 0], [0, 50], [-50, 0]];
  const pec = est.map((b, i) => { const g = G(`<rect x="-47" y="-47" width="94" height="94" rx="15" fill="#33237A"/><g class="gira"><g class="fio" fill="none" stroke="#6E5DB5" stroke-width="13" stroke-linecap="round">${P0.map((p, d) => b >> d & 1 ? `<path d="M0 0L${p}"/>` : '').join('')}</g><circle class="lamp" r="${[1, 2, 4, 8].includes(b) ? 21 : 13}" fill="#6E5DB5"/></g><rect class="foco" opacity="0" x="-46" y="-46" width="92" height="92" rx="14" fill="none" stroke="#fff" stroke-width="5"/>`, cam); por(g, x0 + i % C * t, y0 + Math.floor(i / C) * t, t / 100); botaoSvg(g, `Peça ${i + 1}`); return { g, r: g.querySelector('.gira'), a: 0 }; });
  const tom = G('<rect x="-34" y="-24" width="40" height="48" rx="11" fill="#FF6F59"/><path d="M-2-11H12M-2 11H12" stroke="#FFC15A" stroke-width="8" stroke-linecap="round"/><path d="M-24 0L-14-10V-2H-8L-18 10V2H-24Z" fill="#FFF3E0"/>', cam); por(tom, x0 - t * .5 - (pe ? -4 : 22), y0 + Math.floor(orig / C) * t, pe ? .62 : 1.2);
  await P.convite('Um nozinho', `${P.toque ? 'Toque' : 'Clique'} nas peças para girar os fios. A luz sai da tomada e precisa chegar em todas as lâmpadas.`);
  const pl = P.placar('Lâmpadas', N); let fim = false, antes = 0;
  const luz = () => { const on = new Set([orig]), f = [orig]; while (f.length) { const i = f.pop(); for (let d = 0; d < 4; d++) { const v = viz(i, d); if (v >= 0 && !on.has(v) && est[i] >> d & 1 && est[v] >> (d + 2) % 4 & 1) { on.add(v); f.push(v); } } } pec.forEach((p, i) => { const l = on.has(i); p.g.querySelector('.fio').setAttribute('stroke', l ? '#FFC15A' : '#6E5DB5'); p.g.querySelector('.lamp').setAttribute('fill', l ? COR[i % 4] : '#6E5DB5'); }); pl(on.size); if (on.size > antes) proximaNota(); antes = on.size; if (on.size === N && !fim) { fim = true; acaba(); } };
  const vira = i => { if (fim) return; som('clique', .5); est[i] = gira(est[i]); const p = pec[i]; p.a += 90; p.r.setAttribute('data-ok', est[i] === sol[i]); gsap.to(p.r, { rotation: p.a, svgOrigin: '0 0', duration: .2, ease: 'back.out(1.6)' }); luz(); };
  pec.forEach((p, i) => { P.ouvir(p.g, 'pointerdown', () => vira(i)); P.ouvir(p.g, 'keydown', e => { if (tecla(e)) { e.preventDefault(); vira(i); } }); }); luz();
  const rod = document.createElement('div'); rod.className = 'rodape'; rod.append(P.botao('Me dá uma dica', () => { const i = est.findIndex((b, i) => b !== sol[i]); if (i < 0 || fim) return; while (est[i] !== sol[i]) vira(i); estouro(x0 + i % C * t, y0 + Math.floor(i / C) * t, 24, .7); }, 'sec')); if (!fim) P.painel.append(rod);
  const acaba = async () => { rod.remove(); pec.forEach((p, i) => gsap.to(p.g.querySelector('.lamp'), { opacity: .4, duration: .35, delay: i * .05, yoyo: true, repeat: 9 })); som('sino1', .3); await P.venceu('Era um nozinho mesmo. Uns vinte.'); segue('j3'); };
}
export const NOVAS = { hk, jm, hy, jb, hd, jt, hs, js, hb, hf, jl, ha, jp };
