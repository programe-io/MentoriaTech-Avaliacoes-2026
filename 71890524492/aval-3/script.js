const CHAVE_TAREFAS = "minhas_tarefas_v1";

const tarefasIniciais = [
  { id: 1, titulo: "Estudar JavaScript", concluida: false },
  { id: 2, titulo: "Revisar HTML e CSS", concluida: true }
];

const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const inputBusca = document.getElementById("input-busca");
const filtroStatus = document.getElementById("filtro-status");
const listaTarefas = document.getElementById("lista-tarefas");

function carregarTarefas() {
  const texto = localStorage.getItem(CHAVE_TAREFAS);

  if (texto === null) {
    return tarefasIniciais; // primeira visita
  }

  return JSON.parse(texto); // já existe algo salvo
}

let tarefas = carregarTarefas();

function salvarTarefas() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}

function criarBotao(texto, acao) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.classList.add("btn-acao");
  botao.dataset.acao = acao;
  botao.textContent = texto;
  return botao;
}

function filtrarPorStatus(lista) {
  const status = filtroStatus.value;
  if (status === "pendentes") return lista.filter((t) => !t.concluida);
  if (status === "concluidas") return lista.filter((t) => t.concluida);
  return lista;
}

function filtrarPorBusca(lista) {
  const termo = inputBusca.value.toLowerCase().trim();
  if (!termo) return lista;
  return lista.filter((t) => t.titulo.toLowerCase().includes(termo));
}

function render() {
  listaTarefas.innerHTML = "";

  let lista = filtrarPorStatus(tarefas);
  lista = filtrarPorBusca(lista);

  lista.forEach((tarefa) => {
    const li = document.createElement("li");
    if (tarefa.concluida) li.classList.add("concluida");

    const span = document.createElement("span");
    span.textContent = tarefa.titulo;

    const divAcoes = document.createElement("div");
    divAcoes.classList.add("acoes");

    const btnConcluir = criarBotao(tarefa.concluida ? "Desfazer" : "Concluir", "concluir");
    const btnExcluir = criarBotao("Excluir", "excluir");

    divAcoes.append(btnConcluir, btnExcluir);
    li.append(span, divAcoes);

    li.addEventListener("click", (e) => {
      const acao = e.target.dataset.acao;
      if (acao === "concluir") {
        tarefa.concluida = !tarefa.concluida;
        salvarTarefas();
        render();
      } else if (acao === "excluir") {
        tarefas = tarefas.filter((t) => t.id !== tarefa.id);
        salvarTarefas();
        render();
      }
    });

    listaTarefas.appendChild(li);
  });
}

formTarefa.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = inputTarefa.value.trim();
  if (!titulo) return;

  tarefas.push({ id: Date.now(), titulo, concluida: false });
  inputTarefa.value = "";
  salvarTarefas();
  render();
});

inputBusca.addEventListener("input", render);
filtroStatus.addEventListener("change", render);

render();
