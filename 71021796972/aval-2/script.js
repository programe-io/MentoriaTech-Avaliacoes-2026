const CHAVE_TAREFAS = "gerenciador_tarefas_v1";

let tarefas = JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];
let filtroAtual = "todas";

const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const contadorEl = document.getElementById("contador");
const botoesFiltro = document.querySelectorAll(".filtro");

function salvar() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function obterTarefasFiltradas() {
  if (filtroAtual === "pendentes") return tarefas.filter((t) => !t.concluida);
  if (filtroAtual === "concluidas") return tarefas.filter((t) => t.concluida);
  return tarefas;
}

function renderizar() {
  salvar();

  const pendentes = tarefas.filter((t) => !t.concluida).length;
  contadorEl.textContent = `${pendentes} pendente${pendentes === 1 ? "" : "s"}`;

  const visiveis = obterTarefasFiltradas();
  listaTarefas.innerHTML = "";

  if (visiveis.length === 0) {
    listaTarefas.innerHTML = `<li class="vazio">Nenhuma tarefa por aqui.</li>`;
    return;
  }

  visiveis.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = `tarefa ${tarefa.concluida ? "concluida" : ""}`;
    li.dataset.id = String(tarefa.id);

    const span = document.createElement("span");
    span.className = "tarefa-titulo";
    span.textContent = tarefa.titulo;

    const acoes = document.createElement("div");
    acoes.className = "acoes";

    const btnStatus = document.createElement("button");
    btnStatus.type = "button";
    btnStatus.className = "btn-acao";
    btnStatus.dataset.acao = "alternar";
    btnStatus.textContent = tarefa.concluida ? "Retomar" : "Concluir";

    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.className = "btn-acao";
    btnEditar.dataset.acao = "editar";
    btnEditar.textContent = "Editar";

    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.className = "btn-excluir";
    btnExcluir.dataset.acao = "excluir";
    btnExcluir.textContent = "Excluir";

    acoes.append(btnStatus, btnEditar, btnExcluir);
    li.append(span, acoes);
    listaTarefas.appendChild(li);
  });
}

formTarefa.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = inputTarefa.value.trim();
  if (!titulo) return;

  tarefas.push({
    id: Date.now(),
    titulo,
    concluida: false,
  });

  inputTarefa.value = "";
  inputTarefa.focus();
  renderizar();
});

listaTarefas.addEventListener("click", (e) => {
  const botao = e.target.closest("button[data-acao]");
  const li = e.target.closest("li[data-id]");
  if (!botao || !li) return;

  const id = Number(li.dataset.id);
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa) return;

  const acao = botao.dataset.acao;

  if (acao === "alternar") {
    tarefa.concluida = !tarefa.concluida;
  } else if (acao === "editar") {
    const novoTitulo = prompt("Editar tarefa:", tarefa.titulo);
    if (novoTitulo === null) return;
    const limpo = novoTitulo.trim();
    if (!limpo) return;
    tarefa.titulo = limpo;
  } else if (acao === "excluir") {
    tarefas = tarefas.filter((t) => t.id !== id);
  }

  renderizar();
});

botoesFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    filtroAtual = btn.dataset.filtro;
    botoesFiltro.forEach((b) => b.classList.toggle("ativo", b === btn));
    renderizar();
  });
});

renderizar();