// Lista que armazena os produtos.
const produtos = [];

const formCadastro = document.getElementById("formCadastro");
const listaProdutos = document.getElementById("listaProdutos");
const totalProdutos = document.getElementById("totalProdutos");
const mensagem = document.getElementById("mensagem");

// Formata os valores em reais.
function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

// Mostra mensagens para o usuário.
function mostrarMensagem(texto, tipo) {
  mensagem.textContent = texto;
  mensagem.className = `message ${tipo}`;
}

// Lista os produtos cadastrados.
function listarProdutos() {
  listaProdutos.innerHTML = "";

  if (produtos.length === 0) {
    listaProdutos.innerHTML =
      '<tr><td colspan="5" class="empty">Nenhum produto cadastrado ainda.</td></tr>';
  } else {
    produtos.forEach((produto) => {
      const linha = document.createElement("tr");

      const dados = [
        produto.codigo,
        produto.descricao,
        produto.quantidade,
        formatarMoeda(produto.valor),
        formatarMoeda(produto.quantidade * produto.valor)
      ];

      dados.forEach((dado) => {
        const celula = document.createElement("td");
        celula.textContent = dado;
        linha.appendChild(celula);
      });

      listaProdutos.appendChild(linha);
    });
  }

  totalProdutos.textContent =
    `${produtos.length} ${produtos.length === 1 ? "produto" : "produtos"}`;
}

// Busca um produto pelo código.
function buscarProduto(codigo) {
  return produtos.find(
    (produto) =>
      produto.codigo.toLowerCase() === codigo.trim().toLowerCase()
  );
}

// CADASTRAR PRODUTO.
formCadastro.addEventListener("submit", function(event) {
  event.preventDefault();

  const codigo = document.getElementById("codigo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const quantidade = Number(document.getElementById("quantidade").value);
  const valor = Number(document.getElementById("valor").value);

  if (!codigo || !descricao) {
    mostrarMensagem("Preencha todos os campos.", "error");
    return;
  }

  if (produtos.some((produto) =>
    produto.codigo.toLowerCase() === codigo.toLowerCase()
  )) {
    mostrarMensagem("Código já cadastrado!", "error");
    return;
  }

  if (!Number.isInteger(quantidade) || quantidade < 0 ||
      !Number.isFinite(valor) || valor < 0) {
    mostrarMensagem("Informe valores válidos.", "error");
    return;
  }

  const novoProduto = {
    codigo,
    descricao,
    quantidade,
    valor
  };

  produtos.push(novoProduto);

  listarProdutos();
  formCadastro.reset();

  mostrarMensagem("Produto cadastrado com sucesso!", "success");
});

// ALTERAR VALOR DO PRODUTO.
document.getElementById("btnValor").addEventListener("click", function() {
  const codigo = document.getElementById("codigoAlteracao").value.trim();
  const campoValor = document.getElementById("novoValor").value;

  if (!codigo || campoValor === "") {
    mostrarMensagem("Informe o código e o novo valor.", "error");
    return;
  }

  const novoValor = Number(campoValor);

  if (!Number.isFinite(novoValor) || novoValor < 0) {
    mostrarMensagem("Informe um valor válido.", "error");
    return;
  }

  const produto = buscarProduto(codigo);

  if (!produto) {
    mostrarMensagem("Produto não encontrado!", "error");
    return;
  }

  produto.valor = novoValor;

  listarProdutos();

  document.getElementById("novoValor").value = "";

  mostrarMensagem("Valor alterado com sucesso!", "success");
});

// ALTERAR QUANTIDADE DO PRODUTO.
document.getElementById("btnQuantidade").addEventListener("click", function() {
  const codigo = document.getElementById("codigoAlteracao").value.trim();
  const campoQuantidade = document.getElementById("novaQuantidade").value;

  if (!codigo || campoQuantidade === "") {
    mostrarMensagem("Informe o código e a nova quantidade.", "error");
    return;
  }

  const novaQuantidade = Number(campoQuantidade);

  if (!Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
    mostrarMensagem("Informe uma quantidade válida.", "error");
    return;
  }

  const produto = buscarProduto(codigo);

  if (!produto) {
    mostrarMensagem("Produto não encontrado!", "error");
    return;
  }

  produto.quantidade = novaQuantidade;

  listarProdutos();

  document.getElementById("novaQuantidade").value = "";

  mostrarMensagem("Quantidade alterada com sucesso!", "success");
});

// Inicializa a listagem.
listarProdutos();