import { Howl, Howler } from 'howler';
const url = n => `./sons/${n}.mp3`;
const cache = {};
const pega = (n, o = {}) => (cache[n] ??= new Howl({ src: [url(n)], ...o }));
let atual, nomeAtual;
// Volume de cada música, medido no arquivo, para nenhuma ficar mais alta que a outra
const VOL = { aconchego: 1, chuva: .75, jogo: .295, historia: .3, neve: .37, ninar: .42, correria: .4, vila: .55, relogio: 1, correio: .56, trem: .25, baile: .235, roupa: .45, fogos: .245, patins: .89 };
export function carregar() {
  ['jogar', 'splash', 'ponto', 'vitoria', 'pendurar', 'uau', 'ops', 'boing', 'apito', 'clique', 'festa', 'ronco', 'abrir', 'vento', 'luz', 'presente', 'porta', 'tampa', 'sino1', 'neve-toque', 'capitulo', 'pulo1', 'pulo2', 'susto1', 'susto2', 'susto3', 'metade', 'viva1', 'viva2', 'viva3', 'bolha', 'aff', 'oba1', 'oba2', 'oba3'].forEach(n => pega('efeitos/' + n));
  ['aconchego', 'historia'].forEach(n => pega('musica/' + n, { loop: true, volume: 0 }));
}
export function musica(n, vol = 0.32) {
  if (n === nomeAtual) return;
  if (atual) { const a = atual; a.off('fade'); a.fade(a.volume(), 0, 900); a.once('fade', () => a.stop()); }
  nomeAtual = n; atual = null;
  if (!n) return;
  const h = pega('musica/' + n, { loop: true, volume: 0 });
  h.off('fade'); h.stop(); h.play(); h.fade(0, Math.min(1, VOL[n] * vol / .32), 1200); atual = h;
}
export const som = (n, vol = 0.55) => { const h = pega('efeitos/' + n); h.volume(vol); return h.play(); };
// Som de fundo do lugar: fogo na cozinha, vento na montanha
let fundo, nomeFundo;
export function ambiente(n, vol = .2) {
  if (n === nomeFundo) return; if (fundo) { const a = fundo; a.off('fade'); a.fade(a.volume(), 0, 700); a.once('fade', () => a.stop()); }
  nomeFundo = n; fundo = null; if (!n) return; const h = pega('efeitos/' + n, { loop: true, volume: 0 }); h.off('fade'); h.stop(); h.play(); h.fade(0, vol, 1500); fundo = h;
}
// Toca no máximo um a cada "pausa" ms, para vários personagens não virarem barulho
const ult = {};
export const leve = (l, vol, pausa = 350) => { const t = performance.now(), k = l[0]; if (t - (ult[k] || -1e4) < pausa) return; ult[k] = t; som(l[Math.floor(Math.random() * l.length)], vol); };
// Vozinha de cada personagem quando a fala aparece
const VOZ = { ela: [560, 'triangle'], ele: [265, 'triangle'], noel: [430, 'sine'], yeti: [92, 'sawtooth'], urso: [138, 'triangle'], correio: [760, 'triangle'], noelzao: [150, 'triangle'], banda: [640, 'sine'] };
export function fala(quem, txt) {
  const c = Howler.ctx, v = VOZ[quem]; if (!c || c.state !== 'running') return; if (!v) return;
  const n = Math.min(9, Math.max(2, Math.round(txt.length / 5))), sobe = txt.trim().endsWith('?');
  for (let i = 0; i < n; i++) { const t = c.currentTime + .05 + i * .085 + Math.random() * .015, f = v[0] * (.9 + Math.random() * .26) * (sobe && i === n - 1 ? 1.35 : 1), o = c.createOscillator(), g = c.createGain(); o.type = v[1]; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * (sobe && i === n - 1 ? 1.2 : .9), t + .07); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v[1] === 'sawtooth' ? .035 : .06, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + .075); o.connect(g); g.connect(Howler.masterGain); o.start(t); o.stop(t + .09); }
}
// Sopro da troca de cena
export function sopro(abre) {
  const c = Howler.ctx; if (!c || c.state !== 'running') return; const d = .55, t = c.currentTime, b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), x = b.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(abre ? 400 : 1800, t); f.frequency.exponentialRampToValueAtTime(abre ? 2000 : 300, t + d); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.13, t + d * .4); g.gain.exponentialRampToValueAtTime(.0001, t + d); s.connect(f); f.connect(g); g.connect(Howler.masterGain); s.start(t);
}
export const mudo = m => Howler.mute(m);
export const destravar = () => { if (Howler.ctx?.state === 'suspended') Howler.ctx.resume(); };

// Caixinha de música, sintetizada aqui mesmo
export function nota(midi, quando = 0, vol = 0.2) {
  const c = Howler.ctx; if (!c) return;
  const t = c.currentTime + quando, f = 440 * 2 ** ((midi - 69) / 12);
  [[1, 1, 1.9], [2, .28, 1.1], [4.02, .16, .45]].forEach(([m, v, d]) => {
    const o = c.createOscillator(), g = c.createGain();
    o.frequency.value = f * m;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol * v, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(Howler.masterGain); o.start(t); o.stop(t + d + .05);
  });
}
// Noite Feliz: [nota, duração]
const G = 79, A = 81, E = 76, D = 86, B = 83, C = 84, F = 77, D5 = 74, C5 = 72, E6 = 88, F6 = 89;
export const NOITE = [[G,1.5],[A,.5],[G,1],[E,3],[G,1.5],[A,.5],[G,1],[E,3],[D,2],[D,1],[B,3],[C,2],[C,1],[G,3],
  [A,2],[A,1],[C,1.5],[B,.5],[A,1],[G,1.5],[A,.5],[G,1],[E,3],[A,2],[A,1],[C,1.5],[B,.5],[A,1],[G,1.5],[A,.5],[G,1],[E,3],
  [D,2],[D,1],[F6,1.5],[D,.5],[B,1],[C,3],[E6,3],[C,1.5],[G,.5],[E,1],[G,1.5],[F,.5],[D5,1],[C5,5]];
let passo = 0;
export const zeraNotas = (n = 0) => { passo = n; };
export const proximaNota = () => nota(NOITE[passo++ % NOITE.length][0], 0, .26);
export const NOTA_S = 0.37;
