const form = document.getElementById("form-tarefa");
const inputTitulo = document.getElementById("titulo-tarefa");
const lista = document.getElementById("lista-tarefas");
const mensagem = document.getElementById("mensagem");
const CHAVE = "lista-de-tarefas";

let tarefas = carregar();
let proximoId = tarefas.reduce((maior, t) => Math.max(maior, t.id), 0);

function carregar() {
  const salvo = localStorage.getItem(CHAVE);
  return salvo ? JSON.parse(salvo) : [];
}

function salvar() {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

function render() {
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    lista.innerHTML = '<li class="vazio">Nenhuma tarefa cadastrada.</li>';
    return;
  }

  tarefas.forEach(function (tarefa) {
    const li = document.createElement("li");
    li.dataset.id = tarefa.id;
    if (tarefa.concluida) li.classList.add("concluida");

    const texto = document.createElement("span");
    texto.textContent = tarefa.titulo;
    li.appendChild(texto);

    const btnConcluir = document.createElement("button");
    btnConcluir.textContent = tarefa.concluida ? "Retomar" : "Concluir";
    btnConcluir.dataset.acao = "concluir";
    li.appendChild(btnConcluir);

    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.dataset.acao = "editar";
    li.appendChild(btnEditar);

    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.className = "excluir";
    btnExcluir.dataset.acao = "excluir";
    li.appendChild(btnExcluir);

    lista.appendChild(li);
  });
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const titulo = inputTitulo.value.trim();
  if (!titulo) {
    mensagem.textContent = "Digite o título da tarefa.";
    return;
  }
  mensagem.textContent = "";

  tarefas.push({ id: ++proximoId, titulo: titulo, concluida: false });
  salvar();
  render();
  form.reset();
  inputTitulo.focus();
});

lista.addEventListener("click", function (event) {
  const botao = event.target.closest("button");
  if (!botao) return;

  const li = botao.closest("li");
  const id = Number(li.dataset.id);
  const tarefa = tarefas.find(function (t) { return t.id === id; });
  if (!tarefa) return;

  const acao = botao.dataset.acao;

  if (acao === "concluir") {
    tarefa.concluida = !tarefa.concluida;
  } else if (acao === "editar") {
    const novoTitulo = prompt("Editar tarefa:", tarefa.titulo);
    if (novoTitulo === null) return;
    if (!novoTitulo.trim()) {
      mensagem.textContent = "O título não pode ficar vazio.";
      return;
    }
    tarefa.titulo = novoTitulo.trim();
  } else if (acao === "excluir") {
    tarefas = tarefas.filter(function (t) { return t.id !== id; });
  }

  salvar();
  render();
});

render();