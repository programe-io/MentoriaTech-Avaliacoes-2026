// Lista inicial para armazenar os produtos cadastrados
let estoque = [];

// Função para cadastrar um novo produto
function cadastrarProduto() {
  let codigo = prompt("Digite o código do produto:");
  
  // Verifica se o código já existe no estoque
  let existe = estoque.some(produto => produto.codigo === codigo);
  if (existe) {
    alert("Erro: Já existe um produto com este código.");
    return;
  }

  let descricao = prompt("Digite a descrição do produto:");
  let quantidade = parseInt(prompt("Digite a quantidade em estoque:"));
  let valor = parseFloat(prompt("Digite o valor unitário (R$):"));

  // Validação básica dos números informados
  if (isNaN(quantidade) || isNaN(valor) || quantidade < 0 || valor < 0) {
    alert("Erro: Quantidade ou valor inválido.");
    return;
  }

  // Adiciona o novo objeto ao array de estoque
  estoque.push({
    codigo: codigo,
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  });

  alert("Produto cadastrado com sucesso!");
}

// Função para listar todos os produtos
function listarProdutos() {
  if (estoque.length === 0) {
    alert("O estoque está vazio.");
    return;
  }

  let lista = "--- PRODUTOS EM ESTOQUE ---\n\n";
  estoque.forEach(produto => {
    lista += `Código: ${produto.codigo} | Descrição: ${produto.descricao} | Qtd: ${produto.quantidade} | Valor: R$ ${produto.valor.toFixed(2)}\n`;
  });

  alert(lista);
}

// Função para alterar o valor de um produto pelo código
function alterarValor() {
  let codigo = prompt("Digite o código do produto que deseja alterar o valor:");
  let produto = estoque.find(p => p.codigo === codigo);

  if (!produto) {
    alert("Produto não encontrado.");
    return;
  }

  let novoValor = parseFloat(prompt(`Valor atual de "${produto.descricao}": R$ ${produto.valor.toFixed(2)}\nDigite o novo valor:`));

  if (isNaN(novoValor) || novoValor < 0) {
    alert("Valor inválido.");
    return;
  }

  produto.valor = novoValor;
  alert("Valor atualizado com sucesso!");
}

// Função para alterar a quantidade de um produto pelo código
function alterarQuantidade() {
  let codigo = prompt("Digite o código do produto que deseja alterar a quantidade:");
  let produto = estoque.find(p => p.codigo === codigo);

  if (!produto) {
    alert("Produto não encontrado.");
    return;
  }

  let novaQuantidade = parseInt(prompt(`Quantidade atual de "${produto.descricao}": ${produto.quantidade}\nDigite a nova quantidade:`));

  if (isNaN(novaQuantidade) || novaQuantidade < 0) {
    alert("Quantidade inválida.");
    return;
  }

  produto.quantidade = novaQuantidade;
  alert("Quantidade atualizada com sucesso!");
}

// Menu principal do sistema
function iniciarSistema() {
  let opcao = "";

  while (opcao !== "5") {
    opcao = prompt(
      "=== SISTEMA DE ESTOQUE ===\n\n" +
      "1 - Cadastrar um novo produto\n" +
      "2 - Listar os produtos cadastrados\n" +
      "3 - Alterar o valor de um produto\n" +
      "4 - Alterar a quantidade de um produto\n" +
      "5 - Sair\n\n" +
      "Escolha uma opção:"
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
}

// Inicia a execução do algoritmo
iniciarSistema();
