let estoque = [];

function buscarProduto(codigo) {
  return estoque.find((produto) => produto.codigo === codigo);
}

function cadastrarProduto() {
  const codigo = Number(prompt("Digite o código do produto:"));
  if (!Number.isInteger(codigo) || codigo <= 0) {
    alert("Código inválido. Informe um número inteiro positivo.");
    return;
  }

  if (buscarProduto(codigo)) {
    alert("Já existe um produto cadastrado com esse código.");
    return;
  }

  const descricao = (prompt("Digite a descrição do produto:") || "").trim();
  if (descricao.length < 2) {
    alert("Descrição inválida. Informe pelo menos 2 caracteres.");
    return;
  }

  const quantidade = Number(prompt("Digite a quantidade inicial:"));
  if (!Number.isInteger(quantidade) || quantidade < 0) {
    alert("Quantidade inválida. Informe um número inteiro maior ou igual a 0.");
    return;
  }

  const valor = Number(prompt("Digite o valor unitário (ex: 29.90):"));
  if (Number.isNaN(valor) || valor < 0) {
    alert("Valor inválido. Informe um número maior ou igual a 0.");
    return;
  }

  estoque.push({
    codigo,
    descricao,
    quantidade,
    valor,
  });

  alert("Produto cadastrado com sucesso!");
}

function listarProdutos() {
  if (estoque.length === 0) {
    alert("Nenhum produto cadastrado no estoque.");
    return;
  }

  const linhas = estoque.map((p) => {
    const valorFormatado = p.valor.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
    return `Código: ${p.codigo} | Descrição: ${p.descricao} | Qtd: ${p.quantidade} | Valor: ${valorFormatado}`;
  });

  console.clear();
  console.log("=== ESTOQUE DE PRODUTOS ===");
  console.table(estoque);
  alert(linhas.join("\n"));
}

function alterarValor() {
  const codigo = Number(prompt("Digite o código do produto para alterar o valor:"));
  const produto = buscarProduto(codigo);

  if (!produto) {
    alert("Produto não encontrado.");
    return;
  }

  const novoValor = Number(prompt(`Valor atual de "${produto.descricao}": R$ ${produto.valor.toFixed(2)}\nDigite o novo valor:`));
  if (Number.isNaN(novoValor) || novoValor < 0) {
    alert("Valor inválido. Informe um número maior ou igual a 0.");
    return;
  }

  produto.valor = novoValor;
  alert("Valor atualizado com sucesso!");
}

function alterarQuantidade() {
  const codigo = Number(prompt("Digite o código do produto para alterar a quantidade:"));
  const produto = buscarProduto(codigo);

  if (!produto) {
    alert("Produto não encontrado.");
    return;
  }

  const novaQuantidade = Number(
    prompt(`Quantidade atual de "${produto.descricao}": ${produto.quantidade}\nDigite a nova quantidade:`)
  );

  if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
    alert("Quantidade inválida. Informe um número inteiro maior ou igual a 0.");
    return;
  }

  produto.quantidade = novaQuantidade;
  alert("Quantidade atualizada com sucesso!");
}

function iniciarSistema() {
  let opcao;

  do {
    opcao = prompt(
      "=== CONTROLE DE ESTOQUE ===\n" +
        "1 - Cadastrar novo produto\n" +
        "2 - Listar produtos cadastrados\n" +
        "3 - Alterar valor de um produto\n" +
        "4 - Alterar quantidade de um produto\n" +
        "0 - Sair\n\n" +
        "Escolha uma opção:"
    );

    if (opcao === null) break;

    switch (opcao.trim()) {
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
      case "0":
        alert("Saindo do sistema...");
        break;
      default:
        alert("Opção inválida.");
    }
  } while (opcao.trim() !== "0");
}

iniciarSistema();