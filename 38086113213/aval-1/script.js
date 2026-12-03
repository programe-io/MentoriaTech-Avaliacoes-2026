let estoque = [];

function listarProdutos() {
  const tabelaProdutos = document.getElementById("tabela-produtos");
  tabelaProdutos.innerHTML = "";

  if (estoque.length === 0) {
    tabelaProdutos.innerHTML = `<tr><td colspan="4" style="text-align:center;">Nenhum produto cadastrado.</td></tr>`;
    return;
  }

  estoque.forEach((produto) => {
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td><strong>${produto.codigo}</strong></td>
      <td>${produto.descricao}</td>
      <td>${produto.quantidade}</td>
      <td>R$ ${produto.valor.toFixed(2)}</td>
    `;
    tabelaProdutos.appendChild(linha);
  });
}

function cadastrarProduto() {
  const codigo = document.getElementById("codigo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const quantidade = parseInt(document.getElementById("quantidade").value, 10);
  const valor = parseFloat(document.getElementById("valor").value);

  if (!codigo || !descricao || isNaN(quantidade) || isNaN(valor)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  if (estoque.some((p) => p.codigo === codigo)) {
    alert("Erro: Já existe um produto cadastrado com esse código!");
    return;
  }

  estoque.push({ codigo, descricao, quantidade, valor });

  document.getElementById("codigo").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("quantidade").value = "";
  document.getElementById("valor").value = "";

  listarProdutos();
}

function alterarValor() {
  const codigo = document.getElementById("cod-valor").value.trim();
  const novoValor = parseFloat(document.getElementById("novo-valor").value);

  const produto = estoque.find((p) => p.codigo === codigo);

  if (!produto) {
    alert("Produto não encontrado!");
    return;
  }

  if (isNaN(novoValor) || novoValor < 0) {
    alert("Digite um valor válido!");
    return;
  }

  produto.valor = novoValor;
  document.getElementById("cod-valor").value = "";
  document.getElementById("novo-valor").value = "";
  listarProdutos();
}

function alterarQuantidade() {
  const codigo = document.getElementById("cod-qtd").value.trim();
  const novaQuantidade = parseInt(document.getElementById("nova-qtd").value, 10);

  const produto = estoque.find((p) => p.codigo === codigo);

  if (!produto) {
    alert("Produto não encontrado!");
    return;
  }

  if (isNaN(novaQuantidade) || novaQuantidade < 0) {
    alert("Digite uma quantidade válida!");
    return;
  }

  produto.quantidade = novaQuantidade;
  document.getElementById("cod-qtd").value = "";
  document.getElementById("nova-qtd").value = "";
  listarProdutos();
}

listarProdutos();