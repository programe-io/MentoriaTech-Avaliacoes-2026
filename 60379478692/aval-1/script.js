// Lista inicial de produtos[cite: 3]
let produtos = [];

// Função auxiliar de busca por código (melhoria sugerida)
function buscarProdutoPorCodigo(codigoProduto) {
  return produtos.find((prod) => prod.codigo === codigoProduto);
}

// Função de validação dos dados de entrada[cite: 4, 5, 6]
function validarProduto(descricao, quantidade, valor) {
  if (!descricao || descricao.length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }
  if (quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  if (valor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
}

// Função para cadastrar um novo produto[cite: 7]
function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  let novoProduto = {
    codigo: produtos.length + 1,
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);
}

// Função para listar todos os produtos cadastrados[cite: 10]
function listarProdutos() {
  console.log("=== ESTOQUE ATUAL ===");
  console.log(produtos);
}

// Função para atualizar o valor (substitui o valor atual)[cite: 12, 15]
function atualizarValor(codigoProduto, novoValor) {
  if (novoValor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }

  const produto = buscarProdutoPorCodigo(codigoProduto);

  if (produto) {
    produto.valor = novoValor;
  } else {
    throw new Error("Produto não encontrado");
  }
}

// Função para atualizar a quantidade (soma ao estoque existente)[cite: 14, 15]
function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (novaQuantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  const produto = buscarProdutoPorCodigo(codigoProduto);

  if (produto) {
    produto.quantidade = produto.quantidade + novaQuantidade;
  } else {
    throw new Error("Produto não encontrado");
  }
}

// ==========================================
// TESTES DE EXECUÇÃO (Conforme a aula)[cite: 10, 11, 14, 15]
// ==========================================
try {
  // 1. Cadastrando produtos válidos
  cadastrarProduto("Cadeira gamer", 12, 699);
  cadastrarProduto("Mouse Logitech", 38, 99);
  listarProdutos();

  // 2. Atualizando o valor do produto de código 2
  atualizarValor(2, 97);

  // 3. Adicionando 3 unidades ao produto de código 1 (passa de 12 para 15)
  atualizarQuantidade(1, 3);

  listarProdutos();

  // Exemplo de teste de erro (descomente para testar):
  // cadastrarProduto("TV", 5, 1200); // Erro: descrição curta
  // atualizarValor(99, 50); // Erro: produto não encontrado
} catch (erro) {
  console.error("Erro na operação:", erro.message);
}