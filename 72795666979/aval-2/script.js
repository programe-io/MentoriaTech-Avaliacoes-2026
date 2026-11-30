const tarefas = [];
let proximoCodigo = 1;

function validarTitulo(titulo) {
  return typeof titulo === "string" && titulo.trim().length >= 5;
}

function validarPrioridade(prioridade) {
  return Number.isInteger(prioridade) && prioridade >= 1 && prioridade <= 3;
}

function cadastrarTarefa() {
  const inputTitulo = document.getElementById("titulo");
  const selectPrioridade = document.getElementById("prioridade");
  const msgErro = document.getElementById("mensagemErro");

  const titulo = inputTitulo.value;
  const prioridade = Number(selectPrioridade.value);

  msgErro.textContent = "";

  if (!validarTitulo(titulo)) {
    msgErro.textContent = "Erro: O título deve ter no mínimo 5 caracteres.";
    return;
  }

  if (!validarPrioridade(prioridade)) {
    msgErro.textContent = "Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).";
    return;
  }

  tarefas.push({
    codigo: proximoCodigo++,
    titulo: titulo.trim(),
    prioridade: prioridade,
    concluida: false
  });

  inputTitulo.value = "";
  selectPrioridade.value = "1";
  listarTarefas();
}

function listarTarefas() {
  const tbody = document.getElementById("listaTarefas");

  if (tarefas.length === 0) {
    tbody.innerHTML = '<tr><td colspan="5" class="vazio">Nenhuma tarefa cadastrada.</td></tr>';
    return;
  }

  tbody.innerHTML = "";

  for (const tarefa of tarefas) {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>#${tarefa.codigo}</td>
      <td class="${tarefa.concluida ? 'concluida' : ''}">${tarefa.titulo}</td>
      <td>
        <select onchange="alterarPrioridade(${tarefa.codigo}, Number(this.value))">
          <option value="1" ${tarefa.prioridade === 1 ? 'selected' : ''}>1 - Alta</option>
          <option value="2" ${tarefa.prioridade === 2 ? 'selected' : ''}>2 - Média</option>
          <option value="3" ${tarefa.prioridade === 3 ? 'selected' : ''}>3 - Baixa</option>
        </select>
      </td>
      <td>
        <span class="badge ${tarefa.concluida ? 'status-concluida' : 'status-pendente'}">
          ${tarefa.concluida ? 'Concluída' : 'Pendente'}
        </span>
      </td>
      <td>
        <button class="btn-concluir" onclick="marcarComoConcluida(${tarefa.codigo})" ${tarefa.concluida ? 'disabled' : ''}>
          Concluir
        </button>
      </td>
    `;

    tbody.appendChild(tr);
  }
}

function marcarComoConcluida(codigo) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);
  if (tarefa) {
    tarefa.concluida = true;
    listarTarefas();
  }
}

function alterarPrioridade(codigo, novaPrioridade) {
  const tarefa = tarefas.find((item) => item.codigo === codigo);
  if (tarefa && validarPrioridade(novaPrioridade)) {
    tarefa.prioridade = novaPrioridade;
    listarTarefas();
  }
}
