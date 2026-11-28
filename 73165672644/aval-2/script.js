let tarefas = [];

// Função auxiliar para mostrar o texto da prioridade
function formatarPrioridade(nivel) {
  if (nivel === 1) return '1 (Alta)';
  if (nivel === 2) return '2 (Média)';
  if (nivel === 3) return '3 (Baixa)';
  return nivel;
}

// 1. CADASTRAR UMA NOVA TAREFA (com validações)
const form = document.getElementById('form-tarefa');

form.addEventListener('submit', function(evento) {
  evento.preventDefault();

  const codigo = document.getElementById('codigo').value.trim();
  const titulo = document.getElementById('titulo').value.trim();
  const prioridade = parseInt(document.getElementById('prioridade').value);

  // Regra 1: Título com no mínimo 5 caracteres
  if (titulo.length < 5) {
    alert('O título deve ter no mínimo 5 caracteres!');
    return;
  }

  // Regra 2: Prioridade entre 1 e 3
  if (isNaN(prioridade) || prioridade < 1 || prioridade > 3) {
    alert('A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)!');
    return;
  }

  // Verifica se código já existe
  if (tarefas.some(t => t.codigo === codigo)) {
    alert('Já existe uma tarefa cadastrada com esse código!');
    return;
  }

  // Adiciona com status inicial "Pendente"
  tarefas.push({
    codigo,
    titulo,
    prioridade,
    concluida: false
  });

  form.reset();
  listarTarefas();
});

// 2. LISTAR AS TAREFAS CADASTRADAS
function listarTarefas() {
  const tabela = document.getElementById('lista-tarefas');
  tabela.innerHTML = '';

  tarefas.forEach(tarefa => {
    const linha = document.createElement('tr');
    const statusTexto = tarefa.concluida ? 'Concluída' : 'Pendente';
    const statusClasse = tarefa.concluida ? 'status-concluida' : 'status-pendente';

    linha.innerHTML = `
      <td>${tarefa.codigo}</td>
      <td>${tarefa.titulo}</td>
      <td>${formatarPrioridade(tarefa.prioridade)}</td>
      <td class="${statusClasse}">${statusTexto}</td>
    `;
    tabela.appendChild(linha);
  });
}

// 3. MARCAR UMA TAREFA COMO CONCLUÍDA
function concluirTarefa() {
  const codigoBusca = document.getElementById('codigo-concluir').value.trim();
  const tarefa = tarefas.find(t => t.codigo === codigoBusca);

  if (!tarefa) {
    alert('Tarefa não encontrada!');
    return;
  }

  tarefa.concluida = true;
  document.getElementById('codigo-concluir').value = '';
  listarTarefas();
}

// 4. ALTERAR A PRIORIDADE DE UMA TAREFA
function alterarPrioridade() {
  const codigoBusca = document.getElementById('codigo-prioridade').value.trim();
  const novaPrioridade = parseInt(document.getElementById('nova-prioridade').value);

  const tarefa = tarefas.find(t => t.codigo === codigoBusca);

  if (!tarefa) {
    alert('Tarefa não encontrada!');
    return;
  }

  // Validação da prioridade entre 1 e 3
  if (isNaN(novaPrioridade) || novaPrioridade < 1 || novaPrioridade > 3) {
    alert('A prioridade deve ser um valor entre 1 (alta) e 3 (baixa)!');
    return;
  }

  tarefa.prioridade = novaPrioridade;
  document.getElementById('codigo-prioridade').value = '';
  document.getElementById('nova-prioridade').value = '';
  listarTarefas();
}