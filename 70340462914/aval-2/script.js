const tarefas = [];
let proximoCodigo = 1;

const form = document.querySelector("#formTarefa");
const titulo = document.querySelector("#titulo");
const prioridade = document.querySelector("#prioridade");
const lista = document.querySelector("#lista");

form.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const texto = titulo.value.trim();
  const nivel = Number(prioridade.value);

  if (texto.length < 5) {
    alert("O título deve possuir pelo menos 5 caracteres.");
    return;
  }

  if (nivel < 1 || nivel > 3) {
    alert("A prioridade deve estar entre 1 e 3.");
    return;
  }

  tarefas.push({
    codigo: proximoCodigo++,
    titulo: texto,
    prioridade: nivel,
    concluida: false
  });

  form.reset();
  listarTarefas();
});

function listarTarefas() {
  lista.innerHTML = "";

  if (tarefas.length === 0) {
    lista.innerHTML = "<p>Nenhuma tarefa cadastrada.</p>";
    return;
  }

  tarefas.forEach(tarefa => {
    const item = document.createElement("div");
    item.className = `tarefa ${tarefa.concluida ? "concluida" : ""}`;

    item.innerHTML = `
      <strong>#${tarefa.codigo} - ${tarefa.titulo}</strong>
      <p>Prioridade: ${tarefa.prioridade} |
      Status: ${tarefa.concluida ? "Concluída" : "Pendente"}</p>
      <button onclick="concluirTarefa(${tarefa.codigo})">
        ${tarefa.concluida ? "Reabrir" : "Concluir"}
      </button>
      <button onclick="alterarPrioridade(${tarefa.codigo})">
        Alterar prioridade
      </button>
    `;

    lista.appendChild(item);
  });
}

function concluirTarefa(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  tarefa.concluida = !tarefa.concluida;
  listarTarefas();
}

function alterarPrioridade(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  const novaPrioridade = Number(prompt("Digite a nova prioridade: 1, 2 ou 3"));

  if (novaPrioridade < 1 || novaPrioridade > 3 || isNaN(novaPrioridade)) {
    alert("A prioridade deve ser 1, 2 ou 3.");
    return;
  }

  tarefa.prioridade = novaPrioridade;
  listarTarefas();
}

listarTarefas();
