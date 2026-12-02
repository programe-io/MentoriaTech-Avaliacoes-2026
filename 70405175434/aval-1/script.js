javascript
// Lista inicial de produtos no estoque
let estoque = [
  { id: 1, modelo: "Ultraboost Light", marca: "Adidas", tamanho: 41, quantidade: 8, preco: 799.90 \},
  { id: 2, modelo: "Gel-Nimbus 25", marca: "Asics", tamanho: 40, quantidade: 2, preco: 899.90 \},
  { id: 3, modelo: "Corre 3", marca: "Olympikus", tamanho: 42, quantidade: 12, preco: 499.90 \}
];

const formProduto = document.getElementById("form-produto");
const listaEstoque = document.getElementById("lista-estoque");
const totalParesEl = document.getElementById("total-pares");
const valorTotalEl = document.getElementById("valor-total");

// Formata valores para Real (R\$)
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" \});
\}

// Renderiza a tabela e atualiza os indicadores
function atualizarTela() {
  listaEstoque.innerHTML = "";

  let totalPares = 0;
  let valorTotal = 0;

  estoque.forEach((item) => {
    totalPares += item.quantidade;
    valorTotal += item.quantidade * item.preco;

    const tr = document.createElement("tr");
    const classeAlerta = item.quantidade < 3 ? "estoque-baixo" : "";

    tr.innerHTML = `
      <td>\${item.modelo\}</td>
      <td>\${item.marca\}</td>
      <td>\${item.tamanho\}</td>
      <td class="\${classeAlerta\}">\${item.quantidade\} \${item.quantidade < 3 ? "(Baixo)" : ""\}</td>
      <td>\${formatarMoeda(item.preco)\}</td>
      <td class="acoes">
        <button class="btn-acao btn-mais" onclick="alterarQuantidade(\${item.id\}, 1)" title="Entrada (+1)">+</button>
        <button class="btn-acao btn-menos" onclick="alterarQuantidade(\${item.id\}, -1)" title="Saída (-1)">-</button>
        <button class="btn-acao btn-excluir" onclick="removerProduto(\${item.id\})" title="Excluir">X</button>
      </td>
    `;

    listaEstoque.appendChild(tr);
  \});

  totalParesEl.textContent = totalPares;
  valorTotalEl.textContent = formatarMoeda(valorTotal);
\}

// Cadastra novo tênis no estoque
formProduto.addEventListener("submit", function (event) {
  event.preventDefault();

  const modelo = document.getElementById("modelo").value.trim();
  const marca = document.getElementById("marca").value;
  const tamanho = Number(document.getElementById("tamanho").value);
  const quantidade = Number(document.getElementById("quantidade").value);
  const preco = Number(document.getElementById("preco").value);

  // Verifica se já existe o mesmo modelo e numeração para somar ao estoque
  const produtoExistente = estoque.find(
    (p) => p.modelo.toLowerCase() === modelo.toLowerCase() && p.marca === marca && p.tamanho === tamanho
  );

  if (produtoExistente) {
    produtoExistente.quantidade += quantidade;
    produtoExistente.preco = preco;
  \} else {
    estoque.push({
      id: Date.now(),
      modelo,
      marca,
      tamanho,
      quantidade,
      preco
    \});
  \}

  formProduto.reset();
  atualizarTela();
\});

// Aumenta ou diminui a quantidade em estoque
function alterarQuantidade(id, delta) {
  const produto = estoque.find((p) => p.id === id);
  if (!produto) return;

  produto.quantidade += delta;

  if (produto.quantidade <= 0) {
    removerProduto(id);
  \} else {
    atualizarTela();
  \}
\}

// Remove o item da lista
function removerProduto(id) {
  estoque = estoque.filter((p) => p.id !== id);
  atualizarTela();
\}

// Inicializa a visualização
atualizarTela();$0