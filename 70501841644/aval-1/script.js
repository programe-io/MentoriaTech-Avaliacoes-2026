const estoque = [];
let ultimoCodigo = 0;

function gerarCodigo() {
  return ++ultimoCodigo;
}

function cadastrarProduto(descricao, quantidade, valor) {
  const descricaoLimpa = descricao.trim();
  const qtdNum = Number(quantidade);
  const valorNum = Number(valor);

  if (!descricaoLimpa || Number.isNaN(qtdNum) || qtdNum < 0 || Number.isNaN(valorNum) || valorNum < 0) {
    console.log("Erro: informe uma descrição válida e quantidade/valor maiores ou iguais a zero.");
    return null;
  }

  const produto = {
    codigo: gerarCodigo(),
    descricao: descricaoLimpa,
    quantidade: qtdNum,
    valor: valorNum
  };

  estoque.push(produto);
  console.log(`Produto cadastrado com sucesso! Código: ${produto.codigo}`);
  return produto;
}

function listarProdutos() {
  if (estoque.length === 0) {
    console.log("Nenhum produto cadastrado no estoque.");
    return;
  }

  console.log("\n=== PRODUTOS EM ESTOQUE ===");
  estoque.forEach((produto) => {
    const valorFormatado = produto.valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
    console.log(
      `Código: ${produto.codigo} | Descrição: ${produto.descricao} | Qtd: ${produto.quantidade} | Valor: ${valorFormatado}`
    );
  });
}

function alterarValor(codigo, novoValor) {
  const produto = estoque.find((item) => item.codigo === Number(codigo));
  const valorNum = Number(novoValor);

  if (!produto) {
    console.log(`Produto com código ${codigo} não encontrado.`);
    return false;
  }

  if (Number.isNaN(valorNum) || valorNum < 0) {
    console.log("Erro: o novo valor deve ser um número maior ou igual a zero.");
    return false;
  }

  produto.valor = valorNum;
  console.log(`Valor do produto #${produto.codigo} (${produto.descricao}) atualizado para R$ ${produto.valor.toFixed(2)}.`);
  return true;
}

function alterarQuantidade(codigo, novaQuantidade) {
  const produto = estoque.find((item) => item.codigo === Number(codigo));
  const qtdNum = Number(novaQuantidade);

  if (!produto) {
    console.log(`Produto com código ${codigo} não encontrado.`);
    return false;
  }

  if (Number.isNaN(qtdNum) || qtdNum < 0) {
    console.log("Erro: a nova quantidade deve ser um número maior ou igual a zero.");
    return false;
  }

  produto.quantidade = qtdNum;
  console.log(`Quantidade do produto #${produto.codigo} (${produto.descricao}) atualizada para ${produto.quantidade}.`);
  return true;
}

// --- Exemplo de uso ---
cadastrarProduto("Teclado Mecânico", 15, 249.90);
cadastrarProduto("Mouse Sem Fio", 30, 89.50);
listarProdutos();

alterarValor(1, 279.90);
alterarQuantidade(2, 22);
listarProdutos();
