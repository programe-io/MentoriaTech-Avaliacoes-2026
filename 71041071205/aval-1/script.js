
// lista (Array) de produtos
let produtos = [];

function validarproduto(descricao, quantidade, valor){
  if(descricao.length < 5){
    throw new Error("descricao deve ter no minimo cinco caracteres");
  }
  if(quatidade < 1){
    throw new Error("quantidade deve ser maior que zero");
  }
  if(valor < 0){
    throw new Error("valor deve maior igual a zero");
  }
}

function cadastraproduto(descricao,quantidade, valor){
  validarproduto(descricao,quatidade,valor);
  let novoproduto = {
    "codigo": produtos.length + 1,
    "descricao": descricao,
     "quatidade": quatidade,
     "valor": valor
  }
produtos.push(novoproduto);
}

function listarprodutos(){
  console.log(produtos);
}

function atualizarvalor(codigoproduto, novovalor){
if(novovalor < 0){
  throw new Error("valor deve maior igual a zero");
}

  const produto = produtos.find(prod.codigo === codigoproduto);

  if(produto){
     produto.valor = novovalor;
  }
  else{
    throw new Error("produto nao encontrado");
  }
}

function atualizarquantidade(codigoproduto, novaquatidade){

}


