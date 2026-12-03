// Carrega os atendimentos salvos ou inicia com exemplos
let atendimentos = JSON.parse(localStorage.getItem('fluxoAtendimentos')) || [
  {
    id: 1,
    cliente: 'Ana Souza',
    assunto: 'Dúvida sobre prazo de entrega',
    prioridade: 'Alta',
    responsavel: 'Carlos',
    status: 'aguardando',
    horario: '09:15'
  },
  {
    id: 2,
    cliente: 'Pedro Lima',
    assunto: 'Atualização de cadastro',
    prioridade: 'Media',
    responsavel: 'Juliana',
    status: 'atendimento',
    horario: '09:30'
  },
  {
    id: 3,
    cliente: 'Fernanda Costa',
    assunto: 'Envio de segunda via de boleto',
    prioridade: 'Baixa',
    responsavel: 'Carlos',
    status: 'concluido',
    horario: '08:50'
  }
];

const formAtendimento = document.getElementById('form-atendimento');
const inputBusca = document.getElementById('busca');

const listaAguardando = document.getElementById('lista-aguardando');
const listaAtendimento = document.getElementById('lista-atendimento');
const listaConcluido = document.getElementById('lista-concluido');

// Salva os dados no navegador
function salvarDados() {
  localStorage.setItem('fluxoAtendimentos', JSON.stringify(atendimentos));
}

// Retorna a hora atual formatada (HH:MM)
function obterHoraAtual() {
  const agora = new Date();
  return agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

// Renderiza os cards nas respectivas colunas
function renderizarQuadro(filtro = '') {
  listaAguardando.innerHTML = '';
  listaAtendimento.innerHTML = '';
  listaConcluido.innerHTML = '';

  const termo = filtro.toLowerCase();
  const filtrados = atendimentos.filter(item =>
    item.cliente.toLowerCase().includes(termo) ||
    item.assunto.toLowerCase().includes(termo) ||
    item.responsavel.toLowerCase().includes(termo)
  );

  let countAguardando = 0;
  let countAtendimento = 0;
  let countConcluido = 0;

  filtrados.forEach(item => {
    const card = document.createElement('div');
    card.className = `card ${item.prioridade}`;

    const labelPrioridade = item.prioridade === 'Media' ? 'Média' : item.prioridade;

    // Define botões de movimentação conforme a etapa atual
    let botoesMovimento = '';
    if (item.status === 'aguardando') {
      botoesMovimento = `<button class="btn-card btn-avancar" onclick="mudarStatus(${item.id}, 'atendimento')">Iniciar &rarr;</button>`;
    } else if (item.status === 'atendimento') {
      botoesMovimento = `
        <button class="btn-card btn-voltar" onclick="mudarStatus(${item.id}, 'aguardando')">&larr; Voltar</button>
        <button class="btn-card btn-avancar" onclick="mudarStatus(${item.id}, 'concluido')">Concluir &check;</button>
      `;
    } else if (item.status === 'concluido') {
      botoesMovimento = `<button class="btn-card btn-voltar" onclick="mudarStatus(${item.id}, 'atendimento')">&larr; Reabrir</button>`;
    }

    card.innerHTML = `
      <div class="card-topo">
        <span class="tag-prioridade tag-${item.prioridade}">${labelPrioridade}</span>
        <small>${item.horario}</small>
      </div>
      <h4>${item.cliente}</h4>
      <p>${item.assunto}</p>
      <div class="card-info">Atendente: <strong>${item.responsavel}</strong></div>
      <div class="card-acoes">
        <div>${botoesMovimento}</div>
        <button class="btn-card btn-excluir" onclick="excluirAtendimento(${item.id})">Excluir</button>
      </div>
    `;

    if (item.status === 'aguardando') {
      listaAguardando.appendChild(card);
      countAguardando++;
    } else if (item.status === 'atendimento') {
      listaAtendimento.appendChild(card);
      countAtendimento++;
    } else if (item.status === 'concluido') {
      listaConcluido.appendChild(card);
      countConcluido++;
    }
  });

  document.getElementById('count-aguardando').textContent = countAguardando;
  document.getElementById('count-atendimento').textContent = countAtendimento;
  document.getElementById('count-concluido').textContent = countConcluido;
  document.getElementById('total-geral').textContent = filtrados.length;
}

// Cadastra um novo atendimento
formAtendimento.addEventListener('submit', function(event) {
  event.preventDefault();

  const novoAtendimento = {
    id: Date.now(),
    cliente: document.getElementById('cliente').value.trim(),
    assunto: document.getElementById('assunto').value.trim(),
    prioridade: document.getElementById('prioridade').value,
    responsavel: document.getElementById('responsavel').value.trim(),
    status: 'aguardando',
    horario: obterHoraAtual()
  };

  atendimentos.unshift(novoAtendimento);
  salvarDados();
  renderizarQuadro(inputBusca.value);
  formAtendimento.reset();
});

// Move o card entre as colunas do fluxo
function mudarStatus(id, novoStatus) {
  const item = atendimentos.find(a => a.id === id);
  if (!item) return;

  item.status = novoStatus;
  salvarDados();
  renderizarQuadro(inputBusca.value);
}

// Exclui um card
function excluirAtendimento(id) {
  atendimentos = atendimentos.filter(a => a.id !== id);
  salvarDados();
  renderizarQuadro(inputBusca.value);
}

// Busca em tempo real
inputBusca.addEventListener('input', function() {
  renderizarQuadro(this.value);
});

// Inicializa a aplicação
renderizarQuadro();