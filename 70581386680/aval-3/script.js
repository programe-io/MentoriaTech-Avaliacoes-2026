let tarefas = [];
let geradorDeCodigo = 0;

function validarDadosDaTarefa(titulo, prioridade) {
  if (typeof titulo !== "string" || titulo.trim().length < 5) {
    throw new Error("O título deve ter no mínimo 5 caracteres.");
  }

  if (!Number.isInteger(prioridade) || prioridade < 1 || prioridade > 3) {
    throw new Error("A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).");
  }
}

function buscarTarefa(codigo) {
  return tarefas.find((tarefa) => tarefa.codigo === codigo);
}

function cadastrarTarefa() {
  try {
    const titulo = (prompt("Digite o título da tarefa (mínimo 5 caracteres):") || "").trim();
    const prioridade = Number(prompt("Digite a prioridade (1 = alta, 2 = média, 3 = baixa):"));

    validarDadosDaTarefa(titulo, prioridade);

    const novaTarefa = {
      codigo: ++geradorDeCodigo,
      titulo,
      prioridade,
      concluida: false,
    };

    tarefas.push(novaTarefa);
    alert(`Tarefa #${novaTarefa.codigo} cadastrada com sucesso!`);
  } catch (erro) {
    alert(`Erro ao cadastrar tarefa: ${erro.message}`);
  }
}

function formatarPrioridade(prioridade) {
  if (prioridade === 1) return "1 (Alta)";
  if (prioridade === 2) return "2 (Média)";
  return "3 (Baixa)";
}

function listarTarefas() {
  if (tarefas.length === 0) {
    alert("Nenhuma tarefa cadastrada.");
    return;
  }

  const lista = tarefas
    .map((tarefa) => {
      const status = tarefa.concluida ? "Concluída" : "Pendente";
      return `#${tarefa.codigo} | ${tarefa.titulo} | Prioridade: ${formatarPrioridade(tarefa.prioridade)} | Status: ${status}`;
    })
    .join("\n");

  console.table(tarefas);
  alert(lista);
}

function concluirTarefa() {
  const codigo = Number(prompt("Digite o código da tarefa para marcar como concluída:"));
  const tarefa = buscarTarefa(codigo);

  if (!tarefa) {
    alert("Tarefa não encontrada.");
    return;
  }

  tarefa.concluida = true;
  alert(`Tarefa #${tarefa.codigo} marcada como concluída!`);
}

function alterarPrioridade() {
  try {
    const codigo = Number(prompt("Digite o código da tarefa para alterar a prioridade:"));
    const tarefa = buscarTarefa(codigo);

    if (!tarefa) {
      alert("Tarefa não encontrada.");
      return;
    }

    const novaPrioridade = Number(prompt("Digite a nova prioridade (1 = alta, 2 = média, 3 = baixa):"));

    validarDadosDaTarefa(tarefa.titulo, novaPrioridade);

    tarefa.prioridade = novaPrioridade;
    alert(`Prioridade da tarefa #${tarefa.codigo} atualizada para ${formatarPrioridade(tarefa.prioridade)}.`);
  } catch (erro) {
    alert(`Erro ao alterar prioridade: ${erro.message}`);
  }
}

function iniciarSistema() {
  let opcao;

  do {
    opcao = prompt(
      "=== GERENCIADOR DE TAREFAS ===\n" +
        "1 - Cadastrar nova tarefa\n" +
        "2 - Listar tarefas cadastradas\n" +
        "3 - Marcar tarefa como concluída\n" +
        "4 - Alterar prioridade de uma tarefa\n" +
        "0 - Sair\n\n" +
        "Escolha uma opção:"
    );

    if (opcao === null) break;

    switch (opcao.trim()) {
      case "1":
        cadastrarTarefa();
        break;
      case "2":
        listarTarefas();
        break;
      case "3":
        concluirTarefa();
        break;
      case "4":
        alterarPrioridade();
        break;
      case "0":
        alert("Saindo do sistema...");
        break;
      default:
        alert("Opção inválida.");
    }
  } while (opcao.trim() !== "0");
}

iniciarSistema();