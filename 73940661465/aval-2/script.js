let produtos = [];

// VALIDAR PRODUTO
function validarProduto(descricao, quantidade, valor) {
  if (typeof descricao !== "string" || descricao.length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }

  if (quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  if (valor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
}

// CADASTRAR PRODUTO
function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  let novoProduto = {
    codigo: produtos.length + 1,
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);

  console.log("Produto cadastrado com sucesso!");
}

// LISTAR PRODUTOS
function listarProdutos() {
  if (produtos.length === 0) {
    console.log("Nenhum produto cadastrado.");
    return;
  }

  console.log("=== LISTA DE PRODUTOS ===");
  console.log(produtos);
}

// BUSCAR PRODUTO
function buscarProduto(codigoProduto) {
  const produto = produtos.find(
    (prod) => prod.codigo === codigoProduto
  );

  if (produto) {
    console.log("Produto encontrado:");
    console.log(produto);
    return produto;
  }

  throw new Error("Produto não encontrado");
}

// ATUALIZAR VALOR
function atualizarValor(codigoProduto, novoValor) {
  if (novoValor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }

  const produto = produtos.find(
    (prod) => prod.codigo === codigoProduto
  );

  if (produto) {
    produto.valor = novoValor;
    console.log("Valor atualizado com sucesso!");
  } else {
    throw new Error("Produto não encontrado");
  }
}

// ATUALIZAR ESTOQUE
function atualizarEstoque(codigoProduto, novaQuantidade) {
  if (novaQuantidade < 0) {
    throw new Error("Quantidade não pode ser negativa");
  }

  const produto = produtos.find(
    (prod) => prod.codigo === codigoProduto
  );

  if (produto) {
    produto.quantidade = novaQuantidade;
    console.log("Estoque atualizado com sucesso!");
  } else {
    throw new Error("Produto não encontrado");
  }
}

// REMOVER PRODUTO
function removerProduto(codigoProduto) {
  const indice = produtos.findIndex(
    (prod) => prod.codigo === codigoProduto
  );

  if (indice !== -1) {
    produtos.splice(indice, 1);
    console.log("Produto removido com sucesso!");
  } else {
    throw new Error("Produto não encontrado");
  }
}

// CALCULAR VALOR TOTAL DO ESTOQUE
function calcularEstoque() {
  let total = 0;

  produtos.forEach((produto) => {
    total += produto.quantidade * produto.valor;
  });

  console.log("Valor total do estoque: R$", total.toFixed(2));

  return total;
}

// LISTAR PRODUTOS COM ESTOQUE BAIXO
function produtosEstoqueBaixo() {
  const estoqueBaixo = produtos.filter(
    (produto) => produto.quantidade <= 5
  );

  console.log("=== PRODUTOS COM ESTOQUE BAIXO ===");
  console.log(estoqueBaixo);

  return estoqueBaixo;
}