// Chaves do LocalStorage
const STORAGE_PRODUTOS = 'estoque_produtos_v1';
const STORAGE_HISTORICO = 'estoque_historico_v1';

// Estado inicial (carrega do navegador ou inicia vazio)
let produtos = JSON.parse(localStorage.getItem(STORAGE_PRODUTOS)) || [];
let historico = JSON.parse(localStorage.getItem(STORAGE_HISTORICO)) || [];

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  if (produtos.length === 0) {
    carregarDadosExemplo();
  }
  atualizarTela();
});

// Salva dados no navegador
function salvarDados() {
  localStorage.setItem(STORAGE_PRODUTOS, JSON.stringify(produtos));
  localStorage.setItem(STORAGE_HISTORICO, JSON.stringify(historico));
}

// Dados iniciais para demonstração
function carregarDadosExemplo() {
  produtos = [
    { id: 1, sku: 'TEC-001', nome: 'Teclado Mecânico RGB', categoria: 'Periféricos', custo: 150.00, venda: 289.90, saldo: 14, minimo: 5 },
    { id: 2, sku: 'MOU-002', nome: 'Mouse Sem Fio Pro', categoria: 'Periféricos', custo: 45.00, venda: 95.00, saldo: 3, minimo: 10 },
    { id: 3, sku: 'MON-003', nome: 'Monitor 24" IPS', categoria: 'Monitores', custo: 620.00, venda: 980.00, saldo: 8, minimo: 4 }
  ];
  historico = [
    { data: new Date().toLocaleString('pt-BR'), sku: 'TEC-001', produto: 'Teclado Mecânico RGB', tipo: 'ENTRADA', qtd: 14, obs: 'Estoque Inicial' },
    { data: new Date().toLocaleString('pt-BR'), sku: 'MOU-002', produto: 'Mouse Sem Fio Pro', tipo: 'ENTRADA', qtd: 3, obs: 'Estoque Inicial' }
  ];
  salvarDados();
}

// Cadastro de Produto
document.getElementById('form-produto').addEventListener('submit', function(e) {
  e.preventDefault();

  const sku = document.getElementById('prod-sku').value.trim().toUpperCase();
  const nome = document.getElementById('prod-nome').value.trim();
  const categoria = document.getElementById('prod-categoria').value.trim() || 'Geral';
  const custo = parseFloat(document.getElementById('prod-custo').value);
  const venda = parseFloat(document.getElementById('prod-venda').value);
  const minimo = parseInt(document.getElementById('prod-minimo').value);

  if (produtos.some(p => p.sku === sku)) {
    alert(`Erro: O SKU "${sku}" já está cadastrado!`);
    return;
  }

  produtos.push({
    id: Date.now(),
    sku,
    nome,
    categoria,
    custo,
    venda,
    saldo: 0,
    minimo
  });

  salvarDados();
  atualizarTela();
  this.reset();
});

// Movimentação de Estoque (Entrada / Saída)
document.getElementById('form-movimentacao').addEventListener('submit', function(e) {
  e.preventDefault();

  const prodId = parseInt(document.getElementById('mov-produto').value);
  const tipo = document.getElementById('mov-tipo').value;
  const qtd = parseInt(document.getElementById('mov-qtd').value);
  const obs = document.getElementById('mov-obs').value.trim() || '-';

  const produto = produtos.find(p => p.id === prodId);
  if (!produto) return;

  if (tipo === 'SAIDA' && produto.saldo < qtd) {
    alert(`Operação bloqueada! Saldo insuficiente para "${produto.nome}". Disponível: ${produto.saldo}`);
    return;
  }

  // Atualiza saldo
  produto.saldo = tipo === 'ENTRADA' ? produto.saldo + qtd : produto.saldo - qtd;

  // Registra no histórico (no topo da lista)
  historico.unshift({
    data: new Date().toLocaleString('pt-BR'),
    sku: produto.sku,
    produto: produto.nome,
    tipo,
    qtd,
    obs
  });

  salvarDados();
  atualizarTela();
  this.reset();
});

// Excluir Produto
function excluirProduto(id) {
  if (!confirm('Deseja realmente excluir este produto?')) return;
  produtos = produtos.filter(p => p.id !== id);
  salvarDados();
  atualizarTela();
}

// Filtro de Busca
document.getElementById('busca-produto').addEventListener('input', renderizarProdutos);

// Atualiza toda a interface
function atualizarTela() {
  atualizarKPIs();
  atualizarSelectProdutos();
  renderizarProdutos();
  renderizarHistorico();
}

function atualizarKPIs() {
  const totalProdutos = produtos.length;
  const totalItens = produtos.reduce((acc, p) => acc + p.saldo, 0);
  const valorTotal = produtos.reduce((acc, p) => acc + (p.saldo * p.custo), 0);
  const alertas = produtos.filter(p => p.saldo <= p.minimo).length;

  document.getElementById('kpi-produtos').textContent = totalProdutos;
  document.getElementById('kpi-itens').textContent = totalItens;
  document.getElementById('kpi-valor').textContent = valorTotal.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  document.getElementById('kpi-alertas').textContent = alertas;
}

function atualizarSelectProdutos() {
  const select = document.getElementById('mov-produto');
  select.innerHTML = '<option value="">-- Escolha um produto --</option>';
  produtos.forEach(p => {
    select.innerHTML += `<option value="${p.id}">${p.sku} - ${p.nome} (Saldo: ${p.saldo})</option>`;
  });
}

function renderizarProdutos() {
  const termo = document.getElementById('busca-produto').value.toLowerCase();
  const tbody = document.getElementById('lista-produtos');
  tbody.innerHTML = '';

  const filtrados = produtos.filter(p =>
    p.nome.toLowerCase().includes(termo) || p.sku.toLowerCase().includes(termo)
  );

  filtrados.forEach(p => {
    const estoqueBaixo = p.saldo <= p.minimo;
    const badge = estoqueBaixo
      ? `<span class="badge badge-baixo">Repor (Mín: ${p.minimo})</span>`
      : `<span class="badge badge-ok">Normal</span>`;

    tbody.innerHTML += `
      <tr>
        <td><strong>${p.sku}</strong></td>
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td>R$ ${p.custo.toFixed(2)}</td>
        <td>R$ ${p.venda.toFixed(2)}</td>
        <td><strong>${p.saldo}</strong></td>
        <td>${badge}</td>
        <td>
          <button onclick="excluirProduto(${p.id})" class="btn btn-perigo btn-sm">Excluir</button>
        </td>
      </tr>
    `;
  });
}

function renderizarHistorico() {
  const tbody = document.getElementById('lista-historico');
  tbody.innerHTML = '';

  historico.slice(0, 30).forEach(h => {
    const badge = h.tipo === 'ENTRADA'
      ? `<span class="badge badge-entrada">ENTRADA</span>`
      : `<span class="badge badge-saida">SAÍDA</span>`;

    tbody.innerHTML += `
      <tr>
        <td>${h.data}</td>
        <td>${h.sku} - ${h.produto}</td>
        <td>${badge}</td>
        <td><strong>${h.tipo === 'ENTRADA' ? '+' : '-'}${h.qtd}</strong></td>
        <td>${h.obs}</td>
      </tr>
    `;
  });
}

// Exportar para Excel (CSV)
function exportarCSV() {
  let csv = 'SKU;Produto;Categoria;Custo;Venda;Saldo Atual;Estoque Minimo\n';
  produtos.forEach(p => {
    csv += `${p.sku};${p.nome};${p.categoria};${p.custo};${p.venda};${p.saldo};${p.minimo}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'relatorio_estoque.csv';
  link.click();
}

// Limpar dados salvos
function resetarDados() {
  if (!confirm('Isso apagará todos os produtos e histórico. Continuar?')) return;
  localStorage.removeItem(STORAGE_PRODUTOS);
  localStorage.removeItem(STORAGE_HISTORICO);
  location.reload();
}