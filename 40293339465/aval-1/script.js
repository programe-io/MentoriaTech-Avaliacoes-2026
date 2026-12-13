
// Lista (Array) de Produtos
let produtos = [];

// Função de Validação do Produto:
function validarProduto(descricao, quantidade, valor) {
   if (descricao.length < 5) {
    throw new Error("Descricao deve ter no min. cinco cracteres");
  }

  if (quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero ");
  }

  if (valor < 0) {
    throw new Error("Valor deve ser maior igual a zero");
  }
}

// Função de Cadastro dos Produtos:
function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao,quantidade,valor);
  
  let novoProduto = {
    "codigo": produtos.length + 1,
    "descricao": descricao,
    "quantidade": quantidade,
    "valor": valor
    
  }
  produtos.push(novoProduto);
}

// Função de Listagem dos Produtos:
function listarProdutos() {
  console.log(produtos);
}

// Função de Atualização do Valor:
function  atualizarValor(codigoProduto, novoValor) {
  if (novoValor < 0) {
    throw new Error("Valor deve ser maior igual a zero");
  }
  const produto = produtos.find(prod => prod.codigo === codigoProduto);

  if (produto) {
    produto.valor = novoValor;
  }
  else{
    throw new Error("Produto nao encontrado");
  }
}

// Função de Atualização da Quantidade:
function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (novaQuantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }
  const produto = produtos.find(prod => prod.codigo === codigoProduto);
  
  if (produto) {
    produto.quantidade += novaQuantidade;
  }
  else{
    throw new Error("Produto nao encontrado ");
  }
}


//---EXECUÇÃO DO CÓDIGO --------------------------------------------
listarProdutos();
cadastrarProduto("Samsung Galaxy A07", 10 , 749.99);
cadastrarProduto("Pino do coquilho traseiro do guindaste Zulaine 75", 1, 99999.99);
listarProdutos();
atualizarValor(2, 97);
listarProdutos();
atualizarQuantidade(1, 6)
listarProdutos();







