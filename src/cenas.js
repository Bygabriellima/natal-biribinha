import gsap from 'gsap';
import * as A from './arte.js';
import { G, por, img, Pessoa } from './arte.js';
import * as P from './palco.js';
import { V, estado, diz, espera, anima, estouro, tela, ir } from './palco.js';
import { som, musica, nota, NOITE, NOTA_S, proximaNota, zeraNotas, destravar } from './audio.js';
import { escreverNome, setVento, forca } from './fx.js';
import { CARTA, SECRETA } from './carta.js';

export const rnd = (a, b) => a + Math.random() * (b - a), pega = l => l[Math.floor(Math.random() * l.length)];
export const segue = prox => ir(estado.avulso ? 'festa' : prox);
export const pisca = cam => gsap.to(cam.querySelectorAll('.pisca'), { opacity: .15, duration: 1.4, stagger: { each: .09, repeat: -1, yoyo: true, from: 'random' } });

// ---------- Cenário: a cidade dela, em degraus na montanha ----------
export function cidade(cam, { acesa = false, claro = acesa ? .75 : 0, aoFundo = false } = {}) {
  const { W, pe } = V;
  G(A.ceu(W, claro) + A.lua(pe ? W * .87 : W * .13, pe ? 285 : 190, pe ? 30 : 56), cam); pisca(cam);
  const linhas = pe ? [[470, 3, 0], [607, 3, .5], [742, 3, 0]] : [[585, 4, .5], [748, W > 1100 ? 5 : 4, 0]];
  const cores = ['#6B55B8', '#A394DC', '#C9BEEE', '#E7E0FB'], casas = []; let k = 0;
  const alto = A.monte(linhas[0][0] - 95, pe ? 26 : 70, W / 5, 1.2); G(`<path d="${A.caminho(alto, W)}" fill="#5A459F"/>`, cam);
  linhas.forEach(([y, n, off], li) => {
    const f = A.monte(y - 8, pe ? 9 : 22, W / 6, li * 2 + .5), camada = G(`<path d="${A.caminho(f, W)}" fill="${cores[li + (pe ? 0 : 1)]}"/>`, cam);
    const passo = W / n, w = Math.min(passo * .7, pe ? 112 : 190);
    for (let i = 0; i < n; i++) { const x = passo * (i + .5) + (off - .25) * passo * .32; if (i) camada.insertAdjacentHTML('beforeend', A.pinheiro(x - passo * .5, f(x - passo * .5) + 6, pe ? .55 : .95 + (i % 2) * .25)); }
    for (let i = 0; i < n; i++) {
      const x = passo * (i + .5) + (off - .25) * passo * .32, h = pe ? 64 + (k * 13) % 22 : 92 + (k * 37) % 58, yy = f(x) + 9;
      const atras = G('', camada), g = G(A.casa(k, w, h, A.PAREDES[k % 9]), camada, 'casa'); por(g, x, yy); por(atras, x, yy);
      casas.push({ g, atras, x, y: yy, w, h, alt: h + w * (k % 4 === 1 ? .82 : .55), k }); if (acesa) A.acender(g, .01); k++;
    }
  });
  const chao = A.monte(pe ? 800 : 806, 9, W / 5, 3); G(`<path d="${A.caminho(chao, W)}" fill="#F4F0FF"/><path d="${A.caminho(x => chao(x) + 95 + Math.sin(x / 90) * 8, W)}" fill="#E4DCFA"/>`, cam);
  if (acesa) casas.filter((_, i) => i % 3 === 0).forEach((c, i) => gsap.delayedCall(i * .7, function fuma() { const g = G('<circle r="9" fill="#EDE6FF"/>', c.g.parentNode); gsap.set(g, { x: c.x + c.w * .22, y: c.y - c.h - c.w * .5, scale: .5, opacity: .55 }); gsap.to(g, { x: `+=${rnd(8, 34)}`, y: '-=80', scale: 2.3, opacity: 0, duration: 2.8, ease: 'none', onComplete: () => g.remove() }); gsap.delayedCall(1.3, fuma); }));
  if (!aoFundo) G(A.pinheiro(-4, pe ? 850 : 890, pe ? 1 : 2) + A.pinheiro(W + 4, pe ? 840 : 880, pe ? 1.1 : 2.2, '#3A9B7E', '#2F8B72'), cam);
  return casas;
}
export const S = () => (V.pe ? .78 : .92), CH = () => (V.pe ? 935 : 945);
export const boneco = `<ellipse cy="3" rx="70" ry="11" fill="#4a3890" opacity=".25"/><circle cy="-52" r="58" fill="#fff"/><path d="M20 2A58 58 0 0 0 40-94A70 70 0 0 1 20 2Z" fill="#D9D0F5"/><circle cy="-66" r="5" fill="#3A2380"/><circle cy="-44" r="5" fill="#3A2380"/><path d="M-56-62L-98-92M56-62L98-92" stroke="#6B4037" stroke-width="7" stroke-linecap="round"/><g class="cabeca"><circle cy="-134" r="41" fill="#fff"/><circle cx="-14" cy="-142" r="5" fill="#2B1626"/><circle cx="14" cy="-142" r="5" fill="#2B1626"/><path d="M0-134L34-126L0-121Z" fill="#FF9F5A"/><path d="M-14-112Q0-104 14-112" fill="none" stroke="#2B1626" stroke-width="4" stroke-linecap="round"/><path d="M-34-164H34V-172H22V-206H-22V-172H-34Z" fill="#4B357F" stroke="#4B357F" stroke-width="6" stroke-linejoin="round"/><path d="M-24-178H24" stroke="#FF6F59" stroke-width="10"/></g><path d="M-36-98Q0-80 36-98" fill="none" stroke="#4FB6A8" stroke-width="15" stroke-linecap="round"/>`;

// ---------- 0. Capa ----------
function capa(cam) {
  document.title = 'Biribinha, uma história de Natal';
  cidade(cam); const { W, pe } = V, ela = new Pessoa('ela', cam).em(W / 2, pe ? 865 : 850, pe ? .92 : .8);
  gsap.delayedCall(1.2, () => ela.acenar()); gsap.delayedCall(6, function r() { ela.acenar(); gsap.delayedCall(6, r); });
  const c = document.createElement('header'); c.className = 'capa'; c.innerHTML = '<h1>Biribinha</h1><p>uma história de Natal</p>'; P.painel.append(c);
  const r = document.createElement('div'); r.className = 'rodape';
  let foi = false;
  const guardada = estado.cena; if (guardada) r.append(P.botao('Continuar a história', () => { destravar(); estado.avulso = false; ir(guardada); }));
  r.append(P.botao(guardada ? 'Começar de novo' : 'Jogar a primeira biribinha', () => {
    if (foi) return; foi = true; destravar(); musica('historia'); estado.avulso = false; estado.enfeites = []; zeraNotas();
    som('jogar'); ela.humor('ooh').bracos(14, -165, .15); r.style.visibility = 'hidden';
    const b = G(A.biribinha, cam), y0 = ela.y - 260, alvo = pe ? 420 : 380; gsap.set(b, { x: W / 2 + 40, y: y0 });
    gsap.to(b, { y: alvo, x: W / 2, rotation: 720, duration: .65, ease: 'power2.out', onComplete: () => {
      b.remove(); som('luz'); som('sino1', .25); proximaNota(); estouro(W / 2, alvo, 150, 2.4); ela.humor('feliz').pular(2).bracos(150, -150);
      gsap.delayedCall(.9, () => ir('h1', tela(W / 2, alvo)));
    } });
  }, guardada ? 'sec' : ''));
  P.painel.append(r);
  gsap.from(c.children, { y: -40, opacity: 0, duration: .8, stagger: .15, ease: 'back.out(1.8)', delay: .4 });
}

// ---------- 1. O maior presente do mundo ----------
async function h1(cam) {
  musica('historia');
  const casas = cidade(cam, { acesa: true }), { W, pe } = V, s = S(), y = CH();
  const bx = W * (pe ? .8 : .68), bon = G('', cam); por(bon, bx, y - 45, pe ? .8 : 1); bon.innerHTML = boneco; const cab = bon.querySelector('.cabeca');
  const ele = new Pessoa('ele', cam).em(-80, y, s);
  const monteFrente = G(`<path d="M-170 110C-120 105-95 6-40-8C10-28 50-14 80 22C105 52 130 104 175 110Z" fill="#fff"/><path d="M60 110C75 70 62 20 30-10C58-8 72 8 80 22C105 52 130 104 175 110Z" fill="#D3C8F3"/>`, cam); const mx = W * (pe ? .36 : .4); por(monteFrente, mx, y + 25, pe ? .85 : 1.1);
  gsap.set(monteFrente, { opacity: 1 });
  await espera(.6); ele.ir(mx, 2.6);
  await diz('Era uma vez um moço que procurava o maior presente do mundo.');
  ele.humor('ooh').bracos(150, -150).pular(3, 70); som('boing', .3);
  await diz('Procurou no alto.', { dur: 2.2 });
  ele.bracos(14, -14); som('neve-toque'); anima(ele.root, { y: y + 330, duration: .55, ease: 'back.in(1.4)' });
  await diz('Procurou embaixo.', { dur: 2.2 });
  ele.chapeu.innerHTML = '<path d="M-44-268C-50-300-24-316 0-312C28-318 52-298 44-268Q0-282-44-268Z" fill="#fff"/>'; ele.humor('triste');
  som('boing', .4); await anima(ele.root, { y, duration: .4, ease: 'back.out(2)' }); estouro(mx, y - 200 * s, 24); await espera(.5);
  ele.ir(bx - 95 * (pe ? .9 : 1.2), 1).then(() => { ele.bracos(14, -120); som('tampa'); gsap.to(cab, { y: -75, rotation: 14, svgOrigin: '0 -134', duration: .5, ease: 'back.out(2)' }); });
  await diz('Procurou até dentro do boneco de neve.');
  gsap.to(cab, { y: 0, rotation: 0, duration: .4, ease: 'bounce.out' }); ele.bracos(14, -14); som('ops');
  await diz('Nada.', { dur: 1.7 });
  ele.lado(-1); ele.chapeu.innerHTML = '';
  // apagão
  som('apito', .7); musica(null); gsap.to(cam.querySelector('.claro'), { opacity: 0, duration: 1.4 });
  casas.forEach((c, i) => gsap.delayedCall(i * .13, () => { A.apagar(c.g); som('clique', .4); }));
  ele.humor('ooh'); await espera(1.4);
  await diz('Aí, bem na noite de Natal, a cidade inteira se apagou.');
  ele.humor('triste').bracos(60, -60);
  await diz('Eu juro que não encostei em nada.', { quem: 'ele' });
  ele.bracos(14, -14);
  await diz('Só uma pessoa no mundo podia resolver isso.');
  const ex = W * (pe ? .4 : .36), ela = new Pessoa('ela', cam); ela.em(ex, y + 8, s * 1.04); cam.insertBefore(ela.root, monteFrente); gsap.set(monteFrente, { display: 'none' });
  gsap.from(ela.root, { scale: 0, duration: .5, ease: 'back.out(2)' }); estouro(ex, y - 170 * s, 130, 1.8); som('luz'); som('uau'); proximaNota(); musica('historia');
  ele.humor('feliz'); ela.bracos(150, -150).pular(2);
  await diz('Itauana. Mais conhecida como <em>Biribinha</em>.');
  ela.acenar(); await diz('Pequena no apelido. Mas onde ela chega, estoura luz.');
  ir('j1');
}

// ---------- Jogo 1. Acenda a cidade ----------
async function j1(cam) {
  musica('aconchego'); zeraNotas();
  const casas = cidade(cam), { W, pe } = V, y = CH(), ela = new Pessoa('ela', cam).em(W * (pe ? .5 : .5), y + 20, pe ? .7 : .72);
  const donos = [['personagens/penguin-presents', 1], ['personagens/santa-sleep', 3, 'ronco'], ['personagens/snow-monster', 5], ['personagens/gingerbread-man', 7], ['personagens/brown-bear', 8]];
  casas.forEach(c => { c.g.setAttribute('tabindex', '0'); c.g.setAttribute('role', 'button'); c.g.setAttribute('aria-label', 'Casa apagada'); });
  await P.convite('Acenda a cidade', `${P.toque ? 'Toque' : 'Clique'} nas casas apagadas para jogar biribinhas nelas.`);
  const pl = P.placar('Casas', casas.length); let n = 0, fim = false, ult = 0; P.mundo.style.cursor = 'crosshair';
  const joga = (x, yy, alvo) => {
    if (fim) return; ult = 0; const px = ela.x + (x < ela.x ? -34 : 34), py = ela.y - 215 * .7; if (alvo) alvo.mira = true;
    ela.lado(1); x < ela.x ? ela.bracos(165, -14, .1) : ela.bracos(14, -165, .1); gsap.delayedCall(.25, () => ela.bracos(14, -14));
    som('jogar', .4); const b = G(A.biribinha, cam), o = { t: 0 }, alto = Math.min(py, yy) - 90, d = .3 + Math.hypot(x - px, yy - py) / 1900;
    gsap.to(o, { t: 1, duration: d, ease: 'none', onUpdate: () => { const t = o.t, u = 1 - t; b.setAttribute('transform', `translate(${u * u * px + 2 * u * t * (px + x) / 2 + t * t * x} ${u * u * py + 2 * u * t * alto + t * t * yy}) rotate(${t * 900})`); }, onComplete: () => {
      b.remove(); estouro(x, yy, alvo ? 60 : 16, alvo ? 1.2 : .6); som('luz', .5); if (!alvo) return som('neve-toque', .4);
      A.acender(alvo.g); alvo.g.setAttribute('aria-label', 'Casa acesa'); proximaNota(); pl(++n);
      gsap.fromTo(alvo.g.querySelectorAll(':scope > *'), { y: 0 }, { y: -7, duration: .1, yoyo: true, repeat: 1 });
      gsap.to(cam.querySelector('.claro'), { opacity: n / casas.length * .75, duration: .8 });
      const dono = donos.find(q => q[1] === alvo.k);
      if (dono) { const t = V.pe ? 78 : 118, g = G(img(dono[0], t * 1.2, t), alvo.atras), q = g; q.setAttribute('transform', `translate(${-alvo.w * .2} 0)`); gsap.fromTo(g.firstChild, { y: -alvo.alt * .3 }, { y: -alvo.alt * .62, duration: .55, delay: .2, ease: 'back.out(2.4)' }); gsap.delayedCall(.25, () => som(dono[2] || 'boing', .3)); }
      if (n === casas.length) { fim = true; vence(); }
    } });
  };
  const vence = async () => { await espera(.9); ela.pular(4).bracos(150, -150); await P.venceu('A cidade toda acesa. De novo por sua causa.'); segue('h2'); };
  P.ouvir(P.mundo, 'pointerdown', e => { const p = P.ponto(e); const c = [...casas].reverse().find(c => { const sobe = Math.max(0, c.y - c.h - p.y) / (c.alt - c.h); return !c.mira && p.y < c.y + 14 && sobe < 1.1 && Math.abs(p.x - c.x) < (c.w / 2 + 10) * Math.max(.12, 1 - sobe * .85); }); c ? joga(c.x, c.y - c.h * .6, c) : joga(p.x, p.y); });
  casas.forEach(c => P.ouvir(c.g, 'keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !c.mira) { e.preventDefault(); joga(c.x, c.y - c.h * .6, c); } }));
  P.aoQuadro(dt => { ult += dt; if (ult > 5 && !fim) { ult = 0; const c = casas.find(c => !c.mira); if (c) { const [a, b] = tela(c.x, c.y - c.h * .6); estouro((a - V.dx) / V.s, (b - V.dy) / V.s, 9, .5); gsap.fromTo(c.g.querySelector('.brilho'), { opacity: 0 }, { opacity: .7, duration: .5, yoyo: true, repeat: 1 }); } } });
}

// ---------- 2. O vento ----------
const CP = [['#FF6F59', '#FFE3A0'], ['#4FB6A8', '#FFF3E0'], ['#8E7BEE', '#FFC15A'], ['#F4668F', '#FFF3E0'], ['#FFB84D', '#D8433C'], ['#4C9BDB', '#FFE3A0']];
const pres = (i, t = 60) => A.presente(...CP[i % 6], t);
async function h2(cam) {
  musica('historia'); cidade(cam, { acesa: true }); const { W, pe } = V, y = CH(), s = S();
  const pil = [], px = W * (pe ? .5 : .5); [[-62, 0, 0], [0, 0, 1], [62, 0, 2], [-32, -58, 3], [32, -58, 4], [0, -116, 5]].forEach(([a, b, i]) => { const g = G('', cam); gsap.set(g, { x: px + a * (pe ? .85 : 1.2), y: y - 30 + b * (pe ? .85 : 1.2) }); g.innerHTML = pres(i, pe ? 52 : 74); pil.push(g); });
  const ela = new Pessoa('ela', cam).em(W * (pe ? .17 : .3), y, s), ele = new Pessoa('ele', cam).em(W * (pe ? .83 : .7), y, s); ele.lado(-1);
  await espera(.6); ele.bracos(150, -150).pular(2);
  await diz('Você acendeu tudo! E olha quanto presente. O maior do mundo deve estar aqui.', { quem: 'ele' });
  setVento(150); som('vento', .7); ele.humor('ooh').bracos(100, -50); ela.humor('ooh').bracos(50, -100);
  gsap.to([ela.cab, ela.cabT], { rotation: 7, duration: .3, yoyo: true, repeat: 11 });
  pil.reverse().forEach((g, i) => gsap.to(g, { x: `+=${rnd(80, 400)}`, y: -160, rotation: rnd(-300, 300), duration: rnd(1.5, 2.2), delay: .7 + i * .28, ease: 'power2.in' }));
  gsap.timeline({ delay: 2.1 }).to(ele.root, { y: y - (pe ? 330 : 380), rotation: 22, svgOrigin: '0 0', duration: 1.5, ease: 'power1.inOut' }).to(ele.root, { rotation: -14, duration: .5, yoyo: true, repeat: 1 }).add(() => som('ops')).to(ele.root, { y, rotation: 0, duration: .5, ease: 'power3.in' }).add(() => { som('neve-toque'); estouro(ele.x, y, 40); ele.humor('triste'); });
  await diz('Mas veio um vento e levou tudo.', { dur: 3 }); await diz('Quase levou ele também.', { dur: 3.4 });
  setVento(0); ela.humor('feliz').bracos(14, -165);
  await diz('Tudo que sobe desce. Me dá essa cesta!', { quem: 'ela' });
  ir('j2');
}

// ---------- Jogo 2. Chuva de presentes ----------
const cesta = '<g transform="translate(0 -112)"><path d="M-46-10C-46-62 46-62 46-10" fill="none" stroke="#8D5A34" stroke-width="8"/><path d="M-64-14H64L48 40Q0 50-48 40Z" fill="#C98A4B"/><path d="M-60 2H60M-54 20H54" stroke="#A86F38" stroke-width="5"/><path d="M-36-12L-30 42M0-12V46M36-12L30 42" stroke="#A86F38" stroke-width="5"/><rect x="-70" y="-22" width="140" height="15" rx="7" fill="#E0A768"/></g>';
async function j2(cam) {
  musica('chuva'); cidade(cam, { acesa: true, aoFundo: true }); const { W, pe } = V, y = CH() + 20, s = pe ? .74 : .84;
  const ele = new Pessoa('ele', cam).em(W * .75, y - 75, s * .72), ela = new Pessoa('ela', cam).em(W / 2, y, s); ela.mao.innerHTML = cesta; ela.bracos(-12, 12);
  await P.convite('Chuva de presentes', `${P.toque ? 'Arraste o dedo' : 'Mexa o mouse ou use as setas'} para correr e pegar 15 presentes na cesta.`);
  const TOT = 15, pl = P.placar('Presentes', TOT); let n = 0, alvo = W / 2, t = .2, fim = false, gelo = 0, tec = 0; const it = [];
  const mira = e => { alvo = Math.max(40, Math.min(W - 40, P.ponto(e).x)); };
  P.ouvir(P.mundo, 'pointerdown', mira); P.ouvir(P.mundo, 'pointermove', e => { if (e.pointerType === 'mouse' || e.buttons) mira(e); });
  P.ouvir(window, 'keydown', e => { if (e.key === 'ArrowLeft') tec = -1; if (e.key === 'ArrowRight') tec = 1; }); P.ouvir(window, 'keyup', e => { if (e.key.startsWith('Arrow')) tec = 0; });
  (async function atrapalhado() { while (!fim) { const x = rnd(60, W - 60); await ele.ir(x, Math.abs(x - ele.x) / 330 + .1); ele.bracos(150, -150).humor('ooh').pular(1, 60); await espera(.5); if (Math.random() < .5) { som('ops', .25); await anima(ele.pula, { rotation: 88, y: 0, svgOrigin: '0 0', duration: .3 }); ele.humor('triste'); await espera(.9); await anima(ele.pula, { rotation: 0, duration: .3 }); } ele.bracos(14, -14).humor('feliz'); } })();
  P.aoQuadro(dt => {
    if (tec) alvo = Math.max(40, Math.min(W - 40, alvo + tec * 900 * dt));
    gelo -= dt; const dx = alvo - ela.x, v = Math.sign(dx) * Math.min(Math.abs(dx) * 9, gelo > 0 ? 220 : pe ? 900 : 1700) * dt;
    if (Math.abs(dx) > 5) { ela.x += v; gsap.set(ela.root, { x: ela.x }); ela.andar(true); } else ela.andar(false);
    if (gelo <= 0 && ela.chapeu.firstChild) { ela.chapeu.innerHTML = ''; ela.humor('feliz'); }
    t -= dt;
    if (t < 0 && !fim) {
      t = rnd(.55, .95) - n * .012; const bola = n > 2 && Math.random() < .24, g = G('', cam), t2 = pe ? 50 : 66;
      g.innerHTML = bola ? `<circle r="${t2 * .42}" cy="${-t2 * .42}" fill="#fff"/><circle r="${t2 * .3}" cx="${-t2 * .08}" cy="${-t2 * .5}" fill="#E4DCFA"/>` : pres(Math.floor(Math.random() * 6), t2);
      const perto = Math.max(50, Math.min(W - 50, ela.x + rnd(-1, 1) * (pe ? W : 620)));
      it.push({ g, bola, x: perto, y: -60, v: rnd(270, 340) + n * 9, r: rnd(-40, 40), a: 0 });
    }
    for (let i = it.length; i--;) {
      const q = it[i]; q.y += q.v * dt; q.a += q.r * dt; q.g.setAttribute('transform', `translate(${q.x + Math.sin(q.y / 90) * 8} ${q.y}) rotate(${q.a})`);
      const cy = ela.y - 128 * s;
      if (!fim && q.y > cy && q.y < cy + 95 && Math.abs(q.x - ela.x) < 82 * s + 14) {
        q.g.remove(); it.splice(i, 1);
        if (q.bola) { gelo = 1.3; som('splash'); som('ops', .4); estouro(q.x, cy, 20, .6); ela.humor('ooh').chapeu.innerHTML = '<path d="M-56-262C-62-310-26-326 0-320C32-328 62-306 56-262Q30-280 0-270Q-30-282-56-262Z" fill="#fff"/>'; }
        else { pl(++n); som('ponto', .35); proximaNota(); estouro(q.x, cy, 24, .8); if (n >= TOT) { fim = true; acaba(); } }
      } else if (q.y > y + 12) { it.splice(i, 1); som('neve-toque', .15); estouro(q.x, y, 8, .4); gsap.to(q.g, { opacity: 0, duration: .5, onComplete: () => q.g.remove() }); }
    }
  });
  const acaba = async () => { ela.humor('feliz').pular(3); alvo = ela.x; await P.venceu('Pegou todos! Ele pegou zero, mas se esforçou.'); segue('h3'); };
}

// ---------- 3. Meia, meia, biscoito ----------
async function h3(cam) {
  musica('historia'); cidade(cam, { acesa: true }); const { W, pe } = V, y = CH(), s = S();
  const ela = new Pessoa('ela', cam).em(W * (pe ? .17 : .28), y, s), ele = new Pessoa('ele', cam).em(W * (pe ? .83 : .66), y, s); ele.lado(-1);
  const cx = W * (pe ? .5 : .47), t = pe ? 96 : 130; let g;
  const traz = i => { g = G('', cam); g.innerHTML = pres(i, t); gsap.set(g, { x: cx, y: y - 10 }); som('presente', .5); return anima(g, { startAt: { y: -80 }, y: y - 10, duration: .5, ease: 'bounce.out' }); };
  const abre = async (src, w, h, txt) => { som('tampa'); gsap.fromTo(g, { rotation: -6 }, { rotation: 6, duration: .07, repeat: 7, yoyo: true }); await espera(.6); estouro(cx, y - 60, 40); som('luz'); g.innerHTML = `<g>${img(src, w, h)}</g>`; gsap.set(g, { rotation: 0 }); gsap.from(g.firstChild, { y: 60, scale: .2, svgOrigin: '0 0', duration: .5, ease: 'back.out(2.5)' }); await diz(txt, { dur: 2.1 }); };
  await espera(.5); await diz('Agora sim. Vamos ver qual é o maior do mundo.', { quem: 'ele' });
  await traz(0); await abre('objetos/stocking-red', 110, 150, 'Meia.'); ele.humor('doce'); await anima(g, { x: -120, duration: .4 });
  await traz(2); await abre('objetos/stocking-pink', 110, 150, 'Outra meia.'); ele.humor('triste'); await anima(g, { x: -120, duration: .4 });
  await traz(4); await abre('personagens/gingerbread-man', 120, 160, 'Um biscoito.'); ela.humor('ooh');
  gsap.to(g.firstChild, { y: -26, duration: .13, yoyo: true, repeat: -1 }); gsap.fromTo(g, { rotation: -7 }, { rotation: 7, duration: .13, yoyo: true, repeat: -1 }); som('boing', .4); gsap.to(g, { x: W + 160, duration: 2, ease: 'power1.in' });
  await diz('Com pressa.', { dur: 2.2 }); ele.humor('triste').bracos(50, -50);
  await diz('Nenhum deles é o maior presente do mundo.', { quem: 'ele' });
  ela.humor('feliz').bracos(14, -100); await diz('Aquele biscoito sabe de alguma coisa. Vem!', { quem: 'ela' });
  ele.humor('ooh'); ela.ir(W + 120, 1.5); await espera(.35); await ele.ir(W + 120, 1.1); ir('hk');
}

// ---------- Jogo 3. A nossa árvore ----------
export const auroraEm = (cam, y) => { const g = G(A.aurora(V.W, y), cam); g.querySelectorAll('.aur').forEach((p, i) => gsap.fromTo(p, { x: -26, opacity: .5 }, { x: 26, opacity: 1, duration: 4 + i * 1.7, yoyo: true, repeat: -1, ease: 'sine.inOut' })); };
export const fundoCampo = (cam, claro = .75) => { const { W, pe } = V; G(A.ceu(W, claro) + A.lua(W * .84, pe ? 285 : 200, pe ? 34 : 56), cam); pisca(cam); const a = A.monte(640, 40, W / 5, 1), b = A.monte(730, 18, W / 4, 3), c = A.monte(800, 8, W / 5, 5); let p = ''; for (let i = 0; i < W / 88; i++) { const x = i * 88 + 20; if (Math.abs(x - W / 2) > (pe ? 90 : 230)) p += A.pinheiro(x, b(x) + 8, .7 + (i * 7 % 5) * .13); } G(`<path d="${A.caminho(a, W)}" fill="#A394DC"/><path d="${A.caminho(b, W)}" fill="#CFC5F1"/>${p}<path d="${A.caminho(c, W)}" fill="#F4F0FF"/>`, cam); };
export const montaArvore = (cam, x, y, s, comEstrela) => { const g = G(A.arvore(), cam); por(g, x, y, s); estado.enfeites.forEach(e => A.enfeitar(g, e)); if (comEstrela) g.querySelector('.topo').innerHTML = A.estrela(36); gsap.to(g.querySelectorAll('.bal'), { rotation: 5, svgOrigin: '0 0', duration: 1.2, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: { each: .1, from: 'random' } }); return g; };
export const ligaLuzes = g => { gsap.to(g.querySelector('.luzes'), { opacity: 1, duration: .5 }); gsap.to(g.querySelector('.brilho'), { opacity: .5, duration: 1 }); gsap.to(g.querySelectorAll('.lampada'), { opacity: .35, duration: .7, stagger: { each: .06, repeat: -1, yoyo: true, from: 'random' } }); };
async function j3(cam) {
  musica('neve'); estado.enfeites = []; fundoCampo(cam); const { W, pe } = V, s = pe ? .98 : 1.12, ty = pe ? 765 : 815, tx = W / 2;
  const arv = montaArvore(cam, tx, ty, s), ele = pe ? null : new Pessoa('ele', cam).em(W / 2 + 390, 850, .9), ela = pe ? null : new Pessoa('ela', cam).em(W / 2 - 390, 850, .9); ele?.lado(-1);
  const n = A.ENFEITES.length, pas = Math.min((W - 20) / n, 104), x0 = W / 2 - pas * (n - 1) / 2, by = pe ? 860 : 905, q = pas / 66;
  const band = G(`<rect x="${x0 - pas * .58}" y="${by - 44 * q}" width="${pas * (n - 1) + pas * 1.16}" height="${88 * q}" rx="${30 * q}" fill="#2A1C66"/>`, cam), sel = G(`<rect x="${-pas * .46}" y="${-37 * q}" width="${pas * .92}" height="${74 * q}" rx="${22 * q}" fill="#5B45AE"/>`, band); gsap.set(sel, { x: x0, y: by });
  let tipo = 0, arr = null, feito = false; const pecas = A.ENFEITES.map((e, i) => { const g = G(`<rect x="-33" y="-42" width="66" height="84" fill="transparent"/><g transform="translate(0 -24)">${e}</g><rect class="foco" opacity="0" x="-31" y="-38" width="62" height="76" rx="14" fill="none" stroke="#fff" stroke-width="4"/>`, band); por(g, x0 + i * pas, by, q); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Enfeite ${i + 1}`); return g; });
  const escolhe = i => { tipo = i; gsap.to(sel, { x: x0 + i * pas, duration: .2 }); };
  await P.convite('A nossa árvore', 'Arraste os enfeites para a árvore, ou escolha um e toque onde quiser. Capricha, que ela vai voltar no final.');
  const pl = P.placar('Enfeites', 8), rod = document.createElement('div'); rod.className = 'rodape'; let pronto = false;
  const poe = (x, y, t) => {
    const e = { t, x: Math.round((x - tx) / s), y: Math.round((y - ty) / s) }; if (feito || !A.naArvore(e.x, e.y) || estado.enfeites.length > 60) return false;
    estado.enfeites.push(e); const g = A.enfeitar(arv, e); gsap.fromTo(g, { rotation: 28, svgOrigin: '0 0' }, { rotation: 0, duration: 1.6, ease: 'elastic.out(1.3,.25)' }); som('pendurar'); proximaNota(); estouro(x, y, 12, .5); pl(estado.enfeites.length);
    if (estado.enfeites.length === 4) ela?.pular(2); if (estado.enfeites.length >= 8 && !pronto) { pronto = true; const b = P.botao('Acender a árvore', () => { b.remove(); acende(); }); rod.append(b); P.painel.append(rod); gsap.from(b, { scale: 0, duration: .4, ease: 'back.out(2)' }); rod.style.bottom = 'calc(var(--sb) + 12px)'; if (!pe) { rod.style.left = '86%'; rod.style.transform = 'translateX(-50%)'; } } return true;
  };
  P.ouvir(P.mundo, 'pointerdown', e => { if (feito) return; const p = P.ponto(e), i = Math.round((p.x - x0) / pas); if (Math.abs(p.y - by) < 46 * q && i >= 0 && i < n) { escolhe(i); arr = { g: G(A.ENFEITES[i], cam), i }; arr.g.style.pointerEvents = 'none'; por(arr.g, p.x, p.y - 34, 1.15); som('clique', .4); } else poe(p.x, p.y, tipo); });
  P.ouvir(window, 'pointermove', e => { if (arr) { const p = P.ponto(e); por(arr.g, p.x, p.y - 34, 1.15); } });
  const larga = e => { if (!arr) return; const p = P.ponto(e); arr.g.remove(); if (p.y < by - 50 * q) poe(p.x, p.y - 14, arr.i); arr = null; }; P.ouvir(window, 'pointerup', larga); P.ouvir(window, 'pointercancel', () => { arr?.g.remove(); arr = null; });
  pecas.forEach((g, i) => P.ouvir(g, 'keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; e.preventDefault(); escolhe(i); for (let k = 0; k < 40; k++) if (poe(tx + rnd(-170, 170) * s, ty + rnd(-480, -40) * s, i)) break; }));
  const acende = async () => { feito = true; P.salvar(); gsap.to(band, { y: 200, opacity: 0, duration: .4 }); som('sino1', .35); ligaLuzes(arv); ela?.bracos(150, -150).pular(3); ele?.bracos(150, -150).pular(3); await P.venceu('Ficou a árvore mais linda da cidade.', tx, 480); segue('h4'); };
}

// ---------- 4. Falta a estrela ----------
async function h4(cam) {
  musica('historia'); fundoCampo(cam); const { W, pe } = V, s = pe ? .82 : 1; const arv = montaArvore(cam, W / 2, pe ? 800 : 815, s); ligaLuzes(arv);
  const ela = new Pessoa('ela', cam).em(W / 2 - (pe ? 135 : 290), CH(), S()), ele = new Pessoa('ele', cam).em(W / 2 + (pe ? 135 : 290), CH(), S()); ele.lado(-1);
  await espera(.6); await diz('Ficou perfeita.', { quem: 'ele', dur: 2.4 }); ela.humor('ooh').bracos(14, -155);
  const v = arv.querySelector('.topo'); v.innerHTML = '<circle r="34" fill="none" stroke="#FFE3A0" stroke-width="5" stroke-dasharray="9 11" stroke-linecap="round"/>'; gsap.to(v.firstChild, { rotation: 360, svgOrigin: '0 0', duration: 9, repeat: -1, ease: 'none' });
  await diz('Falta a estrela.', { quem: 'ela', dur: 2.4 }); ele.humor('ooh').bracos(60, -60);
  await diz('Onde é que a gente arruma uma estrela a essa hora?', { quem: 'ele' });
  gsap.to([ela.cab, ela.cabT], { rotation: -9, duration: .5 }); gsap.to(ele.cab, { rotation: 9, duration: .5 }); ela.humor('feliz'); gsap.to(cam, { y: 420, duration: 2.8, ease: 'power2.inOut' });
  await diz('Tem um monte ali.', { quem: 'ela', dur: 2.8 }); ir('j4');
}

// ---------- Jogo 4. Ligue as estrelas ----------
async function j4(cam) {
  musica('neve'); const { W, pe } = V; G(A.ceu(W, .12), cam); pisca(cam); const c = A.monte(870, 16, W / 5, 2); G(`<path d="${A.caminho(A.monte(820, 26, W / 6, 0), W)}" fill="#6B55B8"/><path d="${A.caminho(c, W)}" fill="#CFC5F1"/>`, cam);
  const ela = new Pessoa('ela', cam).em(W / 2 - 32, 930, .5), ele = new Pessoa('ele', cam).em(W / 2 + 32, 930, .5); gsap.set(ela.cab, { rotation: -6 });
  const R = Math.min(W * .4, pe ? 300 : 262) / 16, cy = pe ? 455 : 425, N = 14, pts = Array.from({ length: N }, (_, i) => { const a = i / N * Math.PI * 2; return [W / 2 + R * 16 * Math.sin(a) ** 3, cy - R * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))]; });
  const ench = G(`<path d="M${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}Z" fill="#FF6F59" stroke="#FF6F59" stroke-width="14" stroke-linejoin="round" opacity="0"/>`, cam), linhas = G('', cam), solta = G('<path fill="none" stroke="#FFE3A0" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 13"/>', cam).firstChild;
  const est = pts.map(([x, y]) => { const g = G(`<circle class="halo" r="34" fill="#FFD27A" opacity="0"/><g class="e" opacity=".6">${A.estrela(11, '#FFF3E0', '#fff')}</g>`, cam); por(g, x, y); return g; });
  await P.convite('Ligue as estrelas', `${P.toque ? 'Passe o dedo' : 'Clique ou arraste'} pela estrela que está brilhando. Depois vá para a próxima.`);
  const pl = P.placar('Estrelas', N); let i = 0, ativo = false, tw; const chama = () => { tw?.kill(); if (i < N) { const h = est[i].querySelector('.halo'); tw = gsap.fromTo(h, { opacity: .12, scale: .7, svgOrigin: '0 0' }, { opacity: .55, scale: 1.25, duration: .6, yoyo: true, repeat: -1 }); gsap.to(est[i].querySelector('.e'), { opacity: 1, duration: .2 }); } };
  const liga = () => {
    const h = est[i].querySelector('.halo'); tw.kill(); gsap.to(h, { opacity: .25, duration: .2 }); est[i].querySelector('.e').innerHTML = A.estrela(16); if (i) traco(i - 1, i); som('luz', .4); proximaNota(); estouro(...pts[i], 20, .6); pl(++i); solta.setAttribute('d', ''); chama(); if (i === N) acaba();
  };
  const traco = (a, b) => { const l = G(`<path d="M${pts[a]}L${pts[b]}" stroke="#FFD27A" stroke-width="7" stroke-linecap="round"/>`, linhas).firstChild; gsap.from(l, { opacity: 0, duration: .3 }); };
  const testa = e => { if (i >= N || !ativo) return; const p = P.ponto(e); if (Math.hypot(p.x - pts[i][0], p.y - pts[i][1]) < 46) liga(); if (i && i < N) solta.setAttribute('d', `M${pts[i - 1]}L${p.x} ${p.y}`); };
  P.ouvir(P.mundo, 'pointerdown', e => { ativo = true; testa(e); }); P.ouvir(P.mundo, 'pointermove', testa); P.ouvir(window, 'pointerup', () => { ativo = false; solta.setAttribute('d', ''); }); P.ouvir(window, 'pointercancel', () => { ativo = false; });
  P.ouvir(window, 'keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && i < N && !e.repeat) liga(); }); chama();
  const acaba = async () => {
    traco(N - 1, 0); gsap.to(ench.firstChild, { opacity: 1, duration: .8 }); gsap.fromTo([ench, linhas], { scale: 1, svgOrigin: `${W / 2} ${cy}` }, { scale: 1.07, duration: .32, yoyo: true, repeat: 5, ease: 'sine.inOut' }); ela.pular(2); ele.pular(2);
    await P.venceu('Olha só o que estava escondido no céu.', W / 2, cy); const todos = [ench, linhas, ...est];
    est.forEach((g, k) => gsap.to(g, { x: W / 2, y: cy, scale: .1, duration: .7, ease: 'power2.in' })); await anima([ench, linhas], { scale: 0, duration: .7, ease: 'back.in(1.5)' }); todos.forEach(g => g.remove());
    estouro(W / 2, cy, 120, 1.8); som('sino1', .35); som('uau'); const g = G(`<g>${A.estrela(46)}</g>`, cam); gsap.set(g, { x: W / 2, y: cy }); await anima(g.firstChild, { startAt: { scale: 0, rotation: -180, svgOrigin: '0 0' }, scale: 1, rotation: 0, duration: .7, ease: 'back.out(2)' });
    ela.bracos(14, -160); await anima(g, { y: 735, scale: .55, duration: 1.3, ease: 'power2.inOut' }); segue('final');
  };
}

// ---------- 5, 6 e 7. A caixa, o nome no céu e a carta ----------
async function final(cam) {
  musica('historia', .22); fundoCampo(cam, .7); G(Array.from({ length: Math.round(V.W / 9) }, () => `<circle class="pisca" cx="${rnd(0, V.W) | 0}" cy="${rnd(-640, -5) | 0}" r="${rnd(.8, 2.6).toFixed(1)}" fill="#FFF3E0" opacity="${rnd(.3, .9).toFixed(2)}"/>`).join(''), cam);
  const { W, pe } = V, cx = W / 2, y = CH(), arv = montaArvore(cam, cx, pe ? 790 : 800, pe ? .84 : .98, true); ligaLuzes(arv); const topo = arv.querySelector('.topo'); gsap.from(topo.children, { scale: 0, rotation: 200, svgOrigin: '0 0', duration: .8, delay: .8, ease: 'back.out(2)' }); gsap.delayedCall(1, () => { som('sino1', .3); estouro(cx, (pe ? 790 : 800) - 522 * (pe ? .84 : .98), 60); });
  const feixe = G(`<path d="M-90-150L-300-900H300L90-150Z" fill="url(#feixe)" opacity="0"/>`, cam), cs = pe ? .92 : 1.15; por(feixe, cx, y, cs);
  const ela = new Pessoa('ela', cam).em(cx - (pe ? 165 : 270), y, S()), ele = new Pessoa('ele', cam).em(cx + (pe ? 165 : 270), y, S()); ele.lado(-1);
  await espera(1.4); await diz('E a árvore ganhou a estrela.', { dur: 2.8 });
  const cxa = G('', cam), dentro = G('', cxa); por(cxa, cx, y + 22, cs);
  dentro.innerHTML = `<ellipse cy="4" rx="135" ry="15" fill="#4a3890" opacity=".3"/><g class="corpo"><rect x="-108" y="-150" width="216" height="152" rx="8" fill="#D8433C"/><rect x="52" y="-150" width="56" height="152" rx="8" fill="#3a1b5a" opacity=".16"/><rect x="-20" y="-150" width="40" height="152" fill="#FFC15A"/></g><g class="tampa"><rect x="-122" y="-184" width="244" height="44" rx="10" fill="#EE5A4C"/><rect x="-20" y="-184" width="40" height="44" fill="#FFC15A"/><path d="M0-184C-34-264-108-246-84-202C-70-180-24-180 0-184C24-180 70-180 84-202C108-246 34-264 0-184Z" fill="#FFC15A"/><path d="M-18-194C-40-226-70-224-64-206C-58-196-36-192-18-194ZM18-194C40-226 70-224 64-206C58-196 36-192 18-194Z" fill="#E39A2E"/><circle cy="-188" r="17" fill="#FFD98C"/></g><path class="foco" opacity="0" d="M-130-260H130V12H-130Z" fill="none" stroke="#fff" stroke-width="6"/>`;
  ele.humor('ooh'); ela.humor('ooh'); som('apito', .5); await anima(dentro, { startAt: { y: -1100 }, y: 0, duration: .75, ease: 'power2.in' }); som('splash', .8); estouro(cx, y, 70, 1.3); ela.pular(1, 80); ele.pular(1, 80); gsap.fromTo(cam, { x: -9 }, { x: 0, duration: .5, ease: 'elastic.out(2,.2)' });
  gsap.fromTo(dentro, { scaleY: .8, svgOrigin: '0 0' }, { scaleY: 1, duration: .6, ease: 'elastic.out(1.2,.4)' }); await espera(.8);
  ele.humor('feliz').bracos(150, -150).pular(2); await diz('É ele! O maior presente do mundo!', { quem: 'ele' }); ele.bracos(14, -14); ela.humor('feliz');
  diz(`É para você, Biribinha. ${P.toque ? 'Toque' : 'Clique'} na caixa para abrir.`, { quem: 'ele', fica: true, dur: 1 });
  const tampa = dentro.querySelector('.tampa'), dica = gsap.fromTo(tampa, { y: 0 }, { y: -9, duration: .4, yoyo: true, repeat: -1, ease: 'sine.inOut' }); cxa.setAttribute('tabindex', '0'); cxa.setAttribute('role', 'button'); cxa.setAttribute('aria-label', 'Abrir a caixa'); cxa.style.cursor = 'pointer';
  await new Promise(ok => { let n = 0; const t = () => { if (n > 2) return; n++; som('tampa'); proximaNota(); estouro(cx, y - 150 * cs, 14 + n * 14); gsap.fromTo(dentro, { rotation: -4 * n, svgOrigin: '0 0' }, { rotation: 0, duration: .5, ease: 'elastic.out(2,.2)' }); if (n === 3) { cxa.style.cursor = ''; ok(); } }; P.ouvir(cxa, 'pointerdown', t); P.ouvir(cxa, 'keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); t(); } }); });
  P.calar(); dica.kill(); musica(null); som('abrir'); som('sino1', .4); gsap.to(tampa, { y: -900, x: 260, rotation: 200, svgOrigin: '0 -160', duration: 1.1, ease: 'power2.out' }); estouro(cx, y - 160 * cs, 160, 2.2); gsap.to(feixe.firstChild, { opacity: .7, duration: .6 }); ela.humor('ooh'); ele.humor('doce'); await espera(1.6);
  await ela.ir(cx - (pe ? 118 : 165), .5); ela.lado(1); gsap.to([ela.cab, ela.cabT], { rotation: 10, duration: .4 });
  await diz('Está vazia?', { quem: 'ela', dur: 2.8 }); gsap.to([ela.cab, ela.cabT], { rotation: 0, duration: .4 }); gsap.to(feixe.firstChild, { opacity: .3, duration: 1 });
  await espera(.5); await diz('Eu procurei o maior presente do mundo a noite inteira.', { quem: 'ele' });
  await diz('Ele não cabe em caixa nenhuma.', { quem: 'ele', dur: 3.4 });
  anima(dentro, { y: 260, opacity: 0, duration: .8, ease: 'power2.in' }); gsap.to(feixe.firstChild, { opacity: 0, duration: .8 }); await espera(.5); ele.ir(cx + (pe ? 42 : 48), 1.1); await ela.ir(cx - (pe ? 42 : 48), .8); ela.lado(1); await espera(.4); ele.humor('doce'); ela.humor('doce'); ela.bracos(14, -34); ele.bracos(14, -34);
  await diz(P.toque ? 'Porque ele está segurando este celular agora.' : 'Porque ele está olhando para esta tela agora.', { quem: 'ele', dur: 4.2 });
  // o nome
  gsap.to(cam, { y: 720, duration: 4.5, ease: 'power2.inOut' }); await espera(1.6); forca.neve = .5;
  const b = innerHeight + 20, or = Array.from({ length: 14 }, (_, i) => [innerWidth * (i + .5) / 14, b]); escreverNome('Itauana', innerWidth / 2, innerHeight * .4, Math.min(innerWidth * .96, innerHeight * 1.5), or);
  let t = .8; NOITE.forEach(([m, d]) => { gsap.delayedCall(t, () => { nota(m, 0, .24); if (d >= 2) nota(m - 12, 0, .1); }); t += d * NOTA_S; });
  await espera(9.5); const leg = document.getElementById('legenda'); leg.style.top = '58%';
  await diz('O maior presente da minha vida é ter você nela.', { dur: 6.5 }); leg.style.opacity = 1;
  const rod = document.createElement('div'); rod.className = 'rodape'; let abriu = false; rod.append(P.botao('Abrir a carta', () => { if (abriu) return; abriu = true; rod.remove(); leg.style.top = ''; estado.viu = true; P.salvar(); carta(() => ir('hm')); })); P.painel.append(rod); gsap.from(rod, { y: 80, opacity: 0, duration: .6, ease: 'back.out(1.6)' });
}
function carta(aoFechar, C = CARTA) {
  gsap.delayedCall(.2, () => musica('ninar', .3)); som('neve-toque');
  const c = document.createElement('article'); c.className = 'carta'; c.tabIndex = -1; c.innerHTML = `<p class="ab">${C.abertura}</p>${C.paragrafos.map(p => `<p>${p}</p>`).join('')}<p class="fim">${C.fecho}<br>${C.assinatura}</p>`;
  c.append(P.botao('Guardar a carta', () => gsap.to(c, { y: -60, opacity: 0, duration: .3, onComplete: () => { c.remove(); aoFechar(); } }))); P.painel.append(c); c.focus({ preventScroll: true });
  gsap.from(c, { y: 120, rotation: -4, opacity: 0, duration: .8, ease: 'back.out(1.3)' }); gsap.fromTo(c.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .9, stagger: 1.5, delay: .7 });
  c.addEventListener('pointerdown', () => gsap.to(c.children, { opacity: 1, y: 0, duration: .4, overwrite: true }), { once: true });
}

// ---------- 8. A festa ----------
function festa(cam) {
  estado.avulso = true; musica('baile'); cidade(cam, { acesa: true, claro: .9, aoFundo: true }); const { W, pe } = V, cx = W / 2, y = pe ? 838 : 836;
  const arv = montaArvore(cam, cx, y - 45, pe ? .8 : .98, true); ligaLuzes(arv);
  const conv = pe ? [['snow-monster', -170, -28, 120], ['mrs-claus', 172, -30, 118], ['penguin-presents', -196, 40, 70], ['gingerbread-man', 198, 42, 76]] : [['snow-monster', -560, -20, 230], ['brown-bear', -400, 6, 185], ['mrs-claus', 420, 0, 180], ['santa-dance', 580, -6, 200], ['penguin-presents', -285, 24, 96], ['gingerbread-man', 290, 24, 112], ['elf-jam-guitar', -690, 22, 160], ['elf-jam-sing', 720, 22, 160], ['reindeer-dancing2', 850, 0, 240]];
  conv.filter(q => Math.abs(q[1]) < W / 2 + 10).forEach(([n, x, dy, h], i) => { const g = G(`<ellipse rx="${h * .3}" ry="${h * .045}" cy="1" fill="#4a3890" opacity=".25"/><g>${img('personagens/' + n, h * 1.2, h)}</g>`, cam); por(g, cx + x, y + dy); const m = g.lastChild; gsap.to(m, { y: -h * .09, duration: .3 + i % 3 * .05, yoyo: true, repeat: -1, ease: 'power1.out', delay: i * .08 }); gsap.fromTo(m, { rotation: -4, svgOrigin: '0 0' }, { rotation: 4, duration: .6 + i % 3 * .1, yoyo: true, repeat: -1, ease: 'sine.inOut' }); });
  const s = pe ? .8 : .9, d = 57 * s, ele = new Pessoa('ele', cam).em(cx + d, y + 30, s), ela = new Pessoa('ela', cam).em(cx - d, y + 32, s); ele.humor('doce').bracos(48, -14); ela.humor('feliz').bracos(14, -40); gsap.set([ela.cab, ela.cabT], { rotation: 7 }); gsap.set(ele.cab, { rotation: -7 });
  gsap.delayedCall(1, function cor() { const g = G(`<path d="${A.CORACAO}" fill="#FF6F59"/>`, cam); gsap.set(g, { x: cx + rnd(-20, 20), y: y - 260 * s, scale: .1 }); gsap.to(g, { scale: rnd(.7, 1.2), duration: .4 }); gsap.to(g, { y: `-=${rnd(130, 220)}`, x: `+=${rnd(-60, 60)}`, opacity: 0, duration: 2.6, ease: 'power1.in', onComplete: () => g.remove() }); gsap.delayedCall(1.3, cor); });
  som('festa', .35); P.ouvir(P.mundo, 'pointerdown', e => { const p = P.ponto(e); estouro(p.x, p.y, 46, 1.1); som('luz', .4); proximaNota(); });
  diz('Feliz Natal, Biribinha.', { dur: 5 });
  const r = document.createElement('div'); r.className = 'rodape'; const some = v => { r.style.display = v ? 'none' : ''; };
  r.append(P.botao('Joguinhos', () => { some(1); menu(() => some(0)); }), P.botao('Ler a carta', () => { some(1); P.calar(); carta(() => { some(0); musica('baile'); }); }, 'sec'), P.botao('Capítulos', () => { some(1); capitulos(() => some(0)); }, 'sec')); P.painel.append(r);
}
function capitulos(volta) {
  P.calar(); const m = document.createElement('section'), n = estado.segredos.length; m.className = 'cartao largo'; m.innerHTML = `<h2>Capítulos</h2><p class="conta">Biribinhas douradas: ${n} de ${P.TOTAL}</p><div class="menu caps"></div>`; const l = m.querySelector('.menu');
  if (n >= P.TOTAL) l.append(P.botao('Abrir a carta secreta', () => { m.remove(); carta(() => { volta(); musica('baile'); }, SECRETA); }));
  Object.entries(P.CAPS).forEach(([k, t], i) => { const b = P.botao(`${i + 1}. ${t}`, () => { estado.avulso = false; ir(k); }, 'cap'); if (estado.segredos.includes(k)) b.classList.add('achou'); l.append(b); });
  l.append(P.botao('Voltar', () => { m.remove(); volta(); }, 'sec')); P.painel.append(m); gsap.from(m, { y: 50, opacity: 0, duration: .4, ease: 'back.out(1.5)' });
}
function menu(volta) {
  const m = document.createElement('section'); m.className = 'cartao largo'; m.innerHTML = '<h2>Joguinhos</h2><div class="menu"></div><p class="creditos">Personagens de apoio, objetos e sons: <a href="https://github.com/google/santa-tracker-web" target="_blank" rel="noopener">Google Santa Tracker</a>, licença <a href="https://creativecommons.org/licenses/by/4.0/deed.pt-br" target="_blank" rel="noopener">CC BY</a>, alguns adaptados. História, cenários e casal feitos só para você.</p>'; P.calar();
  const l = m.querySelector('.menu'); [['Acenda a cidade', 'j1'], ['Chuva de presentes', 'j2'], ['A cozinha', 'jm'], ['Boneco gigante', 'jb'], ['Ladeira abaixo', 'jt'], ['Os sinos', 'js'], ['Os bilhetes', 'jl'], ['Guerra de neve', 'jg'], ['Chocolate', 'jq'], ['O correio', 'jo'], ['O lago', 'ji'], ['O trem', 'jr'], ['Entregas', 'jw'], ['O relógio', 'jc'], ['Roupas', 'jv'], ['O pisca-pisca', 'jp'], ['A nossa árvore', 'j3'], ['Ligue as estrelas', 'j4'], ['Fogos', 'jf']].forEach(([t, n]) => l.append(P.botao(t, () => ir(n)))); l.append(P.botao('Voltar', () => { m.remove(); volta(); }, 'sec'));
  P.painel.append(m); gsap.from(m, { y: 50, opacity: 0, duration: .4, ease: 'back.out(1.5)' });
}
export const CENAS = { capa, h1, j1, h2, j2, h3, j3, h4, j4, final, festa };
