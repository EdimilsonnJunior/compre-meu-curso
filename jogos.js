/* ===== CONFIGURAÇÕES DOS MINI GAMES (pode mudar) ===== */
const VIDAS_PATOS = 1;      // erros permitidos na Caçada de Patos (1 = errou, perdeu)
const TEMPO_PATOS = 20;     // segundos por pergunta nos patos
const MONSTRO_HP = 100;     // vida do monstro
const DANO = 15;            // dano por resposta certa (7 acertos derrotam o monstro)
const JOGADOR_HP = 100;     // sua vida na batalha
const DANO_RECEBIDO = 25;   // dano por resposta errada (4 erros derrotam você)
const VIDAS_PAC = 3;        // vidas no Pac-Quiz
/* ====================================================== */

const $ = id => document.getElementById(id);
const emb = a => a.slice().sort(() => Math.random() - .5);
let JG = { on: false, raf: 0, timers: [], off: null };
let jogoAtual = "";

const JOGOS = {
  patos:   { t: "🦆 Caçada de Patos · JavaScript", q: "js", f: jogoPatos },
  monstro: { t: "👹 Batalha contra o Monstro · Sistemas Operacionais", q: "so", f: jogoMonstro },
  pacman:  { t: "👻 Pac-Quiz · Banco de Dados", q: "bd", f: jogoPac }
};

/* Pega as perguntas do script.js e tira o "1. " e o "A) " do começo */
function getQ(t) {
  const P = { js: [perguntasJs, opcoesJs, certasJs], bd: [perguntasBd, opcoesBd, certasBd], so: [perguntasSo, opcoesSo, certasSo] }[t];
  return P[0].map((q, i) => ({
    q: q.replace(/^\d+\.\s*/, ""),
    o: P[1][i].map(s => s.replace(/^[A-D]\)\s*/, "")),
    a: P[2][i]
  }));
}

function area() { return $("jogoArea"); }
function later(fn, ms) { JG.timers.push(setTimeout(fn, ms)); }
function cab(extra) {
  return '<p class="selo" id="jNum"></p><h2 class="jperg" id="jPerg"></h2><p class="jinfo" id="jInfo"></p>' + extra;
}
function setCab(qi, total, q) {
  $("jNum").innerText = "Pergunta " + (qi + 1) + " de " + total;
  $("jPerg").innerText = q;
}

function abrirJogo(nome) {
  jogoAtual = nome;
  abrirPalco();
  quiz.style.display = "none";
  fim.style.display = "none";
  $("jogo").style.display = "block";
  $("jogoNome").innerText = JOGOS[nome].t;
  iniciarJogo();
}
function iniciarJogo() {
  pararJogo();
  JG.on = true;
  JOGOS[jogoAtual].f(getQ(JOGOS[jogoAtual].q));
}
function pararJogo() {
  JG.on = false;
  cancelAnimationFrame(JG.raf);
  JG.timers.forEach(clearTimeout);
  JG.timers = [];
  if (JG.off) JG.off();
  JG.off = null;
}
function sairJogo() {
  pararJogo();
  area().innerHTML = "";
  $("jogo").style.display = "none";
  fecharPalco();
}
function fimJogo(icone, titulo, texto) {
  pararJogo();
  area().innerHTML = "<h1>" + icone + " " + titulo + '</h1><p class="nota">' + texto + '</p><br><br><button class="botao" onclick="iniciarJogo()">Jogar de novo</button>';
}

/* ================= 1) CAÇADA DE PATOS (JavaScript) ================= */
function jogoPatos(Q) {
  area().innerHTML = cab('<canvas id="cv" width="800" height="440"></canvas>');
  const cv = $("cv"), ctx = cv.getContext("2d"), W = 800, H = 440, GR = H - 44, TOP = 12;
  const COLS = ["#5ef2c3", "#ff5d8f", "#4cc9f0", "#ff9f1c"], F = "bold 15px Arial,sans-serif";
  let qi = 0, pts = 0, vidas = VIDAS_PATOS, ducks = [], tl = 0, st = "play", parts = [], last = 0, flash = 0;

  function info(t) { $("jInfo").innerText = "Acertos: " + pts + "  |  Vidas: " + "❤".repeat(Math.max(vidas, 0)) + (t ? "  |  " + t : ""); }
  function wrap(t) {
    ctx.font = F; const L = []; let c = "";
    t.split(" ").forEach(x => { const n = c ? c + " " + x : x; if (ctx.measureText(n).width > 150 && c) { L.push(c); c = x; } else c = n; });
    L.push(c); return L;
  }
  function nova() {
    const q = Q[qi]; setCab(qi, Q.length, q.q);
    ducks = emb(q.o.map((_, i) => i)).map((oi, k) => {
      const L = wrap(q.o[oi]); let bw = 0; ctx.font = F;
      L.forEach(l => bw = Math.max(bw, ctx.measureText(l).width)); bw += 18;
      const bh = L.length * 19 + 10, r = 28, sp = 50 + qi * 6, a = Math.random() * 6.28;
      const d = { r, L, bw, bh, c: COLS[k], ok: oi === q.a, ph: Math.random() * 6,
        x: bw / 2 + Math.random() * (W - bw), y: TOP + r + 10 + Math.random() * (GR - TOP - bh - 2 * r - 20),
        vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * .6 };
      if (Math.abs(d.vx) < sp * .4) d.vx = sp * .5 * (d.vx < 0 ? -1 : 1);
      return d;
    });
    tl = TEMPO_PATOS; st = "play"; info("Atire no pato da resposta certa!");
  }
  function burst(x, y, c, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, s = 60 + Math.random() * 180; parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, c }); } }
  function next() {
    qi++;
    if (vidas <= 0) return fimJogo("💀", "Game over", "Você acertou " + pts + " de " + Q.length + "!");
    if (qi >= Q.length) return fimJogo("🏆", "Fim da caçada!", "Você acertou " + pts + " de " + Q.length + "!");
    nova();
  }
  function errou(t, d) { vidas--; flash = .4; st = "reveal"; info("❌ " + t); if (d) burst(d.x, d.y, "#fff", 22); later(next, 1700); }
  cv.addEventListener("pointerdown", e => {
    e.preventDefault(); if (st !== "play") return;
    const r = cv.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width, py = (e.clientY - r.top) * H / r.height;
    for (let i = ducks.length - 1; i >= 0; i--) {
      const d = ducks[i];
      if (Math.hypot(px - d.x, py - d.y) < d.r + 8 || (Math.abs(px - d.x) < d.bw / 2 && py > d.y + d.r + 2 && py < d.y + d.r + 6 + d.bh)) {
        if (d.ok) { pts++; burst(d.x, d.y, d.c, 30); st = "next"; info("✅ Acertou!"); later(next, 900); }
        else errou("Pato errado! A certa está em verde.", d);
        return;
      }
    }
  });
  function update(dt) {
    if (st === "play" || st === "next") ducks.forEach(d => {
      d.x += d.vx * dt; d.y += d.vy * dt; d.ph += dt * 12;
      const x0 = d.bw / 2, x1 = W - d.bw / 2, y0 = TOP + d.r + 4, y1 = GR - d.bh - d.r - 4;
      if (d.x < x0 || d.x > x1) { d.vx *= -1; d.x = Math.max(x0, Math.min(x1, d.x)); }
      if (d.y < y0 || d.y > y1) { d.vy *= -1; d.y = Math.max(y0, Math.min(y1, d.y)); }
    });
    if (st === "play") { tl -= dt; if (tl <= 0) errou("Tempo esgotado!", null); }
    parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.l -= dt * 1.4; });
    parts = parts.filter(p => p.l > 0); if (flash > 0) flash -= dt;
  }
  function duck(d) {
    ctx.save(); ctx.translate(d.x, d.y); ctx.scale(d.vx < 0 ? -1 : 1, 1); const r = d.r;
    ctx.fillStyle = d.c; ctx.beginPath(); ctx.ellipse(0, 0, r, r * .7, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(r * .7, -r * .55, r * .45, 0, 7); ctx.fill();
    ctx.fillStyle = "#f59a1a"; ctx.beginPath(); ctx.moveTo(r * 1.05, -r * .6); ctx.lineTo(r * 1.5, -r * .45); ctx.lineTo(r * 1.05, -r * .3); ctx.fill();
    ctx.fillStyle = "rgba(0,0,0,.28)"; ctx.beginPath(); ctx.ellipse(-r * .15, -r * .1 + Math.sin(d.ph) * r * .2, r * .55, r * .3, -.5, 0, 7); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(r * .82, -r * .65, r * .13, 0, 7); ctx.fill();
    ctx.fillStyle = "#000"; ctx.beginPath(); ctx.arc(r * .86, -r * .65, r * .06, 0, 7); ctx.fill();
    ctx.restore();
    ctx.fillStyle = st === "reveal" && d.ok ? "#4ade80" : "rgba(255,255,255,.95)";
    ctx.beginPath(); ctx.roundRect(d.x - d.bw / 2, d.y + d.r + 2, d.bw, d.bh, 8); ctx.fill();
    ctx.strokeStyle = d.c; ctx.lineWidth = 3; ctx.stroke();
    ctx.font = F; ctx.textAlign = "center"; ctx.fillStyle = "#101010";
    d.L.forEach((l, i) => ctx.fillText(l, d.x, d.y + d.r + 2 + 19 * (i + 1) - 1));
  }
  function draw() {
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, "#101010"); g.addColorStop(1, "#0b3a33");
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "#1f8a6e"; ctx.fillRect(0, GR, W, 44); ctx.fillStyle = "#5ef2c3"; ctx.fillRect(0, GR, W, 6);
    ducks.forEach(duck);
    parts.forEach(p => { ctx.globalAlpha = Math.max(0, p.l); ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 6, 6); }); ctx.globalAlpha = 1;
    const f = Math.max(0, tl / TEMPO_PATOS);
    ctx.fillStyle = "rgba(255,255,255,.2)"; ctx.fillRect(0, 0, W, 8);
    ctx.fillStyle = f > .3 ? "#5ef2c3" : "#e8102a"; ctx.fillRect(0, 0, W * f, 8);
    if (flash > 0) { ctx.fillStyle = "rgba(232,16,42," + flash + ")"; ctx.fillRect(0, 0, W, H); }
  }
  function loop(t) { if (!JG.on) return; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; update(dt); if (!JG.on) return; draw(); JG.raf = requestAnimationFrame(loop); }
  nova(); JG.raf = requestAnimationFrame(loop);
}

/* ================= 2) BATALHA CONTRA O MONSTRO (Sistemas Operacionais) ================= */
function jogoMonstro(Q) {
  const AT = [["⚔️", "Golpe de Espada"], ["🔥", "Bola de Fogo"], ["⚡", "Raio"], ["🏹", "Flecha"]];
  const SVG = `<svg id="monster" viewBox="0 0 200 200" aria-label="Monstro">
    <path d="M48 75 L62 18 L92 58Z" fill="#4c1d95"/><path d="M152 75 L138 18 L108 58Z" fill="#4c1d95"/>
    <ellipse cx="36" cy="135" rx="16" ry="24" fill="#6d28d9"/><ellipse cx="164" cy="135" rx="16" ry="24" fill="#6d28d9"/>
    <ellipse cx="100" cy="120" rx="68" ry="62" fill="#7c3aed"/><ellipse cx="100" cy="145" rx="42" ry="34" fill="#a78bfa"/>
    <circle cx="70" cy="100" r="19" fill="#fff"/><circle cx="130" cy="100" r="19" fill="#fff"/>
    <circle class="pupil" cx="74" cy="103" r="9" fill="#111"/><circle class="pupil" cx="126" cy="103" r="9" fill="#111"/>
    <g class="x" stroke="#111" stroke-width="5" stroke-linecap="round"><path d="M62 92l16 16M78 92l-16 16M122 92l16 16M138 92l-16 16"/></g>
    <path d="M50 78 L88 90M150 78 L112 90" stroke="#2e1065" stroke-width="7" stroke-linecap="round"/>
    <path d="M68 150 Q100 182 132 150Z" fill="#3b0764"/><path d="M78 152l6 12 6-10M110 154l6 10 6-12" fill="#fff"/></svg>`;
  area().innerHTML = cab('<div class="hp"><b>👹 Grumbus, o Sabichão</b><div class="bar"><i id="mhp"></i></div></div><div id="arena">' + SVG + '</div><div id="jOpts"></div><div class="hp"><b>🧙 Você</b><div class="bar"><i id="php"></i></div></div>');
  const mon = $("monster"), arena = $("arena");
  let qi = 0, mhp = MONSTRO_HP, php = JOGADOR_HP, ac = 0, locked = false;
  const bars = () => { $("mhp").style.width = 100 * mhp / MONSTRO_HP + "%"; $("php").style.width = 100 * php / JOGADOR_HP + "%"; };
  const anim = (el, c, ms) => { el.classList.remove(c); void el.offsetWidth; el.classList.add(c); later(() => el.classList.remove(c), ms); };
  const float = (t, col) => { const d = document.createElement("div"); d.className = "dmg"; d.textContent = t; d.style.color = col; arena.appendChild(d); later(() => d.remove(), 1000); };

  function nova() {
    const q = Q[qi]; locked = false; setCab(qi, Q.length, q.q); $("jInfo").innerText = "Escolha seu ataque!";
    $("jOpts").innerHTML = "";
    emb([0, 1, 2, 3]).forEach((oi, k) => {
      const b = document.createElement("button"); b.className = "opcao";
      b.innerHTML = '<span class="atk">' + AT[k][0] + " " + AT[k][1] + '</span><span class="rsp"></span>';
      b.querySelector(".rsp").innerText = q.o[oi]; b.dataset.ok = oi === q.a ? "1" : "";
      b.onclick = () => pick(b, k); $("jOpts").appendChild(b);
    });
  }
  function pick(b, k) {
    if (locked) return; locked = true;
    const bt = [...$("jOpts").children]; bt.forEach(x => x.disabled = true);
    if (b.dataset.ok) {
      ac++; b.className = "opcao certa";
      $("jInfo").innerText = AT[k][0] + " Você usou " + AT[k][1] + "! Acertou em cheio!";
      const p = document.createElement("div"); p.className = "proj"; p.textContent = AT[k][0]; arena.appendChild(p); later(() => p.remove(), 520);
      later(() => { mhp = Math.max(0, mhp - DANO); bars(); anim(mon, "hit", 500); float("-" + DANO, "#5ef2c3"); if (mhp <= 0) mon.classList.add("dead"); }, 500);
    } else {
      b.className = "opcao errada"; bt.find(x => x.dataset.ok).className = "opcao certa";
      $("jInfo").innerText = "💥 Errou! O monstro contra-atacou! A resposta certa está em verde.";
      anim(mon, "atk", 700);
      later(() => { php = Math.max(0, php - DANO_RECEBIDO); bars(); anim(arena, "shake", 500); float("-" + DANO_RECEBIDO, "#e8102a"); }, 350);
    }
    later(next, 2200);
  }
  function next() {
    const feitas = qi + 1, txt = "Você acertou " + ac + " de " + feitas + " pergunta" + (feitas > 1 ? "s" : "") + "!";
    if (mhp <= 0) return fimJogo("🏆", "Monstro derrotado!", txt);
    if (php <= 0) return fimJogo("💀", "Você foi derrotado", txt);
    if (qi + 1 >= Q.length) return fimJogo("😈", "O monstro sobreviveu", txt);
    qi++; nova();
  }
  bars(); nova();
}

/* ================= 3) PAC-QUIZ (Banco de Dados) ================= */
function jogoPac(Q) {
  area().innerHTML = cab('<canvas id="cv" width="608" height="416"></canvas><div id="leg" class="leg"></div><div class="dpad"><button class="botao" data-d="l">⬅</button><button class="botao" data-d="u">⬆</button><button class="botao" data-d="d">⬇</button><button class="botao" data-d="r">➡</button></div>');
  const cv = $("cv"), ctx = cv.getContext("2d"), TS = 32, CW = 19, CH = 13;
  const MAP = [
    "###################", "#........#........#", "#.##.###.#.###.##.#", "#.................#",
    "#.##.#.#####.#.##.#", "#....#...#...#....#", "#.....#.....#.....#", "#....#...#...#....#",
    "#.##.#.#####.#.##.#", "#.................#", "#.##.###.#.###.##.#", "#........#........#", "###################"];
  const D = { u: { x: 0, y: -1 }, d: { x: 0, y: 1 }, l: { x: -1, y: 0 }, r: { x: 1, y: 0 } }, DL = Object.values(D);
  const OC = ["#ff5d8f", "#4cc9f0", "#ff9f1c", "#b388ff"], GC = ["#ff3b30", "#ff8ad8", "#4cc9f0"];
  const SPOTS = [[1, 1], [17, 1], [1, 11], [17, 11]];
  const wall = (c, r) => MAP[r][c] === "#";
  let qi = 0, pts = 0, vidas = VIDAS_PAC, st = "play", P, gh = [], orbs = [], pel = [], grace = 0, flash = 0, last = 0, mouth = 0, reveal = false;
  const mk = (c, r) => ({ c, r, nc: c, nr: r, t: 0, dx: 0, dy: 0 });
  const cx = e => e.c + (e.nc - e.c) * e.t, cy = e => e.r + (e.nr - e.r) * e.t;
  const info = t => { $("jInfo").innerText = "Acertos: " + pts + "  |  Vidas: " + "❤".repeat(Math.max(vidas, 0)) + (t ? "  |  " + t : ""); };

  function pickG(g) {
    let o = DL.filter(d => !wall(g.c + d.x, g.r + d.y) && !(d.x === -g.dx && d.y === -g.dy));
    if (!o.length) o = DL.filter(d => !wall(g.c + d.x, g.r + d.y));
    const dist = d => Math.hypot(g.c + d.x - P.c, g.r + d.y - P.r);
    const d = Math.random() < .6 ? o.reduce((a, b) => dist(b) < dist(a) ? b : a) : o[Math.random() * o.length | 0];
    g.dx = d.x; g.dy = d.y; g.nc = g.c + d.x; g.nr = g.r + d.y;
  }
  function pickP() {
    if (!wall(P.c + P.want.x, P.r + P.want.y)) P.dir = P.want;
    if (!wall(P.c + P.dir.x, P.r + P.dir.y)) { P.nc = P.c + P.dir.x; P.nr = P.r + P.dir.y; } else { P.nc = P.c; P.nr = P.r; }
  }
  function move(e, sp, dt, pick) {
    if (e.nc === e.c && e.nr === e.r) { pick(e); return; }
    e.t += sp * dt;
    while (e.t >= 1) { e.t -= 1; e.c = e.nc; e.r = e.nr; pick(e); if (e.nc === e.c && e.nr === e.r) { e.t = 0; break; } }
  }
  function setDir(k) {
    const d = D[k]; P.want = d;
    if ((P.nc !== P.c || P.nr !== P.r) && d.x === -P.dir.x && d.y === -P.dir.y) {
      [P.c, P.nc] = [P.nc, P.c]; [P.r, P.nr] = [P.nr, P.r]; P.t = 1 - P.t; P.dir = d;
    }
  }
  function reset() {
    P = mk(9, 6); P.dir = { x: 0, y: 0 }; P.want = { x: 0, y: 0 };
    gh = [[9, 3], [9, 9], [1, 6]].slice(0, qi < 5 ? 2 : 3).map(([c, r]) => { const g = mk(c, r); pickG(g); return g; });
    grace = 1.5;
  }
  function nova() {
    const q = Q[qi]; setCab(qi, Q.length, q.q); reveal = false;
    const spots = emb(SPOTS);
    orbs = emb([0, 1, 2, 3]).map((oi, k) => ({ c: spots[k][0], r: spots[k][1], txt: q.o[oi], ok: oi === q.a, col: OC[k], on: true, L: "ABCD"[k] }));
    pel = MAP.map(row => [...row].map(ch => ch !== "#"));
    $("leg").innerHTML = orbs.map(o => '<div class="lg"><i style="background:' + o.col + '">' + o.L + "</i><span></span></div>").join("");
    [...$("leg").querySelectorAll("span")].forEach((s, i) => s.innerText = orbs[i].txt);
    reset(); st = "play"; info("Coma a bolinha da resposta certa!");
  }
  function avanca() {
    qi++;
    if (qi >= Q.length) return fimJogo("🏆", "Labirinto concluído!", "Você acertou " + pts + " de " + Q.length + "!");
    nova();
  }
  function perde(txt, rev) {
    vidas--; flash = .4; info(txt);
    if (vidas <= 0) { st = "over"; later(() => fimJogo("💀", "Game over", "Você acertou " + pts + " de " + Q.length + "!"), 1200); return; }
    if (rev) { st = "reveal"; reveal = true; later(avanca, 1800); } else reset();
  }
  function update(dt) {
    if (flash > 0) flash -= dt; mouth += dt * 10;
    if (st !== "play") return;
    move(P, 5.2, dt, pickP);
    if (grace > 0) grace -= dt; else gh.forEach(g => move(g, 3 + qi * .15, dt, pickG));
    const x = cx(P), y = cy(P), tc = Math.round(x), tr = Math.round(y);
    if (pel[tr] && pel[tr][tc]) pel[tr][tc] = false;
    for (const o of orbs) if (o.on && Math.hypot(x - o.c, y - o.r) < .6) {
      o.on = false;
      if (o.ok) { pts++; st = "next"; info("✅ Correto!"); later(avanca, 900); }
      else perde("❌ Resposta errada! A certa está brilhando.", true);
      return;
    }
    if (grace <= 0) for (const g of gh) if (Math.hypot(cx(g) - x, cy(g) - y) < .7) { perde("👻 Um fantasma pegou você!", false); return; }
  }
  function draw() {
    ctx.fillStyle = "#101010"; ctx.fillRect(0, 0, 608, 416);
    for (let r = 0; r < CH; r++) for (let c = 0; c < CW; c++) {
      if (wall(c, r)) { ctx.fillStyle = "#06231f"; ctx.strokeStyle = "#5ef2c3"; ctx.lineWidth = 2; ctx.beginPath(); ctx.roundRect(c * TS + 3, r * TS + 3, TS - 6, TS - 6, 8); ctx.fill(); ctx.stroke(); }
      else if (pel[r] && pel[r][c]) { ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.beginPath(); ctx.arc((c + .5) * TS, (r + .5) * TS, 2.5, 0, 7); ctx.fill(); }
    }
    orbs.forEach(o => {
      const glow = reveal && o.ok; if (!o.on && !glow) return;
      const x = (o.c + .5) * TS, y = (o.r + .5) * TS;
      ctx.fillStyle = o.col; ctx.beginPath(); ctx.arc(x, y, 13, 0, 7); ctx.fill();
      if (glow) { ctx.strokeStyle = "#fff"; ctx.lineWidth = 4; ctx.stroke(); }
      ctx.fillStyle = "#101010"; ctx.font = "bold 15px Arial,sans-serif"; ctx.textAlign = "center"; ctx.fillText(o.L, x, y + 5);
    });
    if (P) {
      const x = (cx(P) + .5) * TS, y = (cy(P) + .5) * TS, a = Math.atan2(P.dir.y, P.dir.x) || 0, m = .05 + Math.abs(Math.sin(mouth)) * .3;
      ctx.fillStyle = "#ffe600"; ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 13, a + m * Math.PI, a + (2 - m) * Math.PI); ctx.fill();
    }
    gh.forEach((g, i) => {
      const x = (cx(g) + .5) * TS, y = (cy(g) + .5) * TS; ctx.globalAlpha = grace > 0 ? .5 : 1;
      ctx.fillStyle = GC[i]; ctx.beginPath(); ctx.arc(x, y - 2, 12, Math.PI, 0); ctx.lineTo(x + 12, y + 12); ctx.lineTo(x + 6, y + 8); ctx.lineTo(x, y + 12); ctx.lineTo(x - 6, y + 8); ctx.lineTo(x - 12, y + 12); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(x - 4, y - 3, 3.5, 0, 7); ctx.arc(x + 4, y - 3, 3.5, 0, 7); ctx.fill();
      ctx.fillStyle = "#101010"; ctx.beginPath(); ctx.arc(x - 3, y - 3, 1.6, 0, 7); ctx.arc(x + 5, y - 3, 1.6, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    });
    if (flash > 0) { ctx.fillStyle = "rgba(232,16,42," + flash + ")"; ctx.fillRect(0, 0, 608, 416); }
  }
  const kd = e => {
    const m = { ArrowUp: "u", ArrowDown: "d", ArrowLeft: "l", ArrowRight: "r", w: "u", s: "d", a: "l", d: "r" }[e.key];
    if (m && JG.on) { e.preventDefault(); setDir(m); }
  };
  document.addEventListener("keydown", kd); JG.off = () => document.removeEventListener("keydown", kd);
  area().querySelectorAll(".dpad button").forEach(b => b.addEventListener("pointerdown", e => { e.preventDefault(); setDir(b.dataset.d); }));
  let sx = 0, sy = 0;
  cv.addEventListener("pointerdown", e => { sx = e.clientX; sy = e.clientY; });
  cv.addEventListener("pointerup", e => {
    const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
    setDir(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "r" : "l") : (dy > 0 ? "d" : "u"));
  });
  function loop(t) { if (!JG.on) return; const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; update(dt); if (!JG.on) return; draw(); JG.raf = requestAnimationFrame(loop); }
  nova(); JG.raf = requestAnimationFrame(loop);
}
