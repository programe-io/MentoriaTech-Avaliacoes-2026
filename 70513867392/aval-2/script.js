"use strict";

/* ========= Configuração ========= */
const CHAVE = "rotina_estudos_tarefas";
const DIAS = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const PRIORIDADES = { 1: "Alta", 2: "Média", 3: "Baixa" };

/* ========= Estado ========= */
let tarefas = carregar();

if (tarefas.length === 0) {
  tarefas = [
    criar("Resolver lista de exercícios", "Matemática", "Segunda", 1, 60),
    criar("Ler capítulo 3", "História", "Terça", 2, 40),
    criar("Revisar resumo de JavaScript", "Programação", "Quarta", 2, 45),
  ];
  salvar();
}

/* ========= Elementos ========= */
const $ = (id) => document.getElementById(id);
const form = $("formTarefa");

/* ========= Utilidades ========= */
function carregar() {
  try {
    return JSON.parse(localStorage.getItem(CHAVE)) || [];
  } catch {
    return [];
  }
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

function criar(titulo, materia, dia, prioridade, duracao) {
  return {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    titulo,
    materia,
    dia,
    prioridade: Number(prioridade),
    duracao: Number(duracao),
    feita: false,
  };
}

function esc(texto) {
  const d = document.createElement("div");
  d.textContent = texto ?? "";
  return d.innerHTML;
}

function formatarTempo(min) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}min` : `${h}h`;
}

/* ========= Renderização ========= */
function render() {
  renderProgresso();

  const termo = $("busca").value.trim().toLowerCase();
  const dia = $("filtroDia").value;
  const status = $("filtroStatus").value;

  const filtradas = tarefas.filter((t) => {
    const bate =
      !termo ||
      t.titulo.toLowerCase().includes(termo) ||
      t.materia.toLowerCase().includes(termo);
    const okDia = !dia || t.dia === dia;
    const okStatus = !status || (status === "feita" ? t.feita : !t.feita);
    return bate && okDia && okStatus;
  });

  let html = "";
  DIAS.forEach((nomeDia) => {
    const doDia = filtradas
      .filter((t) => t.dia === nomeDia)
      .sort((a, b) => a.feita - b.feita || a.prioridade - b.prioridade);
    if (doDia.length === 0) return;

    const total = doDia.reduce((s, t) => s + t.duracao, 0);
    html += `
      <article class="dia">
        <div class="dia-titulo">
          <span>${nomeDia}</span>
          <small>${doDia.length} tarefa(s) • ${formatarTempo(total)}</small>
        </div>
        <ul>
          ${doDia
            .map(
              (t) => `
            <li class="tarefa p${t.prioridade} ${t.feita ? "feita" : ""}">
              <input type="checkbox" data-acao="alternar" data-id="${t.id}" ${t.feita ? "checked" : ""}
                     aria-label="Marcar como concluída">
              <div class="info">
                <strong>${esc(t.titulo)}</strong>
                <small>${esc(t.materia)} • ${formatarTempo(t.duracao)} • Prioridade ${PRIORIDADES[t.prioridade]}</small>
              </div>
              <button class="mini" data-acao="editar" data-id="${t.id}">Editar</button>
              <button class="mini perigo" data-acao="excluir" data-id="${t.id}">Excluir</button>
            </li>`
            )
            .join("")}
        </ul>
      </article>`;
  });

  $("quadro").innerHTML = html;
  $("vazio").hidden = filtradas.length > 0;
}

function renderProgresso() {
  const total = tarefas.length;
  const feitas = tarefas.filter((t) => t.feita).length;
  const plan = tarefas.reduce((s, t) => s + t.duracao, 0);
  const estudado = tarefas.filter((t) => t.feita).reduce((s, t) => s + t.duracao, 0);
  const pct = total ? Math.round((feitas / total) * 100) : 0;

  $("statTotal").textContent = total;
  $("statFeitas").textContent = feitas;
  $("statPlan").textContent = formatarTempo(plan);
  $("statEstudado").textContent = formatarTempo(estudado);
  $("barraFill").style.width = pct + "%";
  $("barraTexto").textContent = `${pct}% concluído`;
}

function preencherSelects() {
  $("tDia").innerHTML = DIAS.map((d) => `<option value="${d}">${d}</option>`).join("");
  $("filtroDia").innerHTML =
    '<option value="">Todos os dias</option>' +
    DIAS.map((d) => `<option value="${d}">${d}</option>`).join("");

  // sugere o dia de hoje no formulário
  const hoje = (new Date().getDay() + 6) % 7; // domingo(0) -> índice 6
  $("tDia").value = DIAS[hoje];
}

/* ========= Formulário ========= */
function limparForm() {
  form.reset();
  $("tId").value = "";
  $("tituloForm").textContent = "Nova tarefa";
  $("btnSalvar").textContent = "Adicionar";
  $("btnCancelar").hidden = true;
  $("erroForm").hidden = true;
  $("tDia").value = DIAS[(new Date().getDay() + 6) % 7];
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = $("tTitulo").value.trim();
  const materia = $("tMateria").value.trim();
  const duracao = parseInt($("tDuracao").value, 10);

  if (!titulo || !materia) {
    mostrarErro("Preencha a tarefa e a matéria.");
    return;
  }
  if (isNaN(duracao) || duracao < 5) {
    mostrarErro("A duração mínima é de 5 minutos.");
    return;
  }

  const id = $("tId").value;
  if (id) {
    const t = tarefas.find((x) => x.id === id);
    Object.assign(t, {
      titulo,
      materia,
      dia: $("tDia").value,
      prioridade: Number($("tPrioridade").value),
      duracao,
    });
  } else {
    tarefas.push(criar(titulo, materia, $("tDia").value, $("tPrioridade").value, duracao));
  }

  salvar();
  limparForm();
  render();
});

function mostrarErro(msg) {
  const el = $("erroForm");
  el.textContent = msg;
  el.hidden = false;
}

function editar(tarefa) {
  $("tId").value = tarefa.id;
  $("tTitulo").value = tarefa.titulo;
  $("tMateria").value = tarefa.materia;
  $("tDia").value = tarefa.dia;
  $("tPrioridade").value = tarefa.prioridade;
  $("tDuracao").value = tarefa.duracao;
  $("tituloForm").textContent = "Editar tarefa";
  $("btnSalvar").textContent = "Salvar alterações";
  $("btnCancelar").hidden = false;
  $("tTitulo").focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ========= Eventos ========= */
$("quadro").addEventListener("click", (e) => {
  const el = e.target.closest("[data-acao]");
  if (!el) return;
  const tarefa = tarefas.find((t) => t.id === el.dataset.id);
  if (!tarefa) return;

  if (el.dataset.acao === "alternar") {
    tarefa.feita = el.checked;
    salvar();
    render();
  } else if (el.dataset.acao === "editar") {
    editar(tarefa);
  } else if (el.dataset.acao === "excluir") {
    if (confirm(`Excluir a tarefa "${tarefa.titulo}"?`)) {
      tarefas = tarefas.filter((t) => t.id !== tarefa.id);
      salvar();
      render();
    }
  }
});

$("btnCancelar").addEventListener("click", limparForm);

$("btnLimpar").addEventListener("click", () => {
  const qtd = tarefas.filter((t) => t.feita).length;
  if (qtd === 0) return alert("Não há tarefas concluídas para limpar.");
  if (confirm(`Remover ${qtd} tarefa(s) concluída(s)?`)) {
    tarefas = tarefas.filter((t) => !t.feita);
    salvar();
    render();
  }
});

["busca", "filtroDia", "filtroStatus"].forEach((id) => {
  $(id).addEventListener(id === "busca" ? "input" : "change", render);
});

/* ========= Início ========= */
preencherSelects();
render();