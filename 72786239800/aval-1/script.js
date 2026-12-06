// Chaves do LocalStorage
const STORAGE_PRODUTOS = 'estoquepro_produtos_v1';
const STORAGE_HISTORICO = 'estoquepro_historico_v1';

// Dados iniciais de exemplo (usados apenas na primeira vez)
const produtosIniciais = [
  { id: 1, sku: 'PRD-101', nome: 'Notebook Dell Inspiron 15', categoria: 'Eletrônicos', preco: 3499.90, qtd: 12, minimo: 5 },
  { id: 2, sku: 'PRD-102', nome: 'Mouse Sem Fio Logitech', categoria: 'Periféricos', preco: 89.90, qtd: 4, minimo: 8 },
  { id: 3, sku: 'PRD-103', nome: 'Teclado Mecânico RGB', categoria: 'Periféricos', preco: 249.00, qtd: 18, minimo: 6 },
  { id: 4, sku: 'PRD-104', nome: 'Papel A4 Sulfite (Caixa 10 resmas)', categoria: 'Escritório', preco: 285.00, qtd: 0, minimo: 3 }
];

let produtos = JSON.parse(localStorage.getItem(STORAGE_PRODUTOS)) || produtosIniciais;
let historico = JSON.parse(localStorage.getItem(STORAGE_HISTORICO)) || [];

// Utilitários
const formatarMoeda = (valor) =>
  valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

const salvarDados = () => {
  localStorage.setItem(STORAGE_PRODUTOS, JSON.stringify(produtos));
  localStorage.setItem(STORAGE_HISTORICO, JSON.stringify(historico));
};

const mostrarToast = (mensagem) => {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = mensagem;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
};

// Atualização dos Indicadores (KPIs)
function atualizarKPIs() {
  const totalProdutos = produtos.length;
  const totalUnidades = produtos.reduce((acc, p) => acc + p.qtd, 0);
  const valorTotal = produtos.reduce((acc, p) => acc + (p.preco * p.qtd), 0);
  const estoqueBaixo = produtos.filter(p => p.qtd <= p.minimo).length;

  document.getElementById('kpiTotalProdutos').textContent = totalProdutos;
  document.getElementById('kpiTotalUnidades').textContent = totalUnidades;
  document.getElementById('kpiValorTotal').textContent = formatarMoeda(valorTotal);
  document.getElementById('kpiEstoqueBaixo').textContent = estoqueBaixo;
}

// Renderização da Tabela de Produtos
function renderizarProdutos() {
  const tbody = document.getElementById('tabelaProdutos');
  const termo = document.getElementById('buscaInput').value.toLowerCase();
  const categoria = document.getElementById('filtroCategoria').value;
  const statusFiltro = document.getElementById('filtroStatus').value;

  const filtrados = produtos.filter(p => {
    const matchTexto = p.nome.toLowerCase().includes(termo) || p.sku.toLowerCase().includes(termo);
    const matchCat = !categoria || p.categoria === categoria;

    let statusAtual = 'normal';
    if (p.qtd === 0) statusAtual = 'esgotado';
    else if (p.qtd <= p.minimo) statusAtual = 'baixo';

    const matchStatus = !statusFiltro || statusAtual === statusFiltro;
    return matchTexto && matchCat && matchStatus;
  });

  if (filtrados.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center; padding:24px; color:#64748b;">Nenhum produto encontrado.</td></tr>`;
    atualizarKPIs();
    return;
  }

  tbody.innerHTML = filtrados.map(p => {
    let badge = `<span class="badge badge-normal">Normal</span>`;
    if (p.qtd === 0) badge = `<span class="badge badge-esgotado">Esgotado</span>`;
    else if (p.qtd <= p.minimo) badge = `<span class="badge badge-baixo">Estoque Baixo</span>`;

    return `
      <tr>
        <td><strong>${p.sku}</strong></td>
        <td>${p.nome}</td>
        <td>${p.categoria}</td>
        <td>${formatarMoeda(p.preco)}</td>
        <td>
          <div class="qtd-control">
            <button class="btn-icon" onclick="ajusteRapido(${p.id}, -1)" title="Saída rápida (-1)">-</button>
            <strong>${p.qtd}</strong>
            <button class="btn-icon" onclick="ajusteRapido(${p.id}, 1)" title="Entrada rápida (+1)">+</button>
          </div>
        </td>
        <td>${p.minimo}</td>
        <td>${formatarMoeda(p.preco * p.qtd)}</td>
        <td>${badge}</td>
        <td>
          <div class="actions-cell">
            <button class="btn-icon" onclick="abrirModalMovimentacao(${p.id})" title="Movimentar estoque">⇅</button>
            <button class="btn-icon" onclick="editarProduto(${p.id})" title="Editar">✏️</button>
            <button class="btn-icon btn-danger" onclick="excluirProduto(${p.id})" title="Excluir">🗑️</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');

  atualizarKPIs();
}

// Renderização do Histórico
function renderizarHistorico() {
  const tbody = document.getElementById('tabelaHistorico');

  if (historico.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:24px; color:#64748b;">Nenhuma movimentação registrada ainda.</td></tr>`;
    return;
  }

  tbody.innerHTML = historico.map(h => `
    <tr>
      <td>${h.data}</td>
      <td>
        <span class="badge ${h.tipo === 'Entrada' ? 'badge-normal' : 'badge-esgotado'}">
          ${h.tipo}
        </span>
      </td>
      <td><strong>${h.sku}</strong></td>
      <td>${h.produto}</td>
      <td><strong>${h.tipo === 'Entrada' ? '+' : '-'}${h.quantidade}</strong></td>
      <td>${h.motivo || '—'}</td>
    </tr>
  `).join('');
}

// Registrar Movimentação
function registrarHistorico(produto, tipo, quantidade, motivo) {
  historico.unshift({
    data: new Date().toLocaleString('pt-BR'),
    tipo,
    sku: produto.sku,
    produto: produto.nome,
    quantidade,
    motivo
  });
}

// Ajuste Rápido (+1 / -1)
window.ajusteRapido = (id, delta) => {
  const prod = produtos.find(p => p.id === id);
  if (!prod) return;

  if (prod.qtd + delta < 0) {
    mostrarToast('A quantidade em estoque não pode ser negativa.');
    return;
  }

  prod.qtd += delta;
  registrarHistorico(prod, delta > 0 ? 'Entrada' : 'Saída', 1, 'Ajuste rápido na tabela');
  salvarDados();
  renderizarProdutos();
  renderizarHistorico();
  mostrarToast(`Estoque de "${prod.nome}" atualizado (${prod.qtd}).`);
};

// Controle de Modais
const abrirModal = (id) => document.getElementById(id).classList.add('open');
const fecharModal = (id) => document.getElementById(id).classList.remove('open');

document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => fecharModal(btn.dataset.close));
});

// Novo Produto
document.getElementById('btnNovoProduto').addEventListener('click', () => {
  document.getElementById('formProduto').reset();
  document.getElementById('produtoId').value = '';
  document.getElementById('produtoQtd').disabled = false;
  document.getElementById('modalProdutoTitulo').textContent = 'Novo Produto';
  abrirModal('modalProduto');
});

// Gerar SKU Automático
document.getElementById('btnGerarSku').addEventListener('click', () => {
  const num = Math.floor(100 + Math.random() * 900);
  document.getElementById('produtoSku').value = `PRD-${num}`;
});

// Editar Produto
window.editarProduto = (id) => {
  const prod = produtos.find(p => p.id === id);
  if (!prod) return;

  document.getElementById('produtoId').value = prod.id;
  document.getElementById('produtoSku').value = prod.sku;
  document.getElementById('produtoNome').value = prod.nome;
  document.getElementById('produtoCategoria').value = prod.categoria;
  document.getElementById('produtoPreco').value = prod.preco;
  document.getElementById('produtoQtd').value = prod.qtd;
  document.getElementById('produtoQtd').disabled = true; // Qtd altera via movimentação
  document.getElementById('produtoMinimo').value = prod.minimo;

  document.getElementById('modalProdutoTitulo').textContent = 'Editar Produto';
  abrirModal('modalProduto');
};

// Salvar Produto (Cadastro / Edição)
document.getElementById('formProduto').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('produtoId').value;
  const sku = document.getElementById('produtoSku').value.trim().toUpperCase();
  const nome = document.getElementById('produtoNome').value.trim();
  const categoria = document.getElementById('produtoCategoria').value;
  const preco = parseFloat(document.getElementById('produtoPreco').value);
  const qtd = parseInt(document.getElementById('produtoQtd').value, 10);
  const minimo = parseInt(document.getElementById('produtoMinimo').value, 10);

  if (id) {
    const prod = produtos.find(p => p.id === Number(id));
    Object.assign(prod, { sku, nome, categoria, preco, minimo });
    mostrarToast('Produto atualizado com sucesso!');
  } else {
    const novoProduto = { id: Date.now(), sku, nome, categoria, preco, qtd, minimo };
    produtos.push(novoProduto);
    if (qtd > 0) {
      registrarHistorico(novoProduto, 'Entrada', qtd, 'Estoque inicial no cadastro');
    }
    mostrarToast('Produto cadastrado com sucesso!');
  }

  salvarDados();
  renderizarProdutos();
  renderizarHistorico();
  fecharModal('modalProduto');
});

// Excluir Produto
window.excluirProduto = (id) => {
  const prod = produtos.find(p => p.id === id);
  if (!prod) return;

  if (confirm(`Deseja realmente excluir "${prod.nome}"?`)) {
    produtos = produtos.filter(p => p.id !== id);
    salvarDados();
    renderizarProdutos();
    mostrarToast('Produto removido.');
  }
};

// Modal Movimentação
window.abrirModalMovimentacao = (id) => {
  const prod = produtos.find(p => p.id === id);
  if (!prod) return;

  document.getElementById('formMovimentacao').reset();
  document.getElementById('movProdutoId').value = prod.id;
  document.getElementById('movProdutoInfo').innerHTML =
    `<strong>${prod.sku} — ${prod.nome}</strong><br>Saldo atual: <strong>${prod.qtd} unidades</strong>`;
  abrirModal('modalMovimentacao');
};

document.getElementById('formMovimentacao').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = Number(document.getElementById('movProdutoId').value);
  const tipo = document.getElementById('movTipo').value;
  const quantidade = parseInt(document.getElementById('movQuantidade').value, 10);
  const motivo = document.getElementById('movMotivo').value.trim();

  const prod = produtos.find(p => p.id === id);
  if (!prod) return;

  if (tipo === 'saida' && quantidade > prod.qtd) {
    mostrarToast('Saldo insuficiente para essa saída!');
    return;
  }

  prod.qtd += tipo === 'entrada' ? quantidade : -quantidade;
  registrarHistorico(prod, tipo === 'entrada' ? 'Entrada' : 'Saída', quantidade, motivo);

  salvarDados();
  renderizarProdutos();
  renderizarHistorico();
  fecharModal('modalMovimentacao');
  mostrarToast('Movimentação registrada!');
});

// Exportar CSV
document.getElementById('btnExportar').addEventListener('click', () => {
  const cabecalho = ['SKU', 'Produto', 'Categoria', 'Preco Unitario', 'Quantidade', 'Estoque Minimo', 'Subtotal'];
  const linhas = produtos.map(p => [
    p.sku,
    `"${p.nome}"`,
    p.categoria,
    p.preco.toFixed(2).replace('.', ','),
    p.qtd,
    p.minimo,
    (p.preco * p.qtd).toFixed(2).replace('.', ',')
  ]);

  const csv = '\uFEFF' + [cabecalho.join(';'), ...linhas.map(l => l.join(';'))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `estoque_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
  mostrarToast('Arquivo CSV exportado!');
});

// Abas e Filtros
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn, .tab-content').forEach(el => el.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
  });
});

document.getElementById('cardAlerta').addEventListener('click', () => {
  const select = document.getElementById('filtroStatus');
  select.value = select.value === 'baixo' ? '' : 'baixo';
  renderizarProdutos();
});

['buscaInput', 'filtroCategoria', 'filtroStatus'].forEach(id => {
  document.getElementById(id).addEventListener('input', renderizarProdutos);
});

// Inicialização
salvarDados();
renderizarProdutos();
renderizarHistorico();