
const CHAVE = "sistema_estoque";

export function carregarProdutos() {
  return JSON.parse(localStorage.getItem(CHAVE)) || [];
}

function salvarProdutos(produtos) {
  localStorage.setItem(CHAVE, JSON.stringify(produtos));
}

export function adicionarProduto(produto) {
  const produtos = carregarProdutos();

  produtos.push({
    id: crypto.randomUUID(),
    ...produto
  });

  salvarProdutos(produtos);
}

export function atualizarProduto(id, dados) {
  const produtos = carregarProdutos();

  const atualizados = produtos.map(produto =>
    produto.id === id
      ? { ...produto, ...dados }
      : produto
  );

  salvarProdutos(atualizados);
}

export function excluirProduto(id) {
  const produtos = carregarProdutos();

  const filtrados = produtos.filter(
    produto => produto.id !== id
  );

  salvarProdutos(filtrados);
}
