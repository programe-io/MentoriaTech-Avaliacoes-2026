// Lista que armazena as tarefas
const tarefas = [];

// Referências do DOM
const formCadastro = document.getElementById('form-cadastro');
const formConcluir = document.getElementById('form-concluir');
const formPrioridade = document.getElementById('form-prioridade');
const tabelaTarefas = document.getElementById('tabela-tarefas');
const btnListar = document.getElementById('btn-listar');

// Função auxiliar para formatar o texto da prioridade
function textoPrioridade(nivel) {
  if (nivel === 1) return '1 - Alta';
  if (nivel === 2) return '2 - Média';
  if (nivel === 3) return '3 - Baixa';
  return nivel;
}

// 1. Cadastrar uma nova tarefa (com regras de validação)
function cadastrarTarefa(codigo, titulo, prioridade) {
  const codigoLimpo = codigo.trim();
  const tituloLimpo = titulo.trim();
  const nivelPrioridade = Number(prioridade);

  // Regra 1: Título deve ter no mínimo 5 caracteres
  if (tituloLimpo.length < 5) {
    alert('Erro: O título da tarefa deve ter no mínimo 5 caracteres.');
    return false;
  }

  // Regra 2: Prioridade deve ser entre 1 (alta) e 3 (baixa)
  if (nivelPrioridade < 1 || nivelPrioridade > 3 || isNaN(nivelPrioridade)) {
    alert('Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).');
    return false;
  }

  // Verifica se o código já existe
  const jaExiste = tarefas.some((t) => t.codigo.toLowerCase() === codigoLimpo.toLowerCase());
  if (jaExiste) {
    alert('Erro: Já existe uma tarefa com este código.');
    return false;
  }

  tarefas.push({
    codigo: codigoLimpo,
    titulo: tituloLimpo,
    prioridade: nivelPrioridade,
    concluida: false // Status inicial de conclusão
  });

  listarTarefas();
  return true;
}

// 2. Listar as tarefas cadastradas
function listarTarefas() {
  tabelaTarefas.innerHTML = '';

  if (tarefas.length === 0) {
    tabelaTarefas.innerHTML = '<tr><td colspan="4" style="text-align:center;">Nenhuma tarefa cadastrada.</td></tr>';
    return;
  }

  tarefas.forEach((tarefa) => {
    const linha = document.createElement('tr');
    const classeStatus = tarefa.concluida ? 'status-concluida' : 'status-pendente';
    const textoStatus = tarefa.concluida ? 'Concluída' : 'Pendente';

    linha.innerHTML = `
      <td>${tarefa.codigo}</td>
      <td>${tarefa.titulo}</td>
      <td>${textoPrioridade(tarefa.prioridade)}</td>
      <td class="${classeStatus}">${textoStatus}</td>
    `;
    tabelaTarefas.appendChild(linha);
  });
}

// 3. Marcar uma tarefa como concluída
function concluirTarefa(codigo) {
  const tarefa = tarefas.find((t) => t.codigo.toLowerCase() === codigo.trim().toLowerCase());

  if (!tarefa) {
    alert('Erro: Tarefa não encontrada.');
    return false;
  }

  tarefa.concluida = true;
  listarTarefas();
  return true;
}

// 4. Alterar a prioridade de uma tarefa
function alterarPrioridade(codigo, novaPrioridade) {
  const nivel = Number(novaPrioridade);

  // Validação da nova prioridade (1 a 3)
  if (nivel < 1 || nivel > 3 || isNaN(nivel)) {
    alert('Erro: A prioridade deve ser um valor entre 1 (alta) e 3 (baixa).');
    return false;
  }

  const tarefa = tarefas.find((t) => t.codigo.toLowerCase() === codigo.trim().toLowerCase());

  if (!tarefa) {
    alert('Erro: Tarefa não encontrada.');
    return false;
  }

  tarefa.prioridade = nivel;
  listarTarefas();
  return true;
}

// Eventos dos formulários
formCadastro.addEventListener('submit', (e) => {
  e.preventDefault();
  const codigo = document.getElementById('codigo').value;
  const titulo = document.getElementById('titulo').value;
  const prioridade = document.getElementById('prioridade').value;

  if (cadastrarTarefa(codigo, titulo, prioridade)) {
    formCadastro.reset();
  }
});

formConcluir.addEventListener('submit', (e) => {
  e.preventDefault();
  const codigo = document.getElementById('codigo-concluir').value;

  if (concluirTarefa(codigo)) {
    alert('Tarefa marcada como concluída!');
    formConcluir.reset();
  }
});

formPrioridade.addEventListener('submit', (e) => {
  e.preventDefault();
  const codigo = document.getElementById('codigo-prioridade').value;
  const novaPrioridade = document.getElementById('nova-prioridade').value;

  if (alterarPrioridade(codigo, novaPrioridade)) {
    alert('Prioridade atualizada com sucesso!');
    formPrioridade.reset();
  }
});

btnListar.addEventListener('click', listarTarefas);

// Renderiza a lista inicial
listarTarefas();
