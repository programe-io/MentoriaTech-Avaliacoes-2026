const STORAGE_KEY = 'gerenciador_tarefas_v1';

let tarefas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let filtroAtual = 'todas';

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  if (tarefas.length === 0) {
    tarefas = [
      { id: 1, titulo: 'Revisar arquitetura do projeto', categoria: 'Trabalho', prioridade: 'alta', prazo: '2026-12-05', concluida: false },
      { id: 2, titulo: 'Estudar manipulação de DOM em JavaScript', categoria: 'Estudos', prioridade: 'media', prazo: '2026-12-10', concluida: true },
      { id: 3, titulo: 'Organizar arquivos da semana', categoria: 'Pessoal', prioridade: 'baixa', prazo: '', concluida: false }
    ];
    salvarTarefas();
  }
  renderizar();
});

function salvarTarefas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tarefas));
}

// Adicionar Tarefa
document.getElementById('form-tarefa').addEventListener('submit', function(e) {
  e.preventDefault();

  const titulo = document.getElementById('tarefa-titulo').value.trim();
  const categoria = document.getElementById('tarefa-categoria').value;
  const prioridade = document.getElementById('tarefa-prioridade').value;
  const prazo = document.getElementById('tarefa-prazo').value;

  if (!titulo) return;

  tarefas.unshift({
    id: Date.now(),
    titulo,
    categoria,
    prioridade,
    prazo,
    concluida: false
  });

  salvarTarefas();
  renderizar();
  this.reset();
});

// Alternar Concluída / Pendente
function alternarStatus(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida;
    salvarTarefas();
    renderizar();
  }
}

// Excluir Tarefa
function excluirTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  salvarTarefas();
  renderizar();
}

// Remover todas as concluídas
function limparConcluidas() {
  if (!tarefas.some(t => t.concluida)) return;
  if (!confirm('Remover todas as tarefas já concluídas?')) return;
  tarefas = tarefas.filter(t => !t.concluida);
  salvarTarefas();
  renderizar();
}

// Controle das Abas de Filtro
document.querySelectorAll('.aba').forEach(botao => {
  botao.addEventListener('click', function() {
    document.querySelectorAll('.aba').forEach(b => b.classList.remove('ativa'));
    this.classList.add('ativa');
    filtroAtual = this.dataset.filtro;
    renderizar();
  });
});

// Busca em tempo real
document.getElementById('busca-tarefa').addEventListener('input', renderizar);

// Formata data YYYY-MM-DD para DD/MM/YYYY
function formatarData(dataISO) {
  if (!dataISO) return 'Sem prazo';
  const [ano, mes, dia] = dataISO.split('-');
  return `${dia}/${mes}/${ano}`;
}

// Renderiza estatísticas e lista
function renderizar() {
  // Atualiza contadores
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const pendentes = total - concluidas;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-pendentes').textContent = pendentes;
  document.getElementById('stat-concluidas').textContent = concluidas;

  // Filtra tarefas
  const termo = document.getElementById('busca-tarefa').value.toLowerCase();
  const lista = document.getElementById('lista-tarefas');
  lista.innerHTML = '';

  const filtradas = tarefas.filter(t => {
    const bateBusca = t.titulo.toLowerCase().includes(termo) || t.categoria.toLowerCase().includes(termo);
    if (!bateBusca) return false;
    if (filtroAtual === 'pendentes') return !t.concluida;
    if (filtroAtual === 'concluidas') return t.concluida;
    return true;
  });

  if (filtradas.length === 0) {
    lista.innerHTML = '<div class="vazio">Nenhuma tarefa encontrada neste filtro.</div>';
    return;
  }

  filtradas.forEach(t => {
    const labelPrioridade = { alta: 'Alta', media: 'Média', baixa: 'Baixa' }[t.prioridade];

    lista.innerHTML += `
      <div class="item-tarefa prio-${t.prioridade} ${t.concluida ? 'concluida' : ''}">
        <div class="info-esquerda">
          <input type="checkbox" class="checkbox-tarefa" ${t.concluida ? 'checked' : ''} onchange="alternarStatus(${t.id})">
          <div>
            <span class="titulo-tarefa">${t.titulo}</span>
            <div class="meta-tarefa">
              <span class="tag">${t.categoria}</span>
              <span>Prioridade: <strong>${labelPrioridade}</strong></span>
              <span>📅 ${formatarData(t.prazo)}</span>
            </div>
          </div>
        </div>
        <button class="btn-excluir" onclick="excluirTarefa(${t.id})">Excluir</button>
      </div>
    `;
  });
}