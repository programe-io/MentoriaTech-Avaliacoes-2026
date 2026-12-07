const faixas = [
  {max:18.5, nome:"Abaixo do peso",  cor:"var(--c1)", msg:"Procure um profissional de saúde para avaliar a alimentação e descartar causas clínicas."},
  {max:25,   nome:"Peso normal",     cor:"var(--c2)", msg:"Peso dentro da faixa recomendada. Mantenha alimentação equilibrada e atividade física."},
  {max:30,   nome:"Sobrepeso",       cor:"var(--c3)", msg:"Atenção: ajustes na dieta e mais atividade física ajudam a evitar riscos à saúde."},
  {max:35,   nome:"Obesidade grau I",  cor:"var(--c4)", msg:"Risco aumentado de doenças. Recomenda-se acompanhamento médico e nutricional."},
  {max:40,   nome:"Obesidade grau II", cor:"var(--c5)", msg:"Risco alto. Acompanhamento médico e nutricional é importante."},
  {max:Infinity, nome:"Obesidade grau III", cor:"var(--c6)", msg:"Risco muito alto. Procure acompanhamento médico o quanto antes."}
];

const $ = id => document.getElementById(id);
const num = v => parseFloat(String(v).trim().replace(",", "."));
const fmt = (n, d = 1) => n.toFixed(d).replace(".", ",");
const registros = [];

function classificar(imc) {
  return faixas.find(f => imc < f.max);
}

function calcular() {
  const nome = $("nome").value.trim();
  const peso = num($("peso").value);
  let altura = num($("altura").value);
  const erro = $("erro");
  erro.textContent = "";

  if (!nome) { erro.textContent = "Informe o nome do paciente."; $("nome").focus(); return; }
  if (!(peso > 0 && peso < 500)) { erro.textContent = "Informe um peso válido em kg (ex.: 68,5)."; $("peso").focus(); return; }
  if (altura > 3 && altura < 300) altura = altura / 100; // aceita centímetros
  if (!(altura >= 0.5 && altura <= 2.5)) { erro.textContent = "Informe uma altura válida em metros (ex.: 1,70)."; $("altura").focus(); return; }

  const imc = peso / (altura * altura);
  const f = classificar(imc);
  const min = 18.5 * altura * altura;
  const max = 24.9 * altura * altura;

  $("saudacao").textContent = "Resultado de " + nome;
  $("valor").textContent = fmt(imc);
  $("classe").textContent = f.nome;
  $("classe").style.background = f.cor;
  $("rPeso").textContent = fmt(peso) + " kg";
  $("rAltura").textContent = fmt(altura, 2) + " m";
  $("rIdeal").textContent = fmt(min) + " a " + fmt(max) + " kg";
  $("rMsg").textContent = f.msg;

  const pct = Math.min(Math.max((imc - 15) / (45 - 15), 0), 1) * 100;
  $("pino").style.left = pct + "%";
  $("resultado").hidden = false;

  registros.unshift({ nome, peso, altura, imc, f });
  desenharHistorico();
}

function desenharHistorico() {
  const tb = $("historico");
  tb.innerHTML = "";
  registros.forEach(r => {
    const tr = document.createElement("tr");
    [r.nome, fmt(r.peso) + " kg", fmt(r.altura, 2) + " m", fmt(r.imc), r.f.nome].forEach(t => {
      const td = document.createElement("td");
      td.textContent = t;
      tr.appendChild(td);
    });
    tb.appendChild(tr);
  });
}

function limpar() {
  ["nome", "peso", "altura"].forEach(id => $(id).value = "");
  $("erro").textContent = "";
  $("resultado").hidden = true;
  $("nome").focus();
}

$("calcular").addEventListener("click", calcular);
$("limpar").addEventListener("click", limpar);
document.querySelectorAll("input").forEach(i =>
  i.addEventListener("keydown", e => { if (e.key === "Enter") calcular(); })
);