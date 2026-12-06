const STORAGE_TAREFAS = 'taskpro_tarefas_v1';

const tarefasIniciais = [
  {
    id: 1,
    titulo: 'Revisar código do Sistema de Estoque',
    descricao: 'Testar filtros, exportação CSV e responsividade no celular.',
    categoria: 'Trabalho',
    prioridade: 'alta',
    prazo: new Date().toISOString().slice(0, 10),
    concluida: false
  },
  {
    id: 2,
    titulo: 'Estudar manipulação de DOM e LocalStorage',
    descricao: 'Praticar eventos e armazenamento local em JavaScript puro.',
    categoria: 'Estudos',
    prioridade: 'media',
    prazo: '',
    concluida: true
  },
  {
    id: 3,
    titulo: 'Organizar backup dos projetos da semana',
    descricao: 'Subir repositórios atualizados no GitHub.',
    categoria: 'Pessoal',
    prioridade: 'baixa',
    prazo: '',
    concluida: false
  }
];

let tarefas = JSON.parse(localStorage.getItem(STORAGE_TAREFAS)) || tarefasIniciais;

const salvarDados = () => {
  localStorage.setItem(STORAGE_TAREFAS, JSON.stringify(tarefas));
};

const mostrarToast = (mensagem) => {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = mensagem;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

// Atualiza os indicadores do topo
function atualizarKPIs() {
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const pendentes = total - concluidas;
  const percentual = total === 0 ? 0 : Math.round((concluidas / total) * 100);

  document.getElementById('kpiTotal').textContent = total;
  document.getElementById('kpiPendentes').textContent = pendentes;
  document.getElementById('kpiConcluidas').textContent = concluidas;
  document.getElementById('kpiProgresso').textContent = `${percentual}%`;
  document.getElementById('barraProgresso').style.width = `${percentual}%`;
}

// Formata data YYYY-MM-DD para DD/MM/AAAA e verifica atraso
function formatarPrazo(prazo, concluida) {
  if (!prazo) return '';
  const [ano, mes, dia] = prazo.split('-');
  const hoje = new Date().toISOString().slice(0, 10);
  const atrasada = !concluida && prazo < hoje;

  return `<span class="task-date ${atrasada ? 'atrasada' : ''}">
    📅 ${dia}/${mes}/${ano} ${atrasada ? '(Atrasada)' : ''}
  </span>`;
}

// Renderiza a lista de tarefas
function renderizarTarefas() {
  const lista = document.getElementById('listaTarefas');
  const termo = document.getElementById('buscaInput').value.toLowerCase();
  const categoria = document.getElementById('filtroCategoria').value;
  const prioridade = document.getElementById('filtroPrioridade').value;
  const status = document.getElementById('filtroStatus').value;

  const filtradas = tarefas.filter(t => {
    const matchTexto = t.titulo.toLowerCase().includes(termo) ||
                       (t.descricao && t.descricao.toLowerCase().includes(termo));
    const matchCat = !categoria || t.categoria === categoria;
    const matchPrio = !prioridade || t.prioridade === prioridade;
    const matchStatus = !status ||
                        (status === 'concluida' && t.concluida) ||
                        (status === 'pendente' && !t.concluida);

    return matchTexto && matchCat && matchPrio && matchStatus;
  });

  // Ordena: pendentes primeiro, depois por prioridade (alta > media > baixa)
  const pesoPrioridade = { alta: 3, media: 2, baixa: 1 };
  filtradas.sort((a, b) => {
    if (a.concluida !== b.concluida) return a.concluida ? 1 : -1;
    return pesoPrioridade[b.prioridade] - pesoPrioridade[a.prioridade];
  });

  if (filtradas.length === 0) {
    lista.innerHTML = `<div class="empty-state">Nenhuma tarefa encontrada com os filtros atuais.</div>`;
    atualizarKPIs();
    return;
  }

  const labelPrioridade = { alta: 'Alta', media: 'Média', baixa: 'Baixa' };

  lista.innerHTML = filtradas.map(t => `
    <div class="task-card ${t.concluida ? 'concluida' : ''}">
      <div class="task-left">
        <input
          type="checkbox"
          class="task-checkbox"
          ${t.concluida ? 'checked' : ''}
          onchange="alternarConclusao(${t.id})"
          title="Marcar como concluída"
        >
        <div class="task-info">
          <span class="task-title">${t.titulo}</span>
          ${t.descricao ? `<p class="task-desc">${t.descricao}</p>` : ''}
          <div class="task-meta">
            <span class="badge badge-cat">${t.categoria}</span>
            <span class="badge badge-${t.prioridade}">Prioridade ${labelPrioridade[t.prioridade]}</span>
            ${formatarPrazo(t.prazo, t.concluida)}
          </div>
        </div>
      </div>
      <div class="task-actions">
        <button class="btn-icon" onclick="editarTarefa(${t.id})" title="Editar">✏️</button>
        <button class="btn-icon btn-danger" onclick="excluirTarefa(${t.id})" title="Excluir">🗑️</button>
      </div>
    </div>
  `).join('');

  atualizarKPIs();
}

// Marcar / Desmarcar tarefa
window.alternarConclusao = (id) => {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) return;

  tarefa.concluida = !tarefa.concluida;
  salvarDados();
  renderizarTarefas();
  mostrarToast(tarefa.concluida ? 'Tarefa concluída!' : 'Tarefa reaberta.');
};

// Modais
const abrirModal = (id) => document.getElementById(id).classList.add('open');
const fecharModal = (id) => document.getElementById(id).classList.remove('open');

document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => fecharModal(btn.dataset.close));
});

// Nova Tarefa
document.getElementById('btnNovaTarefa').addEventListener('click', () => {
  document.getElementById('formTarefa').reset();
  document.getElementById('tarefaId').value = '';
  document.getElementById('modalTitulo').textContent = 'Nova Tarefa';
  abrirModal('modalTarefa');
});

// Editar Tarefa
window.editarTarefa = (id) => {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) return;

  document.getElementById('tarefaId').value = tarefa.id;
  document.getElementById('tarefaTitulo').value = tarefa.titulo;
  document.getElementById('tarefaDescricao').value = tarefa.descricao || '';
  document.getElementById('tarefaCategoria').value = tarefa.categoria;
  document.getElementById('tarefaPrioridade').value = tarefa.prioridade;
  document.getElementById('tarefaPrazo').value = tarefa.prazo || '';

  document.getElementById('modalTitulo').textContent = 'Editar Tarefa';
  abrirModal('modalTarefa');
};

// Salvar Tarefa
document.getElementById('formTarefa').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('tarefaId').value;
  const titulo = document.getElementById('tarefaTitulo').value.trim();
  const descricao = document.getElementById('tarefaDescricao').value.trim();
  const categoria = document.getElementById('tarefaCategoria').value;
  const prioridade = document.getElementById('tarefaPrioridade').value;
  const prazo = document.getElementById('tarefaPrazo').value;

  if (id) {
    const tarefa = tarefas.find(t => t.id === Number(id));
    Object.assign(tarefa, { titulo, descricao, categoria, prioridade, prazo });
    mostrarToast('Tarefa atualizada!');
  } else {
    tarefas.unshift({
      id: Date.now(),
      titulo,
      descricao,
      categoria,
      prioridade,
      prazo,
      concluida: false
    });
    mostrarToast('Tarefa adicionada!');
  }

  salvarDados();
  renderizarTarefas();
  fecharModal('modalTarefa');
});

// Excluir Tarefa
window.excluirTarefa = (id) => {
  const tarefa = tarefas.find(t => t.id === id);
  if (!tarefa) return;

  if (confirm(`Excluir a tarefa "${tarefa.titulo}"?`)) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvarDados();
    renderizarTarefas();
    mostrarToast('Tarefa removida.');
  }
};

// Limpar Concluídas
document.getElementById('btnLimparConcluidas').addEventListener('click', () => {
  const qtdConcluidas = tarefas.filter(t => t.concluida).length;
  if (qtdConcluidas === 0) {
    mostrarToast('Não há tarefas concluídas para limpar.');
    return;
  }

  if (confirm(`Remover ${qtdConcluidas} tarefa(s) concluída(s)?`)) {
    tarefas = tarefas.filter(t => !t.concluida);
    salvarDados();
    renderizarTarefas();
    mostrarToast('Tarefas concluídas removidas!');
  }
});

// Eventos de Filtro
['buscaInput', 'filtroCategoria', 'filtroPrioridade', 'filtroStatus'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderizarTarefas);
});

// Inicialização
salvarDados();
renderizarTarefas();