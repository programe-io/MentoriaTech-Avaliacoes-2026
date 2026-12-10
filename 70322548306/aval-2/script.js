let tarefas = [
  { codigo: "T01", titulo: "Estudar lógica de programação", prioridade: 1, concluida: false },
  { codigo: "T02", titulo: "Revisar código do projeto", prioridade: 2, concluida: true }
];

const formTarefa = document.getElementById("formTarefa");
const tabelaTarefas = document.getElementById("tabelaTarefas");

function formatarPrioridade(nivel) {
  if (nivel === 1) return `<span class="badge-alta">1 - Alta</span>`;
  if (nivel === 2) return `<span class="badge-media">2 - Média</span>`;
  return `<span class="badge-baixa">3 - Baixa</span>`;
}

// 1. Listar as tarefas cadastradas
function renderizarTarefas() {
  tabelaTarefas.innerHTML = "";

  if (tarefas.length === 0) {
    tabelaTarefas.innerHTML = `<tr><td colspan="5" class="mensagem-vazia">Nenhuma tarefa cadastrada.</td></tr>`;
    return;
  }

  tarefas.forEach((tarefa, index) => {
    const tr = document.createElement("tr");
    const classeTexto = tarefa.concluida ? "concluida" : "";
    const statusTexto = tarefa.concluida ? "Concluída" : "Pendente";

    tr.innerHTML = `
      <td class="${classeTexto}"><strong>${tarefa.codigo}</strong></td>
      <td class="${classeTexto}">${tarefa.titulo}</td>
      <td>${formatarPrioridade(tarefa.prioridade)}</td>
      <td>${statusTexto}</td>
      <td>
        ${!tarefa.concluida ? `<button class="btn-acao btn-concluir" onclick="concluirTarefa(${index})">Concluir</button>` : ""}
        <button class="btn-acao btn-prioridade" onclick="alterarPrioridade(${index})">Alterar Prioridade</button>
      </td>
    `;

    tabelaTarefas.appendChild(tr);
  });
}

// 2. Cadastrar uma nova tarefa com validações
formTarefa.addEventListener("submit", function(event) {
  event.preventDefault();

  const codigo = document.getElementById("codigo").value.trim();
  const titulo = document.getElementById("titulo").value.trim();
  const prioridade = Number(document.getElementById("prioridade").value);

  // Validação: título com no mínimo 5 caracteres
  if (titulo.length < 5) {
    alert("Erro: O título da tarefa deve ter no mínimo 5 caracteres!");
    return;
  }

  // Validação: prioridade entre 1 e 3
  if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
    alert("Erro: A prioridade deve ser um número inteiro entre 1 (alta) e 3 (baixa)!");
    return;
  }

  // Validação: código duplicado
  const codigoExiste = tarefas.some(t => t.codigo.toLowerCase() === codigo.toLowerCase());
  if (codigoExiste) {
    alert("Erro: Já existe uma tarefa com esse código!");
    return;
  }

  tarefas.push({
    codigo,
    titulo,
    prioridade,
    concluida: false
  });

  formTarefa.reset();
  renderizarTarefas();
});

// 3. Marcar uma tarefa como concluída
function concluirTarefa(index) {
  tarefas[index].concluida = true;
  renderizarTarefas();
}

// 4. Alterar a prioridade de uma tarefa com validação
function alterarPrioridade(index) {
  const tarefa = tarefas[index];
  const entrada = prompt(`Nova prioridade para "${tarefa.titulo}" (1 = Alta, 2 = Média, 3 = Baixa):`);

  if (entrada !== null && entrada.trim() !== "") {
    const novaPrioridade = Number(entrada);

    if (Number.isInteger(novaPrioridade) && novaPrioridade >= 1 && novaPrioridade <= 3) {
      tarefas[index].prioridade = novaPrioridade;
      renderizarTarefas();
    } else {
      alert("Erro: Prioridade inválida! Digite apenas 1, 2 ou 3.");
    }
  }
}

renderizarTarefas();
