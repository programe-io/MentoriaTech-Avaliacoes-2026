let tarefas = [];
let proximoCodigo = 1;

function cadastrar() {
  const inputTitulo = document.getElementById("titulo");
  const selectPrioridade = document.getElementById("prioridade");
  const msg = document.getElementById("mensagem");

  const titulo = inputTitulo.value.trim();
  const prioridade = parseInt(selectPrioridade.value);

  // Regra 1: Título mínimo de 5 caracteres
  if (titulo.length < 5) {
    msg.textContent = "⚠️ O título deve ter no mínimo 5 caracteres.";
    inputTitulo.focus();
    return;
  }

  // Regra 2: Prioridade entre 1 e 3
  if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
    msg.textContent = "⚠️ A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).";
    return;
  }

  msg.textContent = "";

  tarefas.push({
    codigo: proximoCodigo++,
    titulo: titulo,
    prioridade: prioridade,
    concluida: false
  });

  inputTitulo.value = "";
  inputTitulo.focus();
  listar();
}

function listar() {
  const ul = document.getElementById("listaTarefas");
  const contador = document.getElementById("contador");
  ul.innerHTML = "";

  contador.textContent = `${tarefas.length} ${tarefas.length === 1 ? 'tarefa' : 'tarefas'}`;

  if (tarefas.length === 0) {
    ul.innerHTML = `<li class="vazio">Nenhuma tarefa cadastrada ainda. Adicione uma acima!</li>`;
    return;
  }

  tarefas.forEach(t => {
    const li = document.createElement("li");
    li.className = `task-item ${t.concluida ? "concluida" : ""}`;

    li.innerHTML = `
      <div class="task-info">
        <span class="task-code">#${String(t.codigo).padStart(2, '0')}</span>
        <span class="task-title">${t.titulo}</span>
      </div>

      <div class="task-actions">
        <select 
          class="select-prio prio-${t.prioridade}" 
          onchange="alterarPrioridade(${t.codigo}, this.value)"
          title="Alterar prioridade"
        >
          <option value="1" ${t.prioridade === 1 ? "selected" : ""}>1 - Alta</option>
          <option value="2" ${t.prioridade === 2 ? "selected" : ""}>2 - Média</option>
          <option value="3" ${t.prioridade === 3 ? "selected" : ""}>3 - Baixa</option>
        </select>

        <button class="btn-check" onclick="marcarConcluida(${t.codigo})">
          ${t.concluida ? "✓ Concluída" : "Concluir"}
        </button>
      </div>
    `;

    ul.appendChild(li);
  });
}

function marcarConcluida(codigo) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida; // Permite marcar/desmarcar
    listar();
  }
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = tarefas.find(t => t.codigo === codigo);
  const prioNum = parseInt(novaPrioridade);

  if (tarefa && prioNum >= 1 && prioNum <= 3) {
    tarefa.prioridade = prioNum;
    listar();
  }
}

// Permite cadastrar apertando Enter no campo de texto
document.getElementById("titulo").addEventListener("keypress", function(e) {
  if (e.key === "Enter") cadastrar();
});

// Inicializa a lista vazia na tela
listar();