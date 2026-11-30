
const CHAVE = "taskflow_tarefas";

// Busca as tarefas salvas
export function carregarTarefas() {
  return JSON.parse(localStorage.getItem(CHAVE)) || [];
}

// Salva as tarefas
function salvarTarefas(tarefas) {
  localStorage.setItem(CHAVE, JSON.stringify(tarefas));
}

// Criar tarefa
export function criarTarefa(dados) {
  const tarefas = carregarTarefas();

  const novaTarefa = {
    id: crypto.randomUUID(),
    titulo: dados.titulo,
    descricao: dados.descricao,
    prioridade: dados.prioridade,
    data: dados.data,
    concluida: false,
    criadaEm: new Date().toISOString()
  };

  tarefas.unshift(novaTarefa);
  salvarTarefas(tarefas);
}

// Editar tarefa
export function editarTarefa(id, dados) {
  const tarefas = carregarTarefas();

  const atualizadas = tarefas.map(tarefa =>
    tarefa.id === id
      ? { ...tarefa, ...dados }
      : tarefa
  );

  salvarTarefas(atualizadas);
}

// Excluir tarefa
export function excluirTarefa(id) {
  const tarefas = carregarTarefas();

  const atualizadas = tarefas.filter(
    tarefa => tarefa.id !== id
  );

  salvarTarefas(atualizadas);
}

// Alternar conclusão
export function alternarTarefa(id) {
  const tarefas = carregarTarefas();

  const atualizadas = tarefas.map(tarefa =>
    tarefa.id === id
      ? { ...tarefa, concluida: !tarefa.concluida }
      : tarefa
  );

  salvarTarefas(atualizadas);
}
