javascript
// Dados iniciais para demonstração (salvos no localStorage)
let estoque = JSON.parse(localStorage.getItem('estoque_relogios')) || [
  { id: 1, modelo: 'G-Shock GA-2100', marca: 'Casio', categoria: 'Digital', preco: 799.90, quantidade: 8 \},
  { id: 2, modelo: 'Submariner Date', marca: 'Rolex', categoria: 'Analógico', preco: 65000.00, quantidade: 2 \},
  { id: 3, modelo: 'Apple Watch Series 9', marca: 'Apple', categoria: 'Smartwatch', preco: 3499.00, quantidade: 5 \}
];

const form = document.getElementById('form-relogio');
const listaEstoque = document.getElementById('lista-estoque');
const buscaInput = document.getElementById('busca');
const msgVazia = document.getElementById('mensagem-vazia');

// Salva no navegador e atualiza a tela
function salvarERenderizar() {
  localStorage.setItem('estoque_relogios', JSON.stringify(estoque));
  renderizarTabela(buscaInput.value);
  atualizarResumo();
\}

// Formata valores para Real (R\$)
function formatarMoeda(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' \});
\}

// Atualiza os cards do topo
function atualizarResumo() {
  const totalModelos = estoque.length;
  const totalPecas = estoque.reduce((acc, item) => acc + item.quantidade, 0);
  const valorTotal = estoque.reduce((acc, item) => acc + (item.preco * item.quantidade), 0);

  document.getElementById('total-modelos').textContent = totalModelos;
  document.getElementById('total-pecas').textContent = totalPecas;
  document.getElementById('valor-total').textContent = formatarMoeda(valorTotal);
\}

// Renderiza os relógios na tabela
function renderizarTabela(filtro = '') {
  listaEstoque.innerHTML = '';

  const filtrados = estoque.filter(item =>
    item.modelo.toLowerCase().includes(filtro.toLowerCase()) ||
    item.marca.toLowerCase().includes(filtro.toLowerCase())
  );

  msgVazia.style.display = filtrados.length === 0 ? 'block' : 'none';

  filtrados.forEach(item => {
    const tr = document.createElement('tr');
    const alertaEstoque = item.quantidade <= 2 ? 'estoque-baixo' : '';

    tr.innerHTML = `
      <td><strong>\${item.modelo\}</strong></td>
      <td>\${item.marca\}</td>
      <td>\${item.categoria\}</td>
      <td>\${formatarMoeda(item.preco)\}</td>
      <td class="\${alertaEstoque\}">\${item.quantidade\} un.</td>
      <td class="acoes">
        <button class="btn-acao btn-mais" onclick="alterarQtd(\${item.id\}, 1)" title="Adicionar 1">+</button>
        <button class="btn-acao btn-menos" onclick="alterarQtd(\${item.id\}, -1)" title="Remover 1">-</button>
        <button class="btn-acao btn-excluir" onclick="removerItem(\${item.id\})" title="Excluir modelo">X</button>
      </td>
    `;
    listaEstoque.appendChild(tr);
  \});
\}

// Adicionar novo relógio
form.addEventListener('submit', (e) => {
  e.preventDefault();

  const novoRelogio = {
    id: Date.now(),
    modelo: document.getElementById('modelo').value.trim(),
    marca: document.getElementById('marca').value.trim(),
    categoria: document.getElementById('categoria').value,
    quantidade: parseInt(document.getElementById('quantidade').value),
    preco: parseFloat(document.getElementById('preco').value)
  \};

  estoque.push(novoRelogio);
  form.reset();
  salvarERenderizar();
\});

// Aumentar ou diminuir quantidade
function alterarQtd(id, delta) {
  const item = estoque.find(r => r.id === id);
  if (!item) return;

  item.quantidade += delta;
  if (item.quantidade <= 0) {
    removerItem(id);
  \} else {
    salvarERenderizar();
  \}
\}

// Excluir item do estoque
function removerItem(id) {
  estoque = estoque.filter(r => r.id !== id);
  salvarERenderizar();
\}

// Busca em tempo real
buscaInput.addEventListener('input', (e) => {
  renderizarTabela(e.target.value);
\});

// Inicializa a aplicação
salvarERenderizar();$0