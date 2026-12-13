// GERENCIADOR DE TAREFAS - AVALIAÇÃO 2
// Carrega as tarefas salvas no navegador ou começa vazio
let tarefas = JSON.parse(localStorage.getItem('tarefas_av2') || '[]');

// Retorna a classe CSS da prioridade
function clsPrior(p) {
  return p === 'Alta' ? 'alta' : p === 'Média' ? 'media' : 'baixa';
}

// Retorna a classe CSS do status
function clsStatus(s) {
  return s === 'Pendente' ? 'pendente' : s === 'Em Andamento' ? 'andamento' : 'concluida';
}

// Adicionar nova tarefa
function adicionar() {
  let titulo = document.getElementById('titulo').value.trim();
  let desc = document.getElementById('desc').value.trim();
  let resp = document.getElementById('resp').value.trim() || 'Sem responsável';
  let prior = document.getElementById('prior').value;
  let data = document.getElementById('data').value;
  let status = document.getElementById('status').value;

  if (!titulo) {
    alert('Digite o título da tarefa!');
    return;
  }

  let t = {
    id: Date.now(),
    titulo,
    desc,
    resp,
    prior,
    data,
    status
  };

  tarefas.unshift(t);
  salvar();
  limparCampos();
  render();
}

// Limpa os campos do formulário
function limparCampos() {
  ['titulo', 'desc', 'resp', 'data'].forEach(id => document.getElementById(id).value = '');
}

// Salva no navegador
function salvar() {
  localStorage.setItem('tarefas_av2', JSON.stringify(tarefas));
}

// Marcar / Desmarcar como concluída
function concluir(id) {
  let t = tarefas.find(x => x.id === id);
  t.status = t.status === 'Concluída' ? 'Pendente' : 'Concluída';
  salvar();
  render();
}

// Apagar uma tarefa (botão Apagar)
function apagar(id) {
  if (confirm('Deseja apagar esta tarefa?')) {
    tarefas = tarefas.filter(t => t.id !== id);
    salvar();
    render();
  }
}

// Apagar todas as tarefas
function limparTudo() {
  if (confirm('Apagar TODAS as tarefas?')) {
    tarefas = [];
    salvar();
    render();
  }
}

// Mostra a lista na tela + atualiza os contadores
function render() {
  let busca = document.getElementById('busca').value.toLowerCase();
  let fs = document.getElementById('fStatus').value;
  let fp = document.getElementById('fPrior').value;
  let hoje = new Date().toISOString().slice(0, 10);

  let lista = tarefas.filter(t =>
    (t.titulo.toLowerCase().includes(busca) || t.resp.toLowerCase().includes(busca)) &&
    (!fs || t.status === fs) &&
    (!fp || t.prior === fp)
  );

  document.getElementById('lista').innerHTML = lista.map(t => {
    let dataFmt = t.data ? new Date(t.data + 'T12:00:00').toLocaleDateString('pt-BR') : 'Sem data';
    let atrasada = t.data && t.data < hoje && t.status !== 'Concluída';

    return `<tr class="${t.status === 'Concluída' ? 'concluida-row' : ''}">
      <td><b>${t.titulo}</b><br><small style="color:#64748b">${t.desc || ''}</small></td>
      <td>${t.resp}</td>
      <td>${dataFmt} ${atrasada ? '<br><span class="badge atrasada">Atrasada</span>' : ''}</td>
      <td><span class="badge ${clsPrior(t.prior)}">${t.prior}</span></td>
      <td><span class="badge ${clsStatus(t.status)}">${t.status}</span></td>
      <td style="white-space:nowrap">
        <button class="ok" onclick="concluir(${t.id})">${t.status === 'Concluída' ? '↩ Desfazer' : '✓ Concluir'}</button>
        <button class="del" onclick="apagar(${t.id})">Apagar</button>
      </td>
    </tr>`;
  }).join('');

  document.getElementById('vazio').style.display = lista.length ? 'none' : 'block';

  // Contadores
  document.getElementById('total').textContent = tarefas.length;
  document.getElementById('pend').textContent = tarefas.filter(t => t.status === 'Pendente').length;
  document.getElementById('anda').textContent = tarefas.filter(t => t.status === 'Em Andamento').length;

  let c = tarefas.filter(t => t.status === 'Concluída').length;
  document.getElementById('conc').textContent = c;

  // Barra de progresso
  let pct = tarefas.length ? Math.round(c / tarefas.length * 100) : 0;
  document.getElementById('barra').style.width = pct + '%';
  document.getElementById('pct').textContent = pct + '% concluído';
}

// Carrega a lista quando abre a página
render();