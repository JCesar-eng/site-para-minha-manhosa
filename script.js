/* ============================================================
   ✏️  CONFIGURAÇÃO — EDITE APENAS ESTA PARTE
   Fotos: coloque em assets/fotos/ e informe o caminho (ex: "assets/fotos/foto1.jpg").
   Sem foto? Deixe foto:"" que ela simplesmente não aparece.
   Música: coloque assets/musicas/musica.mp3 (ou use o botão MP3 no site).
   ============================================================ */
const CONFIG = {
  nomes: ["Júlio", "Fernandinha"],
  titulo: "O Nosso Universo",
  frase: "Entre bilhões de pessoas, a minha sempre irá escolher a sua.",
  fraseCeu: "Algumas estrelas iluminam o céu. Você ilumina minha vida.",
  musica: "assets/musicas/musica.mp3",

  // Objetos do quarto (as chaves são fixas; mude só o conteúdo)
  quarto: {
    foto1:     { titulo: "Nosso primeiro encontro", texto: "O que falar desse dia incrível? O dia que meus olhos encontraram o verde do seus e meu corpo sentiu seu abraço. Mal sabia eu que estaria prestes a conhecer a melhor pessoa da minha vida.", data: "06/06/2026" },
    foto2:     { titulo: "Um dia qualquer que virou especial", texto: "almoço na casa da minha amada sogrinha, como eu amei esse dia, como eu amo sua presença...", foto: "assets/fotos/foto2.jpeg"},
    foto3:     { titulo: "Nossa foto favorita", texto: "Eu sei que falo isso sempre, mas minha nossa, que olhos são esses?? Tão cheio de brilhos e de amor. Difícil acreditar que eles são todos meus", foto: "assets/fotos/foto3.jpeg"},
    mesa:      { titulo: "Uma carta para você", texto: "Cada palavra aqui foi escrita pensando em você.\n\nMeu amor por você é infinito e jamais poderá ser explicado por algo ou alguém, você foi minha maior certeza desde que apareceu repentinamente na minha vida. Obrigado pela amizade e pelo companheirismo sempre, me sinto o homem mais sortudo do mundo por ter uma mulher como você ao meu lado. Amo amor você, pitica!"},
    radio:     { titulo: "Nossa música", texto: "Aumente o volume: Essa música me faz lembrar você!"},
    janela:    { titulo: "Pela janela", texto: "Todas as noites, olho para a lua e dou um sorriso sincero, sei que você está olhando para a mesma coisa que eu.", foto: "assets/fotos/janela.jpeg"},
    cama:      { titulo: "Boa noite, meu anjo", texto: "Espero que tenha uma ótimo noite de sono, amanhã irei escolher você como minha pitica de novo e de novo.", foto: "assets/fotos/cama.jpeg"},
    luminaria: { titulo: "Uma luz sempre acesa", texto: "Você é a luz que clareia minha vida.", foto: "assets/fotos/luminaria.jpeg"}
  },

  // Flores do jardim: x (10–150) e y (56–82) posicionam no cenário; cor = cor da flor
  flores: [
    { x: 22,  y: 70, cor: "#ff7eb6", titulo: "Seu sorriso",       texto: "A janela da sua alma, o que me deixa perdidamente apaixonado", foto: "assets/fotos/flores1.jpeg", data: "" },
    { x: 48,  y: 62, cor: "#9ad0ff", titulo: "Nossa primeira conversa", texto: "Moça, com licença, você recebeu duas multas. Quem diria onde ia terminar isso, né? Até que aquele doente é engraçadinho e tira umas boas risadas suas", foto: "assets/fotos/flores2.jpeg", data: "30/05/2026" },
    { x: 74,  y: 76, cor: "#ffd166", titulo: "Nosso primeiro beijo",    texto: "E foi naquele mesmo dia no cinema que nossos lábios se tocaram, meu corpo explodiu de felicidade por dentro. Aliás, a princesa dos meus sonhos estava me beijando!", foto: "assets/fotos/flores3.jpeg", data: "06/06/2026" },
    { x: 100, y: 64, cor: "#c9a0ff", titulo: "Minha Guitarrista Favorita",      texto: "Doutrinada ao Rock com sucesso! Minha princesa guitarrista!", foto: "assets/fotos/flores4.jpeg", data: "" },
    { x: 124, y: 74, cor: "#ff9b85", titulo: "O dia em que eu tive certeza", texto: "Emocionado por você, sim, a conversa até 2 da manhã no nosso primeiro dia de conversa já me fez sentir que era você com que iria casar e ser mãe dos meus filhos", foto: "assets/fotos/flores5.jpeg", data: "" },
    { x: 143, y: 62, cor: "#8affc1", titulo: "O nosso futuro",    texto: "Para nosso futuro, desejo toda a paz e que tudo prospere para nós dois! Se lembre que você me deve uma menininha manhosa com seu jeitinho e seus olhinhos", foto: "assets/fotos/flores6.jpeg", data: "" }
  ],

  // Estrelas-lembrança do céu: x (0–160) e y (0–90). Evite o centro (onde fica a constelação)
  estrelas: [
    { x: 16,  y: 14, titulo: "Quando nos conhecemos", texto: "Me pergunto se quando nos conhecemos, Deus olhou para nós e falou Finalmente eles se encontraram!", foto: "assets/fotos/estrelas1.jpeg", data: "" },
    { x: 44,  y: 38, titulo: "O primeiro \"eu te amo\"", texto: "Lembra de quando falávamos apenas que nos adoravamos? Até que olhando no fundo dos seus olhos, com a cesta de presentes que você recebeu, eu disse o primeiro Eu te amo De muitos!", foto: "assets/fotos/estrelas2.jpeg", data: "" },
    { x: 30,  y: 66, titulo: "Nosso primeiro abraço", texto: "Também no nosso primeiro encontro, parece que meu corpo se encaixava com o seu... Jamais irei esquecer dessa sensação, uma mulher me abraçando com tanto carinho", foto: "assets/fotos/estrelas3.jpeg", data: "" },
    { x: 128, y: 16, titulo: "A noite estrelada",  texto: "Olhar para as estrelas e para o universo me faz lembrar do brilho dos seus olhos e do seu sorriso", foto: "assets/fotos/estrelas4.jpeg", data: "" },
    { x: 118, y: 46, titulo: "Quando você me surpreendeu", texto: "No segundo dia de conversa, quando eu mandei mensagem e você conversou comigo e não sumiu do nada!", foto: "assets/fotos/estrelas5.jpeg", data: "" },
    { x: 140, y: 70, titulo: "O dia mais feliz",      texto: "Todos os dias com você são os mais felizes da minha vida!", foto: "assets/fotos/estrelas6.jpeg", data: "" },
    { x: 64,  y: 10, titulo: "Uma promessa",          texto: "Prometo sempre maturidade, respeito e admiração por ti, meu amor! Prometo deixar sempre o ego de lado, pedir desculpas e abraçar todas as suas dores", foto: "assets/fotos/estrelas7.jpeg", data: "" }
  ],

  // Constelação com os nomes (o coração central)
  constelacao: { titulo: "Nossa constelação", texto: "Duas estrelas, duas almas, dois brilhos que se encontram e fazem o céu iluminar-se mais claro para nós!", foto: "assets/fotos/constelacao.jpeg", data: "2026 - Infito!" },

  // Carta secreta: liberada depois de visitar os 3 ambientes
  carta: {
    texto: "Minha pitica,\n\nEu prometo sempre ser seu amor e cuidar de você como uma rainha merece!\nAfinal, olha seu tamanhozinho!!! Impossível olhar pra você e não querer te fazer de pitica manhosa!\n\nPara sempre seu pitico ciumento e dramático,\nJulinho ♥"
  }
};
/* ======================= FIM DA CONFIGURAÇÃO ======================= */

const $ = s => document.querySelector(s);
const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x | 0, y | 0, w | 0, h | 0); };
const disc = (c, x, y, r, col, a = 1) => { c.globalAlpha = a; c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 1; };

/* ---------- Áudio ---------- */
const aud = $('#aud'); aud.src = CONFIG.musica; aud.volume = .5;
let ac, somOn = true;
function blip(f = 660) {
  if (!somOn) return;
  try {
    ac = ac || new AudioContext();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.03, t); g.gain.exponentialRampToValueAtTime(.001, t + .12);
    o.connect(g); g.connect(ac.destination); o.start(); o.stop(t + .12);
  } catch (e) {}
}
const tocar = () => aud.play().catch(() => {});
$('#mus').onclick = () => aud.paused ? tocar() : aud.pause();
aud.onplay = aud.onpause = () => $('#mus').classList.toggle('on', !aud.paused);
$('#vol').oninput = e => aud.volume = e.target.value;
$('#file').onchange = e => { const f = e.target.files[0]; if (f) { aud.src = URL.createObjectURL(f); tocar(); } };
$('#som').onclick = e => { somOn = !somOn; e.target.classList.toggle('on', somOn); e.target.style.opacity = somOn ? 1 : .5; blip(880); };
$('#som').classList.add('on');

/* ---------- Cenários (pixel art 160x90 desenhada em canvas) ---------- */
function sky(c, h) { for (let y = 0; y < h; y += 3) R(c, 0, y, 160, 3, `hsl(${240 + y / 4},45%,${9 + y / 5}%)`); }
function estrelasFundo(c, t, n, ymax) {
  for (let i = 0; i < n; i++) R(c, (i * 47 + 13) % 160, (i * 31 + 7) % ymax, 1, 1, Math.sin(t / 450 + i * 1.3) > .1 ? '#fff' : '#7d82c4');
}
function lua(c, x, y, r) { disc(c, x, y, r + 4, '#f5e6a8', .12); disc(c, x, y, r, '#fff3c4'); disc(c, x + r * .45, y - r * .25, r * .8, '#0e1038', 0); }

function dQuarto(c, t) {
  R(c, 0, 0, 160, 90, '#2b2352');
  for (let x = 0; x < 160; x += 8) R(c, x, 0, 1, 58, '#31295e');
  R(c, 0, 58, 160, 32, '#4a3458'); for (let y = 62; y < 90; y += 6) R(c, 0, y, 160, 1, '#3b2a48');
  R(c, 0, 56, 160, 3, '#5d4370');
  // janela
  R(c, 60, 8, 40, 34, '#7a5a8c'); R(c, 63, 11, 34, 28, '#0c0f33');
  for (let i = 0; i < 14; i++) R(c, 64 + (i * 7) % 32, 12 + (i * 5) % 24, 1, 1, Math.sin(t / 400 + i) > 0 ? '#fff' : '#6a70b8');
  disc(c, 88, 19, 5, '#fff3c4'); disc(c, 90, 18, 4, '#0c0f33');
  R(c, 79, 11, 2, 28, '#7a5a8c'); R(c, 63, 24, 34, 2, '#7a5a8c'); R(c, 58, 40, 44, 3, '#8d6aa0');
  const sw = Math.sin(t / 1500) * 1; R(c, 53, 6, 8 + sw, 38, '#b0698a'); R(c, 99 - sw, 6, 8 + sw, 38, '#b0698a'); R(c, 50, 5, 60, 2, '#6b4a3a');
  // fotos
  [[12, 12, 12, 15], [28, 22, 10, 12], [118, 12, 14, 16]].forEach(([x, y, w, h], i) => {
    R(c, x, y, w, h, '#efe3c6'); R(c, x + 1, y + 1, w - 2, h - 2, ['#6f8fc9', '#c98fa8', '#8fc9a8'][i]); R(c, x + 3, y + h - 6, w - 6, 4, '#3c3566'); R(c, x + 4, y + 3, 3, 3, '#ffe9a8');
  });
  // tapete
  R(c, 54, 72, 56, 13, '#6b3f7d'); R(c, 56, 74, 52, 9, '#8a5fb0'); R(c, 60, 77, 44, 3, '#c9b6e8');
  // cama
  R(c, 4, 48, 52, 32, '#5a3b2a'); R(c, 6, 52, 48, 26, '#cdb9ea'); R(c, 6, 62, 48, 16, '#8a5fb0'); R(c, 8, 54, 17, 9, '#fff4e6'); R(c, 6, 70, 48, 2, '#a98ad8');
  for (let i = 0; i < 6; i++) R(c, 12 + i * 7, 65 + (i % 2) * 5, 2, 2, '#d9c1ff');
  // escrivaninha
  R(c, 100, 52, 54, 5, '#9b6b43'); R(c, 102, 57, 4, 24, '#7b5232'); R(c, 148, 57, 4, 24, '#7b5232'); R(c, 106, 60, 40, 6, '#7b5232');
  R(c, 114, 45, 10, 7, '#c96f6f'); R(c, 114, 47, 10, 1, '#f1d6d6'); R(c, 146, 46, 6, 6, '#b5651d'); R(c, 147, 41, 4, 5, '#4fa56a');
  // luminária
  const g = 22 + Math.sin(t / 700) * 2; disc(c, 109, 40, g, '#ffc66e', .13); disc(c, 109, 42, g * .55, '#ffc66e', .15);
  R(c, 108, 41, 2, 11, '#d9c7a0'); R(c, 103, 33, 12, 8, '#f5c26b'); R(c, 104, 34, 10, 2, '#ffe6a8');
  // rádio
  R(c, 126, 41, 20, 11, '#4b6a8a'); R(c, 128, 43, 9, 7, '#1e2a3a'); R(c, 139, 44, 4, 4, '#e8d9b5'); R(c, 138, 33, 1, 9, '#aab');
  if (!aud.paused) {
    for (let i = 0; i < 4; i++) { const h = 1 + Math.abs(Math.sin(t / 140 + i * 1.4)) * 5; R(c, 129 + i * 2, 49 - h, 1, h, '#7df'); }
    for (let i = 0; i < 3; i++) { const p = ((t / 1200 + i / 3) % 1); R(c, 134 + Math.sin(p * 6 + i) * 4, 38 - p * 24, 2, 2, '#f5c26b'); }
  }
}
const QUARTO_SPOTS = [['foto1', 18, 20, 'Foto'], ['foto2', 33, 28, 'Foto'], ['foto3', 125, 21, 'Foto'], ['janela', 80, 25, 'Janela'], ['cama', 30, 62, 'Cama'], ['mesa', 128, 62, 'Escrivaninha'], ['luminaria', 109, 38, 'Luminária'], ['radio', 136, 47, 'Rádio']];

function dJardim(c, t) {
  sky(c, 62); estrelasFundo(c, t, 50, 40); lua(c, 128, 14, 7);
  R(c, 0, 46, 160, 44, '#14304a'); R(c, 0, 54, 160, 36, '#1b4a3a'); R(c, 0, 80, 160, 10, '#163d30');
  [[14, 28], [72, 34], [142, 26]].forEach(([x, y]) => {
    R(c, x - 2, y + 14, 5, 20, '#4a3226'); R(c, x - 11, y + 2, 22, 14, '#1f5a45'); R(c, x - 8, y - 4, 16, 8, '#287057'); R(c, x - 14, y + 8, 28, 6, '#1a4d3b');
    for (let i = 0; i < 4; i++) R(c, x - 8 + i * 5, y + 4 + (i % 2) * 5, 1, 1, Math.sin(t / 500 + i + x) > .3 ? '#ffe9a8' : '#1f5a45');
  });
  for (let i = 0; i < 40; i++) R(c, (i * 37) % 160, 58 + (i * 13) % 30, 1, 2 + Math.sin(t / 600 + i) , '#2f8a57');
  CONFIG.flores.forEach((f, i) => {
    const gl = .5 + .5 * Math.sin(t / 500 + i * 1.7);
    disc(c, f.x, f.y, 8 + gl * 2, f.cor, .12 + gl * .12);
    R(c, f.x, f.y, 1, 9, '#2f8a57'); R(c, f.x + 1, f.y + 5, 3, 1, '#2f8a57');
    R(c, f.x - 2, f.y - 1, 5, 3, f.cor); R(c, f.x - 1, f.y - 2, 3, 5, f.cor); R(c, f.x - 1, f.y - 1, 3, 3, '#fff3c4');
  });
  for (let i = 0; i < 14; i++) {
    const x = (80 + 75 * Math.sin(t / 3400 + i * 1.7) + 160) % 160, y = 38 + 32 * Math.sin(t / 2300 + i * 2.3);
    if (Math.sin(t / 380 + i * 3) > -.3) { disc(c, x, y, 3, '#fff59a', .18); R(c, x, y, 1, 1, '#fff59a'); }
  }
  for (let i = 0; i < 2; i++) {
    const x = (t / 70 + i * 80) % 180 - 10, y = 52 + 12 * Math.sin(t / 700 + i * 2), w = 1 + Math.abs(Math.sin(t / 110)) * 3;
    R(c, x - w, y - 1, w, 3, i ? '#9ad0ff' : '#f4a6d7'); R(c, x + 1, y - 1, w, 3, i ? '#9ad0ff' : '#f4a6d7'); R(c, x, y, 1, 3, '#fff');
  }
}

function coracao(k) { const a = k / 12 * Math.PI * 2, s = Math.sin(a); return [80 + 16 * s ** 3 * 1.1, 36 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * .95]; }
function dCeu(c, t) {
  sky(c, 90); estrelasFundo(c, t, 90, 88); lua(c, 142, 12, 6);
  c.strokeStyle = 'rgba(255,200,230,.5)'; c.lineWidth = 1; c.beginPath();
  for (let k = 0; k <= 12; k++) { const [x, y] = coracao(k % 12); k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  for (let k = 0; k < 12; k++) { const [x, y] = coracao(k), p = 1 + Math.sin(t / 500 + k) * .5; disc(c, x, y, 3, '#ffb3d9', .2 * p); R(c, x - 1, y - 1, 2, 2, '#fff'); }
  CONFIG.estrelas.forEach((s, i) => {
    const p = .6 + .4 * Math.sin(t / 420 + i * 2);
    disc(c, s.x, s.y, 6, '#f5d98a', .14 * p); R(c, s.x, s.y - 3, 1, 7, '#ffe9a8'); R(c, s.x - 3, s.y, 7, 1, '#ffe9a8'); R(c, s.x - 1, s.y - 1, 3, 3, '#fff');
  });
  const p = (t % 8000) / 8000; if (p < .1) { const q = p * 10, x = 20 + q * 90, y = 6 + q * 40; for (let i = 0; i < 12; i++) R(c, x - i * 2, y - i, 2, 1, `rgba(255,255,255,${1 - i / 12})`); }
}

const CENAS = {
  quarto: { titulo: 'Nosso Refúgio', dica: 'Toque nos objetos que brilham ✦', draw: dQuarto, spots: () => QUARTO_SPOTS.map(([k, x, y, l]) => ({ id: k, x, y, l, item: CONFIG.quarto[k] })) },
  jardim: { titulo: 'Nossas Lembranças', dica: 'Cada flor guarda um momento da nossa história ✦', draw: dJardim, spots: () => CONFIG.flores.map((f, i) => ({ id: 'f' + i, x: f.x, y: f.y, l: f.titulo, item: f })) },
  ceu: { titulo: 'Museu do Nosso Amor', dica: CONFIG.fraseCeu, draw: dCeu, spots: () => [...CONFIG.estrelas.map((s, i) => ({ id: 's' + i, x: s.x, y: s.y, l: s.titulo, item: s })), { id: 'const', x: 80, y: 36, l: 'Nossa constelação', item: CONFIG.constelacao }] }
};

/* ---------- Navegação ---------- */
let tela = 'intro', cena = null; const visitadas = new Set(), vistos = new Set();
const fade = $('#fade');
function ir(id, fn) {
  fade.classList.add('on');
  setTimeout(() => {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('on'));
    $('#' + id).classList.add('on'); tela = id; fn && fn();
    fade.classList.remove('on');
  }, 450);
}
function atualizaCarta() {
  const b = $('#btnCarta'), ok = visitadas.size >= 3;
  b.disabled = !ok;
  b.textContent = ok ? '💌 Abrir a carta especial' : `🔒 Uma carta está escondida… explore os 3 lugares (${visitadas.size}/3)`;
}
function abreCena(nome) {
  blip(520); cena = nome; visitadas.add(nome);
  ir('cena', () => {
    const d = CENAS[nome];
    $('#cenaTitulo').textContent = d.titulo; $('#legenda').textContent = d.dica;
    $('#nomesCeu').textContent = nome === 'ceu' ? CONFIG.nomes.join('  ♥  ') : '';
    const box = $('#spots'); box.innerHTML = '';
    d.spots().forEach(s => {
      const b = document.createElement('button');
      b.className = 'spot' + (vistos.has(nome + s.id) ? ' visto' : ''); b.title = s.l; b.setAttribute('aria-label', s.l);
      b.style.left = s.x / 160 * 100 + '%'; b.style.top = s.y / 90 * 100 + '%';
      b.onclick = () => { blip(780); vistos.add(nome + s.id); b.classList.add('visto'); abreItem(s); };
      box.appendChild(b);
    });
  });
}
$('#entrar').onclick = () => { blip(440); ir('hub', atualizaCarta); };
$('#inicio').onclick = () => ir('intro');
$('#voltar').onclick = () => { blip(400); cena = null; ir('hub', atualizaCarta); };
document.querySelectorAll('.portal').forEach(p => p.onclick = () => abreCena(p.dataset.cena));
$('#btnCarta').onclick = () => { blip(990); abreCarta(); };

/* ---------- Painéis ---------- */
function abreItem(s) {
  if (s.id === 'radio') { aud.paused && tocar(); }
  const it = s.item, img = $('#mImg');
  $('#mT').textContent = it.titulo; $('#mP').textContent = it.texto; $('#mD').textContent = it.data || '';
  img.style.display = 'none'; img.onload = () => img.style.display = 'inline-block'; img.onerror = () => img.style.display = 'none';
  img.src = it.foto || ''; if (!it.foto) img.removeAttribute('src');
  $('#modal').classList.add('on');
}
const fechaModal = () => $('#modal').classList.remove('on');
$('#fechar').onclick = fechaModal; $('#modal').onclick = e => e.target.id === 'modal' && fechaModal();

function abreCarta() {
  const e = $('#env'); e.className = ''; $('#cartaTxt').textContent = CONFIG.carta.texto;
  void e.offsetWidth; e.classList.add('on');
  setTimeout(() => e.classList.add('open'), 500);
  setTimeout(() => e.classList.add('read'), 1900);
}
$('#fechaCarta').onclick = () => $('#env').className = '';
document.addEventListener('keydown', e => { if (e.key === 'Escape') { fechaModal(); $('#env').className = ''; } });

/* ---------- Loop de animação ---------- */
const bg = $('#bg'), bx = bg.getContext('2d'), cv = $('#cv').getContext('2d');
const previews = [...document.querySelectorAll('.portal canvas')].map(c => [c.getContext('2d'), c.parentElement.dataset.cena]);
function ajusta() { bg.width = Math.ceil(innerWidth / 3); bg.height = Math.ceil(innerHeight / 3); }
addEventListener('resize', ajusta); ajusta();
function fundo(t) {
  const w = bg.width, h = bg.height;
  for (let y = 0; y < h; y += 4) R(bx, 0, y, w, 4, `hsl(${245 + y / h * 25},45%,${8 + y / h * 14}%)`);
  for (let i = 0; i < 90; i++) R(bx, (i * 71 + 11) % w, (i * 37 + 5) % h, 1, 1, Math.sin(t / 500 + i) > .1 ? '#fff' : '#6b70b0');
  const r = Math.min(w, h) * .07, mx = w * .82, my = h * .2;
  disc(bx, mx, my, r * 1.7, '#f5e6a8', .08); disc(bx, mx, my, r, '#fff3c4'); disc(bx, mx + r * .4, my - r * .2, r * .8, '#14123f', .5);
  for (let i = 0; i < 18; i++) { const x = (i * 53 + t / (40 + i * 3)) % w, y = h - ((t / (30 + i * 4) + i * 40) % h); R(bx, x, y, 1, 1, 'rgba(255,230,160,.5)'); }
}
let last = 0;
function loop(t) {
  requestAnimationFrame(loop);
  if (t - last < 33) return; last = t;
  if (tela === 'intro' || tela === 'hub') fundo(t);
  if (tela === 'hub') previews.forEach(([c, n]) => CENAS[n].draw(c, t));
  if (tela === 'cena' && cena) CENAS[cena].draw(cv, t);
}
$('#titulo').textContent = CONFIG.titulo; $('#frase').textContent = CONFIG.frase; document.title = CONFIG.titulo;
requestAnimationFrame(loop);
