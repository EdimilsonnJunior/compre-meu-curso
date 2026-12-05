/* Comportamento da página de rolagem: janela do quiz, progresso, playground e animações */
document.documentElement.classList.add("js");
const palco = document.getElementById("palco");

function abrirPalco() { palco.classList.add("aberto"); document.body.style.overflow = "hidden"; palco.scrollTop = 0; }
function fecharPalco() {
  if (typeof pararJogo === "function") pararJogo();
  palco.classList.remove("aberto");
  document.body.style.overflow = "";
  ["quiz", "fim", "jogo"].forEach(i => document.getElementById(i).style.display = "none");
  atualizarProgresso();
}

/* Melhor nota de cada simulado, guardada no navegador */
const TIPOS = ["html", "css", "js", "bd", "hw", "so"];
function lerNotas() { try { return JSON.parse(localStorage.getItem("notasSimulados")) || {}; } catch (e) { return {}; } }
function salvarNota(tipo, pontos) {
  const n = lerNotas();
  if (n[tipo] === undefined || pontos > n[tipo]) {
    n[tipo] = pontos;
    try { localStorage.setItem("notasSimulados", JSON.stringify(n)); } catch (e) {}
  }
}
function atualizarProgresso() {
  const n = lerNotas(); let feitos = 0;
  TIPOS.forEach(t => {
    if (n[t] !== undefined) feitos++;
    document.querySelectorAll('[data-nota="' + t + '"]').forEach(el => {
      el.textContent = n[t] !== undefined ? "Melhor nota: " + n[t] + "/10" : "Ainda não feito";
    });
  });
  document.getElementById("prog").style.width = (feitos / TIPOS.length * 100) + "%";
}
atualizarProgresso();

/* Playground de HTML */
const ed = document.getElementById("editor"), pv = document.getElementById("previa");
const EX = {
  ola: '<h1 style="color:teal">Olá, mundo!</h1>\n<p>Este é o meu primeiro site.</p>',
  botao: '<button onclick="this.textContent=\'Você clicou! 🎉\'">Clique em mim</button>',
  cores: '<style>\n  body { background: #0b3a33; color: #5ef2c3; font-family: sans-serif; text-align: center; }\n  h1 { font-size: 40px; }\n</style>\n<h1>Eu sei CSS!</h1>'
};
const rodar = () => { pv.srcdoc = ed.value; };
ed.addEventListener("input", rodar);
document.querySelectorAll(".pgBtn").forEach(b => b.onclick = () => { ed.value = EX[b.dataset.ex]; rodar(); });
ed.value = EX.ola; rodar();

/* Símbolos de código flutuando no topo */
const simb = document.getElementById("simb");
["{ }", "</>", ";", "=>", "[ ]", "01", "( )", "//"].forEach((s, i) => {
  const e = document.createElement("i"); e.textContent = s;
  e.style.left = (6 + i * 12) + "%"; e.style.animationDelay = (-i * 2.2) + "s"; e.style.animationDuration = (12 + i * 2) + "s";
  simb.appendChild(e);
});

/* Aparecer ao rolar */
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .12 }) : null;
document.querySelectorAll(".rev").forEach(el => io ? io.observe(el) : el.classList.add("vis"));
