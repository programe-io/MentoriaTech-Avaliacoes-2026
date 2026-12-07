// 1) Faixas de classificação da OMS
const faixas = [
  { max: 18.5, nome: "Abaixo do peso",    cor: "#3b82c4", dica: "Vale buscar orientação para ganhar peso de forma saudável." },
  { max: 25,   nome: "Peso normal",       cor: "#00a572", dica: "Peso dentro da faixa considerada saudável. Mantenha os hábitos." },
  { max: 30,   nome: "Sobrepeso",         cor: "#e0a100", dica: "Atenção à alimentação e à prática de atividade física." },
  { max: 35,   nome: "Obesidade grau I",  cor: "#e2701f", dica: "Recomenda-se acompanhamento com profissional de saúde." },
  { max: 40,   nome: "Obesidade grau II", cor: "#d9472b", dica: "Procure acompanhamento médico e nutricional." },
  { max: Infinity, nome: "Obesidade grau III", cor: "#a82a2a", dica: "Procure acompanhamento médico o quanto antes." }
];
const limites = ["< 18,5", "18,5 – 24,9", "25 – 29,9", "30 – 34,9", "35 – 39,9", "≥ 40"];

const $ = id => document.getElementById(id);
const fmt = (n, d = 1) => n.toLocaleString("pt-BR", { minimumFractionDigits: d, maximumFractionDigits: d });
const esc = s => s.replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));

// 2) Calcular o IMC = peso / (altura * altura)
function calcularIMC(peso, altura) { return peso / (altura * altura); }

function classificar(imc) { return faixas.findIndex(f => imc < f.max); }

// 3) Ler os dados, validar e exibir
function calcular() {
  const nome = $("nome").value.trim();
  const peso = parseFloat($("peso").value.replace(",", "."));
  let altura = parseFloat($("altura").value.replace(",", "."));

  if (!nome) return erro("Digite o nome do paciente.");
  if (!(peso > 0 && peso < 500)) return erro("Digite um peso válido, em quilos (ex.: 70).");
  if (altura > 3) altura = altura / 100;              // aceita 170 como 1,70 m
  if (!(altura >= 0.5 && altura <= 2.5)) return erro("Digite uma altura válida, em metros (ex.: 1,70).");
  erro("");

  const imc = calcularIMC(peso, altura);
  const i = classificar(imc);
  const f = faixas[i];
  const pos = Math.min(Math.max((imc - 15) / (45 - 15), 0), 1) * 100;   // posição na barra (15 a 45)
  const pMin = 18.5 * altura * altura, pMax = 24.9 * altura * altura;

  const linhas = faixas.map((x, k) =>
    `<tr class="${k === i ? "atual" : ""}"><td>${x.nome}</td><td>${limites[k]}</td></tr>`).join("");

  $("resultado").innerHTML = `
    <div>${esc(nome)}</div>
    <div class="imc" style="color:${f.cor}">${fmt(imc)}</div>
    <p class="faixa">${f.nome}</p>
    <p>${f.dica}</p>
    <div class="barra" aria-hidden="true">
      ${faixas.map(x => `<span style="background:${x.cor}"></span>`).join("")}
      <div class="marcador" style="left:${pos}%"></div>
    </div>
    <div class="escala" aria-hidden="true"><span>15</span><span>45</span></div>
    <div class="peso-ideal">Faixa de peso normal para ${fmt(altura, 2)} m: de ${fmt(pMin)} kg a ${fmt(pMax)} kg.</div>
    <table><tbody>${linhas}</tbody></table>`;
}

function erro(msg) { $("erro").textContent = msg; return false; }

function limpar() {
  ["nome", "peso", "altura"].forEach(id => $(id).value = "");
  erro("");
  $("resultado").innerHTML = '<p class="vazio">O resultado aparece aqui depois de calcular.</p>';
  $("nome").focus();
}

$("calcular").addEventListener("click", calcular);
$("limpar").addEventListener("click", limpar);
["nome", "peso", "altura"].forEach(id =>
  $(id).addEventListener("keydown", e => { if (e.key === "Enter") calcular(); }));