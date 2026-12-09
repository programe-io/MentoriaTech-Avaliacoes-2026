let estoque = [];

// Referências dos elementos do HTML
const formCadastro = document.getElementById("form-cadastro");
const formValor = document.getElementById("form-valor");
const formQuantidade = document.getElementById("form-quantidade");
const tabelaProdutos = document.getElementById("tabela-produtos");
const mensagemVazia = document.getElementById("mensagem-vazia");

// Função para listar os produtos na tabela HTML
function renderizarTabela() {
  tabelaProdutos.innerHTML = "";

  if (estoque.length === 0) {
    mensagemVazia.style.display = "block";
    return;
  }

  mensagemVazia.style.display = "none";

  estoque.forEach((produto) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${produto.codigo}</td>
      <td>${produto.descricao}</td>
      <td>${produto.quantidade}</td>
      <td>R$ ${produto.valor.toFixed(2).replace(".", ",")}</td>
    `;
    tabelaProdutos.appendChild(tr);
  });
}

// 1. Cadastrar um novo produto
formCadastro.addEventListener("submit", (event) => {
  event.preventDefault();

  const codigo = document.getElementById("codigo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const quantidade = parseInt(document.getElementById("quantidade").value);
  const valor = parseFloat(document.getElementById("valor").value);

  // Impede códigos duplicados
  const existe = estoque.some((p) => p.codigo.toLowerCase() === codigo.toLowerCase());
  if (existe) {
    alert("Erro: Já existe um produto com este código!");
    return;
  }

  estoque.push({ codigo, descricao, quantidade, valor });
  formCadastro.reset();
  renderizarTabela();
});

// 3. Alterar o valor de um produto
formValor.addEventListener("submit", (event) => {
  event.preventDefault();

  const codigo = document.getElementById("cod-valor").value.trim();
  const novoValor = parseFloat(document.getElementById("novo-valor").value);

  const produto = estoque.find((p) => p.codigo.toLowerCase() === codigo.toLowerCase());

  if (produto) {
    produto.valor = novoValor;
    formValor.reset();
    renderizarTabela();
    alert("Valor atualizado com sucesso!");
  } else {
    alert("Produto não encontrado!");
  }
});

// 4. Alterar a quantidade de um produto
formQuantidade.addEventListener("submit", (event) => {
  event.preventDefault();

  const codigo = document.getElementById("cod-qtd").value.trim();
  const novaQtd = parseInt(document.getElementById("nova-qtd").value);

  const produto = estoque.find((p) => p.codigo.toLowerCase() === codigo.toLowerCase());

  if (produto) {
    produto.quantidade = novaQtd;
    formQuantidade.reset();
    renderizarTabela();
    alert("Quantidade atualizada com sucesso!");
  } else {
    alert("Produto não encontrado!");
  }
});
