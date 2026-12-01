const formTarefa = document.querySelector("#form-tarefa");
const inputTitulo = document.querySelector("#input-titulo");
const selectPrioridade = document.querySelector("#select-prioridade");
const erroTarefa = document.querySelector("#erro-tarefa");
const listaTarefasEl = document.querySelector("#lista-tarefas");
const botoesFiltro = document.querySelectorAll(".btn-filtro");
const contadorTotalEl = document.querySelector("#contador-total");
const contadorConcluidasEl = document.querySelector("#contador-concluidas");

let tarefas = [];
let filtroAtual = "todas";
let proximoId = 1;

function mostrarErro(mensagem) {
  erroTarefa.textContent = mensagem;
  erroTarefa.hidden = false;
}

function esconderErro() {
  erroTarefa.textContent = "";
  erroTarefa.hidden = true;
}

function obterRotuloPrioridade(prioridade) {
  switch (prioridade) {
    case "alta":
      return { texto: "Alta", classe: "prioridade-alta" };
    case "media":
      return { texto: "Média", classe: "prioridade-media" };
    default:
      return { texto: "Baixa", classe: "prioridade-baixa" };
  }
}

function filtrarTarefas() {
  const filtradas = [];

  for (let i = 0; i < tarefas.length; i++) {
    const tarefa = tarefas[i];
    if (filtroAtual === "pendentes" && !tarefa.concluida) {
      filtradas.push(tarefa);
    } else if (filtroAtual === "concluidas" && tarefa.concluida) {
      filtradas.push(tarefa);
    } else if (filtroAtual === "todas") {
      filtradas.push(tarefa);
    }
  }

  return filtradas;
}

function atualizarContadores() {
  let concluidas = 0;

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].concluida) {
      concluidas++;
    }
  }

  contadorTotalEl.textContent = String(tarefas.length);
  contadorConcluidasEl.textContent = String(concluidas);
}

function renderizar() {
  atualizarContadores();
  listaTarefasEl.innerHTML = "";

  const visiveis = filtrarTarefas();

  if (visiveis.length === 0) {
    const li = document.createElement("li");
    li.className = "vazio";
    li.textContent = "Nenhuma tarefa encontrada para este filtro.";
    listaTarefasEl.appendChild(li);
    return;
  }

  for (let i = 0; i < visiveis.length; i++) {
    const tarefa = visiveis[i];
    const infoPrioridade = obterRotuloPrioridade(tarefa.prioridade);

    const li = document.createElement("li");
    li.className = tarefa.concluida ? "item-tarefa concluida" : "item-tarefa";
    li.dataset.id = String(tarefa.id);

    const infoDiv = document.createElement("div");
    infoDiv.className = "info-tarefa";

    const badge = document.createElement("span");
    badge.className = `badge ${infoPrioridade.classe}`;
    badge.textContent = infoPrioridade.texto;

    const spanTitulo = document.createElement("span");
    spanTitulo.className = "titulo-tarefa";
    spanTitulo.textContent = tarefa.titulo;

    infoDiv.append(badge, spanTitulo);

    const acoesDiv = document.createElement("div");
    acoesDiv.className = "acoes-tarefa";

    const btnAlternar = document.createElement("button");
    btnAlternar.type = "button";
    btnAlternar.className = "btn-pequeno btn-alternar";
    btnAlternar.dataset.acao = "alternar";
    btnAlternar.textContent = tarefa.concluida ? "Reabrir" : "Concluir";

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-pequeno btn-remover";
    btnRemover.dataset.acao = "remover";
    btnRemover.textContent = "Excluir";

    acoesDiv.append(btnAlternar, btnRemover);
    li.append(infoDiv, acoesDiv);
    listaTarefasEl.appendChild(li);
  }
}

formTarefa.addEventListener("submit", (event) => {
  event.preventDefault();
  esconderErro();

  const titulo = inputTitulo.value.trim();
  const prioridade = selectPrioridade.value;

  if (titulo === "") {
    mostrarErro("Digite o título da tarefa antes de adicionar.");
    inputTitulo.focus();
    return;
  }

  const novaTarefa = {
    id: proximoId++,
    titulo,
    prioridade,
    concluida: false,
  };

  tarefas.push(novaTarefa);
  renderizar();

  formTarefa.reset();
  selectPrioridade.value = "media";
  inputTitulo.focus();
});

for (let i = 0; i < botoesFiltro.length; i++) {
  botoesFiltro[i].addEventListener("click", () => {
    filtroAtual = botoesFiltro[i].dataset.filtro;

    for (let j = 0; j < botoesFiltro.length; j++) {
      botoesFiltro[j].classList.toggle("ativo", botoesFiltro[j] === botoesFiltro[i]);
    }

    renderizar();
  });
}

listaTarefasEl.addEventListener("click", (event) => {
  const botao = event.target.closest("button[data-acao]");
  if (!botao) return;

  const item = botao.closest("li[data-id]");
  if (!item) return;

  const id = Number(item.dataset.id);
  const acao = botao.dataset.acao;

  if (acao === "alternar") {
    for (let i = 0; i < tarefas.length; i++) {
      if (tarefas[i].id === id) {
        tarefas[i].concluida = !tarefas[i].concluida;
        break;
      }
    }
  } else if (acao === "remover") {
    const novaLista = [];
    for (let i = 0; i < tarefas.length; i++) {
      if (tarefas[i].id !== id) {
        novaLista.push(tarefas[i]);
      }
    }
    tarefas = novaLista;
  }

  renderizar();
});

renderizar();