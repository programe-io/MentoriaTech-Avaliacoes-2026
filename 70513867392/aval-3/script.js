"use strict";

/* ========= Configuração ========= */
const CHAVE = "fichas_anamnese";
const form = document.getElementById("ficha");
const $ = (id) => document.getElementById(id);

let fichas = carregar();
let fichaAtualId = null; // id da ficha em edição (null = nova)

/* ========= Utilidades ========= */
function carregar() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || [];
  } catch {
    return [];
  }
}

function salvarFichas() {
  localStorage.setItem(CHAVE, JSON.stringify(fichas));
}

function esc(texto) {
  const d = document.createElement("div");
  d.textContent = texto ?? "";
  return d.innerHTML;
}

function agoraLocal() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function mensagem(texto, tipo) {
  const el = $("msg");
  el.textContent = texto;
  el.className = "msg " + tipo;
  el.hidden = false;
  clearTimeout(mensagem.timer);
  mensagem.timer = setTimeout(() => (el.hidden = true), 3500);
}

/* ========= Idade e IMC ========= */
function calcularIdade() {
  const valor = $("nascimento").value;
  if (!valor) {
    $("idade").value = "";
    return;
  }
  const nasc = new Date(valor + "T00:00:00");
  const hoje = new Date();
  if (nasc > hoje) {
    $("idade").value = "Data inválida";
    return;
  }
  let anos = hoje.getFullYear() - nasc.getFullYear();
  const m = hoje.getMonth() - nasc.getMonth();
  if (m < 0 || (m === 0 && hoje.getDate() < nasc.getDate())) anos--;
  $("idade").value = anos === 1 ? "1 ano" : anos + " anos";
}

function calcularImc() {
  const peso = parseFloat($("peso").value);
  const alturaM = parseFloat($("altura").value) / 100;
  const av = $("avImc");

  if (!peso || !alturaM) {
    $("imc").value = "";
    definirAviso(av, "", "");
    return;
  }
  const imc = peso / (alturaM * alturaM);
  $("imc").value = imc.toFixed(1);

  if (imc < 18.5) definirAviso(av, "Abaixo do peso", "alerta");
  else if (imc < 25) definirAviso(av, "Peso normal", "ok");
  else if (imc < 30) definirAviso(av, "Sobrepeso", "alerta");
  else definirAviso(av, "Obesidade", "critico");
}

/* ========= Avisos de sinais vitais (referência para adultos) ========= */
function definirAviso(el, texto, nivel) {
  el.textContent = texto;
  el.className = "aviso " + nivel;
}

function avaliarVitais() {
  // Pressão arterial
  const pa = $("pa").value.match(/^(\d{2,3})\s*\/\s*(\d{2,3})$/);
  if (pa) {
    const s = +pa[1], d = +pa[2];
    if (s >= 180 || d >= 120 || s < 90 || d < 60) definirAviso($("avPa"), "Fora do esperado", "critico");
    else if (s >= 130 || d >= 80) definirAviso($("avPa"), "Elevada", "alerta");
    else definirAviso($("avPa"), "Normal", "ok");
  } else {
    definirAviso($("avPa"), $("pa").value ? "Use o formato 120/80" : "", "alerta");
  }

  faixa("fc", "avFc", 60, 100, 50, 120);
  faixa("fr", "avFr", 12, 20, 8, 30);
  faixa("temp", "avTemp", 36, 37.5, 35, 39);

  // Saturação
  const sat = parseFloat($("spo2").value);
  if (isNaN(sat)) definirAviso($("avSpo2"), "", "");
  else if (sat < 90) definirAviso($("avSpo2"), "Crítica", "critico");
  else if (sat < 95) definirAviso($("avSpo2"), "Baixa", "alerta");
  else definirAviso($("avSpo2"), "Normal", "ok");

  // Dor
  const dor = parseFloat($("dor").value);
  if (isNaN(dor)) definirAviso($("avDor"), "", "");
  else if (dor >= 7) definirAviso($("avDor"), "Dor intensa", "critico");
  else if (dor >= 4) definirAviso($("avDor"), "Dor moderada", "alerta");
  else definirAviso($("avDor"), dor === 0 ? "Sem dor" : "Dor leve", "ok");
}

function faixa(idCampo, idAviso, min, max, criticoMin, criticoMax) {
  const v = parseFloat($(idCampo).value);
  const el = $(idAviso);
  if (isNaN(v)) return definirAviso(el, "", "");
  if (v < criticoMin || v > criticoMax) definirAviso(el, v < min ? "Muito baixo" : "Muito alto", "critico");
  else if (v < min) definirAviso(el, "Baixo", "alerta");
  else if (v > max) definirAviso(el, "Alto", "alerta");
  else definirAviso(el, "Normal", "ok");
}

/* ========= Progresso do checklist ========= */
function atualizarChecklist() {
  const itens = document.querySelectorAll(".chk");
  const marcados = [...itens].filter((c) => c.checked).length;
  const pct = Math.round((marcados / itens.length) * 100);
  $("barraFill").style.width = pct + "%";
  $("barraTexto").textContent = `${marcados} de ${itens.length} itens verificados`;
}

function atualizarTudo() {
  calcularIdade();
  calcularImc();
  avaliarVitais();
  atualizarChecklist();
}

/* ========= Coletar / preencher dados ========= */
function coletarDados() {
  const dados = {};
  [...form.elements].forEach((el) => {
    if (!el.name) return;
    dados[el.name] = el.type === "checkbox" ? el.checked : el.value;
  });
  return dados;
}

function preencherDados(dados) {
  [...form.elements].forEach((el) => {
    if (!el.name) return;
    if (el.type === "checkbox") el.checked = !!dados[el.name];
    else el.value = dados[el.name] ?? "";
  });
  atualizarTudo();
}

/* ========= Salvar / nova ficha ========= */
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const dados = coletarDados();

  if (!dados.nome.trim() || !dados.enfermeiro.trim() || !dados.nascimento) {
    mensagem("Preencha nome, data de nascimento e enfermeiro(a) responsável.", "erro");
    return;
  }
  if (new Date(dados.nascimento) > new Date()) {
    mensagem("A data de nascimento não pode ser futura.", "erro");
    return;
  }

  const registro = {
    id: fichaAtualId || Date.now().toString(36),
    nome: dados.nome.trim(),
    salvoEm: new Date().toISOString(),
    dados,
  };

  const idx = fichas.findIndex((f) => f.id === registro.id);
  if (idx >= 0) fichas[idx] = registro;
  else fichas.push(registro);

  fichaAtualId = registro.id;
  salvarFichas();
  renderFichas();
  mensagem("Ficha salva com sucesso.", "ok");
});

function novaFicha() {
  form.reset();
  fichaAtualId = null;
  $("dataHora").value = agoraLocal();
  atualizarTudo();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ========= Lista de fichas salvas ========= */
function renderFichas() {
  const ul = $("listaFichas");
  if (fichas.length === 0) {
    ul.innerHTML = '<li><small>Nenhuma ficha salva ainda.</small></li>';
    return;
  }
  ul.innerHTML = [...fichas]
    .reverse()
    .map((f) => {
      const feitos = Object.keys(f.dados).filter((k) => k.startsWith("chk_") && f.dados[k]).length;
      return `
      <li>
        <span>
          <strong>${esc(f.nome)}</strong>
          <small>Salva em ${new Date(f.salvoEm).toLocaleString("pt-BR")} • checklist: ${feitos}/10</small>
        </span>
        <span>
          <button class="mini" data-acao="abrir" data-id="${f.id}">Abrir</button>
          <button class="mini perigo" data-acao="excluir" data-id="${f.id}">Excluir</button>
        </span>
      </li>`;
    })
    .join("");
}

$("listaFichas").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-acao]");
  if (!btn) return;
  const ficha = fichas.find((f) => f.id === btn.dataset.id);
  if (!ficha) return;

  if (btn.dataset.acao === "abrir") {
    preencherDados(ficha.dados);
    fichaAtualId = ficha.id;
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (confirm(`Excluir a ficha de "${ficha.nome}"?`)) {
    fichas = fichas.filter((f) => f.id !== ficha.id);
    if (fichaAtualId === ficha.id) fichaAtualId = null;
    salvarFichas();
    renderFichas();
  }
});

/* ========= Eventos ========= */
$("nascimento").addEventListener("input", calcularIdade);
["peso", "altura"].forEach((id) => $(id).addEventListener("input", calcularImc));
["pa", "fc", "fr", "temp", "spo2", "dor"].forEach((id) =>
  $(id).addEventListener("input", avaliarVitais)
);
document.querySelectorAll(".chk").forEach((c) => c.addEventListener("change", atualizarChecklist));

$("btnImprimir").addEventListener("click", () => window.print());
$("btnNova").addEventListener("click", () => {
  if (confirm("Limpar o formulário e iniciar uma nova ficha?")) novaFicha();
});

/* ========= Início ========= */
$("dataHora").value = agoraLocal();
atualizarTudo();
renderFichas();