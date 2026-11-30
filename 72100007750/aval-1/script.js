let produtos = [];

function validarProduto(descricao, quantidade, valor) {
  if (typeof descricao !== "string" || descricao.trim().length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }

  if (typeof quantidade !== "number" || !Number.isFinite(quantidade) || quantidade < 1) {
    throw new Error("Quantidade deve ser um número maior que zero");
  }

  if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0) {
    throw new Error("Valor deve ser um número maior ou igual a zero");
  }
}

function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  let novoProduto = {
    codigo: produtos.length + 1,
    descricao: descricao.trim(),
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);
  return novoProduto; // opcional, mas útil
}

function listarProdutos() {
  console.log(produtos);
}

function atualizarValor(codigoProduto, novoValor) {
  if (typeof novoValor !== "number" || !Number.isFinite(novoValor) || novoValor < 0) {
    throw new Error("Valor deve ser um número maior ou igual a zero");
  }

  const produto = produtos.find(
    (prod) => prod.codigo === codigoProduto
  );

  if (produto) {
    produto.valor = novoValor;
  } else {
    throw new Error("Produto não encontrado");
  }
}
