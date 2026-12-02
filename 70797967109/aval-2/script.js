javascript
// Tarefas iniciais de exemplo (salvas no localStorage)
let tarefas = JSON.parse(localStorage.getItem('rotina_trabalho')) || [
  { id: 1, titulo: 'Reunião de alinhamento (Daily)', categoria: 'Reunião', prioridade: 'Alta', horario: '09:00', concluida: true \},
  { id: 2, titulo: 'Revisar pendências e e-mails urgentes', categoria: 'E-mail / Contato', prioridade: 'Média', horario: '10:30', concluida: false \},
  { id: 3, titulo: 'Entregar relatório de produtividade', categoria: 'Planejamento', prioridade: 'Alta', horario: '16:00', concluida: false \}
];

let filtroAtual = 'todas';

const form = document.getElementById('form-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');
const msgVazia = document.getElementById('mensagem-vazia');
const botoesFiltro = document.querySelectorAll('.btn-filtro');

// Salva no navegador e atualiza a interface
function salvarERenderizar() {
  localStorage.setItem('rotina_trabalho', JSON.stringify(tarefas));
  atualizarResumo();
  renderizarLista();
\}

// Atualiza os contadores do topo
function atualizarResumo() {
  const total = tarefas.length;
  const concluidas = tarefas.filter(t => t.concluida).length;
  const pendentes = total - concluidas;

  document.getElementById('total-tarefas').textContent = total;
  document.getElementById('total-pendentes').textContent = pendentes;
  document.getElementById('total-concluidas').textContent = concluidas;
\}

// Renderiza as tarefas ordenadas por horário
function renderizarLista() {
  listaTarefas.innerHTML = '';

  const filtradas = tarefas
    .filter(t => {
      if (filtroAtual === 'pendentes') return !t.concluida;
      if (filtroAtual === 'concluidas') return t.concluida;
      return true;
    \})
    .sort((a, b) => a.horario.localeCompare(b.horario));

  msgVazia.style.display = filtradas.length === 0 ? 'block' : 'none';

  filtradas.forEach(tarefa => {
    const li = document.createElement('li');
    li.className = `tarefa-item \${tarefa.concluida ? 'feita' : ''\}`;

    li.innerHTML = `
      <div class="tarefa-info">
        <span class="tarefa-titulo">\${tarefa.titulo\}</span>
        <div class="tarefa-meta">
          <span>⏰ \${tarefa.horario\}</span>
          <span>• \${tarefa.categoria\}</span>
          <span class="badge prio-\${tarefa.prioridade\}">\${tarefa.prioridade\}</span>
        </div>
      </div>
      <div class="tarefa-acoes">
        <button class="btn-acao btn-concluir" onclick="alternarStatus(\${tarefa.id\})" title="Marcar como concluída/pendente">
          \${tarefa.concluida ? '↩' : '✓'\}
        </button>
        <button class="btn-acao btn-excluir" onclick="excluirTarefa(\${tarefa.id\})" title="Excluir tarefa">✕</button>
      </div>
    `;

    listaTarefas.appendChild(li);
  \});
\}

// Cadastrar nova tarefa
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const novaTarefa = {
    id: Date.now(),
    titulo: document.getElementById('titulo').value.trim(),
    categoria: document.getElementById('categoria').value,
    prioridade: document.getElementById('prioridade').value,
    horario: document.getElementById('horario').value,
    concluida: false
  \};

  tarefas.push(novaTarefa);
  form.reset();
  salvarERenderizar();
\});

// Alternar entre pendente e concluída
function alternarStatus(id) {
  const tarefa = tarefas.find(t => t.id === id);
  if (tarefa) {
    tarefa.concluida = !tarefa.concluida;
    salvarERenderizar();
  \}
\}

// Excluir tarefa
function excluirTarefa(id) {
  tarefas = tarefas.filter(t => t.id !== id);
  salvarERenderizar();
\}

// Controle dos botões de filtro
botoesFiltro.forEach(btn => {
  btn.addEventListener('click', () => {
    botoesFiltro.forEach(b => b.classList.remove('ativo'));
    btn.classList.add('ativo');
    filtroAtual = btn.dataset.filtro;
    renderizarLista();
  \});
\});

// Inicializa o sistema
salvarERenderizar();$0