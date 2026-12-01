const CHAVE_STORAGE = "sistema_estoque_v1";
let produtos = JSON.parse(localStorage.getItem(CHAVE_STORAGE)) || [];

const form = document.getElementById("form-produto");
const corpoTabela = document.getElementById("corpo-tabela");
const buscaInput = document.getElementById("busca");
const limparTudoBtn = document.getElementById("limpar-tudo");

const totalItensEl = document.getElementById("total-itens");
const totalUnidadesEl = document.getElementById("total-unidades");
const valorTotalEl = document.getElementById("valor-total");

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function salvar() {
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(produtos));
  renderizar();
}

function atualizarResumo(lista) {
  const totalProdutos = lista.length;
  const totalUnidades = lista.reduce((acc, item) => acc + item.quantidade, 0);
  const valorTotal = lista.reduce(
    (acc, item) => acc + item.quantidade * item.preco,
    0
  );

  totalItensEl.textContent = totalProdutos;
  totalUnidadesEl.textContent = totalUnidades;
  valorTotalEl.textContent = formatarMoeda(valorTotal);
}

function alterarQuantidade(id, delta) {
  produtos = produtos.map((item) => {
    if (item.id !== id) return item;
    const novaQtd = item.quantidade + delta;
    if (novaQtd < 0) return item;
    return { ...item, quantidade: novaQtd };
  });
  salvar();
}

function removerProduto(id) {
  produtos = produtos.filter((item) => item.id !== id);
  salvar();
}

function renderizar() {
  const termo = buscaInput.value.trim().toLowerCase();
  const filtrados = produtos.filter(
    (p) =>
      p.nome.toLowerCase().includes(termo) ||
      p.categoria.toLowerCase().includes(termo)
  );

  atualizarResumo(filtrados);
  corpoTabela.innerHTML = "";

  if (filtrados.length === 0) {
    corpoTabela.innerHTML = `
      <tr>
        <td colspan="6">Nenhum produto encontrado.</td>
      </tr>
    `;
    return;
  }

  filtrados.forEach((produto) => {
    const subtotal = produto.quantidade * produto.preco;
    const classeQtd = produto.quantidade <= 3 ? "estoque-baixo" : "";

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${produto.nome}</td>
      <td>${produto.categoria}</td>
      <td class="${classeQtd}">${produto.quantidade}</td>
      <td>${formatarMoeda(produto.preco)}</td>
      <td>${formatarMoeda(subtotal)}</td>
      <td>
        <div class="grupo-botoes">
          <button class="btn-acao" onclick="alterarQuantidade(${produto.id}, 1)">+1</button>
          <button class="btn-acao" onclick="alterarQuantidade(${produto.id}, -1)">-1</button>
          <button class="btn-perigo" onclick="removerProduto(${produto.id})">Excluir</button>
        </div>
      </td>
    `;
    corpoTabela.appendChild(tr);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const nome = document.getElementById("nome").value.trim();
  const categoria = document.getElementById("categoria").value.trim();
  const quantidade = parseInt(document.getElementById("quantidade").value, 10);
  const preco = parseFloat(document.getElementById("preco").value);

  if (!nome || !categoria || isNaN(quantidade) || isNaN(preco)) return;

  produtos.push({
    id: Date.now(),
    nome,
    categoria,
    quantidade,
    preco,
  });

  form.reset();
  salvar();
});

buscaInput.addEventListener("input", renderizar);

limparTudoBtn.addEventListener("click", () => {
  if (produtos.length === 0) return;
  produtos = [];
  salvar();
});

renderizar();