
let estoque = [];

function cadastrarProduto() {
  let codigo = prompt("Digite o código do produto:");
  
  let produtoExistente = estoque.find(p => p.codigo === codigo);
  if (produtoExistente) {
    alert("Erro: Já existe um produto com este código.");
    return;
  }

  let descricao = prompt("Digite a descrição do produto:");
  let quantidade = parseInt(prompt("Digite a quantidade em estoque:"));
  let valor = parseFloat(prompt("Digite o valor unitário (R$):"));

  let novoProduto = {
    codigo: codigo,
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  };

  estoque.push(novoProduto);
  alert("Produto cadastrado com sucesso!");
}

function listarProdutos() {
  if (estoque.length === 0) {
    alert("O estoque está vazio.");
    return;
  }

  let lista = "--- PRODUTOS EM ESTOQUE ---\n";
  estoque.forEach(produto => {
    lista += `Código: ${produto.codigo} | Descrição: ${produto.descricao} | Qtd: ${produto.quantidade} | Valor: R$ ${produto.valor.toFixed(2)}\n`;
  });

  alert(lista);
  console.log(lista);
}

function alterarValor() {
  let codigo = prompt("Digite o código do produto para alterar o valor:");
  let produto = estoque.find(p => p.codigo === codigo);

  if (produto) {
    let novoValor = parseFloat(prompt(`Valor atual: R$ ${produto.valor.toFixed(2)}\nDigite o novo valor:`));
    produto.valor = novoValor;
    alert("Valor atualizado com sucesso!");
  } else {
    alert("Produto não encontrado!");
  }
}

function alterarQuantidade() {
  let codigo = prompt("Digite o código do produto para alterar a quantidade:");
  let produto = estoque.find(p => p.codigo === codigo);

  if (produto) {
    let novaQuantidade = parseInt(prompt(`Quantidade atual: ${produto.quantidade}\nDigite a nova quantidade:`));
    produto.quantidade = novaQuantidade;
    alert("Quantidade atualizada com sucesso!");
  } else {
    alert("Produto não encontrado!");
  }
}

let opcao = "";

while (opcao !== "5") {
  opcao = prompt(
    "SISTEMA DE ESTOQUE\n" +
    "1 - Cadastrar um novo produto\n" +
    "2 - Listar os produtos cadastrados\n" +
    "3 - Alterar o valor de um produto\n" +
    "4 - Alterar a quantidade de um produto\n" +
    "5 - Sair"
  );

  switch (opcao) {
    case "1":
      cadastrarProduto();
      break;
    case "2":
      listarProdutos();
      break;
    case "3":
      alterarValor();
      break;
    case "4":
      alterarQuantidade();
      break;
    case "5":
      alert("Encerrando o sistema...");
      break;
    default:
      alert("Opção inválida! Tente novamente.");
  }
}
