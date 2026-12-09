const formTarefa = document.getElementById("form-tarefa");
const inputTarefa = document.getElementById("input-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");
const progressoEl = document.getElementById("progresso");
const botoesFiltro = document.querySelectorAll(".filtro");

let tarefas = [];
let filtroAtual = "todas";

function atualizarProgresso() {
  const total = tarefas.length;
  const concluidas = tarefas.filter((item) => item.concluida).length;
  progressoEl.textContent = `${concluidas} de ${total} concluídas`;
}

function renderizarTarefas() {
  listaTarefas.innerHTML = "";

  const filtradas = tarefas.filter((item) => {
    if (filtroAtual === "pendentes") return !item.concluida;
    if (filtroAtual === "concluidas") return item.concluida;
    return true;
  });

  filtradas.forEach((item) => {
    const li = document.createElement("li");
    li.className = item.concluida ? "item concluida" : "item";

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = item.concluida;

    checkbox.addEventListener("change", () => {
      item.concluida = checkbox.checked;
      renderizarTarefas();
      atualizarProgresso();
    });

    const texto = document.createElement("span");
    texto.textContent = item.titulo;

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.className = "btn-remover";
    btnRemover.textContent = "X";
    btnRemover.title = "Remover tarefa";

    btnRemover.addEventListener("click", () => {
      tarefas = tarefas.filter((t) => t.id !== item.id);
      renderizarTarefas();
      atualizarProgresso();
    });

    label.appendChild(checkbox);
    label.appendChild(texto);
    li.appendChild(label);
    li.appendChild(btnRemover);
    listaTarefas.appendChild(li);
  });

  atualizarProgresso();
}

formTarefa.addEventListener("submit", (event) => {
  event.preventDefault();
  const titulo = inputTarefa.value.trim();
  if (!titulo) return;

  tarefas.push({
    id: Date.now(),
    titulo,
    concluida: false
  });

  inputTarefa.value = "";
  renderizarTarefas();
});

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    botoesFiltro.forEach((b) => b.classList.remove("ativo"));
    botao.classList.add("ativo");
    filtroAtual = botao.dataset.filtro;
    renderizarTarefas();
  });
});

renderizarTarefas();