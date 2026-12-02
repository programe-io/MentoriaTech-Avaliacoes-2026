const CHAVE = "gerenciadorTarefas";

let tarefas = JSON.parse(localStorage.getItem(CHAVE)) || [];
let filtroAtual = "todas";
let editandoId = null;

// Elementos
const form = document.getElementById("formTarefa");
const campoTitulo = document.getElementById("titulo");
const campoPrioridade = document.getElementById("prioridade");
const campoData = document.getElementById("data");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");
const btnLimpar = document.getElementById("btnLimpar");
const lista = document.getElementById("listaTarefas");
const vazio = document.getElementById("vazio");
const contador = document.getElementById("contador");
const botoesFiltro = document.querySelectorAll(".filtro");

// Utilitários
function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

function formatarData(dataISO) {
  if (!dataISO) return "Sem data";
  const [ano, mes, dia] = dataISO.split("-");
  return `${dia}/${mes}/${ano}`;
}

function hojeISO() {
  const d = new Date();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

const nomesPrioridade = { baixa: "Baixa", media: "Média", alta: "Alta" };

// Renderização
function renderizar() {
  let visiveis = tarefas;

  if (filtroAtual === "pendentes") {
    visiveis = tarefas.filter(t => !t.concluida);
  } else if (filtroAtual === "concluidas") {
    visiveis = tarefas.filter(t => t.concluida);
  }

  lista.innerHTML = "";
  vazio.hidden = visiveis.length > 0;

  visiveis.forEach(t => {
    const li = document.createElement("li");
    li.className = t.prioridade + (t.concluida ? " concluida" : "");

    const atrasada = !t.concluida && t.data && t.data < hojeISO();

    // Checkbox
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = t.concluida;
    check.addEventListener("change", () => alternar(t.id));

    // Informações (textContent evita injeção de HTML)
    const info = document.createElement("div");
    info.className = "info";

    const titulo = document.createElement("span");
    titulo.className = "titulo";
    titulo.textContent = t.titulo;

    const meta = document.createElement("span");
    meta.className = "meta" + (atrasada ? " atrasada" : "");
    meta.textContent =
      `Prioridade ${nomesPrioridade[t.prioridade]} • ${formatarData(t.data)}` +
      (atrasada ? " • Atrasada" : "");

    info.append(titulo, meta);

    // Ações
    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const btnEditar = document.createElement("button");
    btnEditar.className = "btn-editar";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => editar(t.id));

    const btnExcluir = document.createElement("button");
    btnExcluir.className = "btn-excluir";
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", () => excluir(t.id));

    acoes.append(btnEditar, btnExcluir);

    li.append(check, info, acoes);
    lista.appendChild(li);
  });

  const pendentes = tarefas.filter(t => !t.concluida).length;
  contador.textContent =
    pendentes === 1 ? "1 tarefa pendente" : `${pendentes} tarefas pendentes`;
}

// Adicionar / salvar edição
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const titulo = campoTitulo.value.trim();
  if (!titulo) return;

  if (editandoId) {
    const t = tarefas.find(item => item.id === editandoId);
    t.titulo = titulo;
    t.prioridade = campoPrioridade.value;
    t.data = campoData.value;
  } else {
    tarefas.push({
      id: Date.now(),
      titulo: titulo,
      prioridade: campoPrioridade.value,
      data: campoData.value,
      concluida: false
    });
  }

  salvar();
  cancelarEdicao();
  renderizar();
});

// Concluir / reabrir
function alternar(id) {
  const t = tarefas.find(item => item.id === id);
  t.concluida = !t.concluida;
  salvar();
  renderizar();
}

// Editar
function editar(id) {
  const t = tarefas.find(item => item.id === id);
  editandoId = id;
  campoTitulo.value = t.titulo;
  campoPrioridade.value = t.prioridade;
  campoData.value = t.data;

  btnSalvar.textContent = "Salvar";
  btnCancelar.hidden = false;
  campoTitulo.focus();
}

function cancelarEdicao() {
  editandoId = null;
  form.reset();
  campoPrioridade.value = "media";
  btnSalvar.textContent = "Adicionar";
  btnCancelar.hidden = true;
}

btnCancelar.addEventListener("click", cancelarEdicao);

// Excluir
function excluir(id) {
  if (!confirm("Deseja excluir esta tarefa?")) return;
  tarefas = tarefas.filter(t => t.id !== id);
  if (editandoId === id) cancelarEdicao();
  salvar();
  renderizar();
}

// Limpar concluídas
btnLimpar.addEventListener("click", function () {
  const total = tarefas.filter(t => t.concluida).length;
  if (total === 0) {
    alert("Não há tarefas concluídas para limpar.");
    return;
  }
  if (!confirm(`Remover ${total} tarefa(s) concluída(s)?`)) return;
  tarefas = tarefas.filter(t => !t.concluida);
  salvar();
  renderizar();
});

// Filtros
botoesFiltro.forEach(botao => {
  botao.addEventListener("click", function () {
    filtroAtual = botao.dataset.filtro;
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    renderizar();
  });
});

// Início
renderizar();