const form = document.getElementById("form-tarefa");
const input = document.getElementById("input-tarefa");
const lista = document.getElementById("lista-tarefas");
const contador = document.getElementById("contador");

let tarefas = [];

function atualizarContador() {
  const pendentes = tarefas.filter((t) => !t.concluida).length;
  contador.textContent =
    pendentes === 1 ? "1 tarefa pendente" : `${pendentes} tarefas pendentes`;
}

function renderizarTarefas() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.className = `tarefa ${tarefa.concluida ? "tarefa--concluida" : ""}`;

    const span = document.createElement("span");
    span.className = "tarefa__texto";
    span.textContent = tarefa.titulo;
    span.addEventListener("click", () => {
      tarefa.concluida = !tarefa.concluida;
      renderizarTarefas();
    });

    const btnRemover = document.createElement("button");
    btnRemover.className = "tarefa__remover";
    btnRemover.textContent = "✕";
    btnRemover.title = "Remover tarefa";
    btnRemover.addEventListener("click", () => {
      tarefas = tarefas.filter((item) => item.id !== tarefa.id);
      renderizarTarefas();
    });

    li.append(span, btnRemover);
    lista.appendChild(li);
  });

  atualizarContador();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = input.value.trim();
  if (!titulo) return;

  tarefas.push({
    id: Date.now(),
    titulo,
    concluida: false,
  });

  input.value = "";
  input.focus();
  renderizarTarefas();
});

renderizarTarefas();