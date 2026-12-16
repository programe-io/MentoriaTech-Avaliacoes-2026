// 4. Criação da lista de produtos
let produtos = [];

// 6, 7, 8 e 9. Função para validar produto
function validarProduto(descricao, quantidade, valor) {
  if (descricao.trim().length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }

  if (quantidade < 1 || isNaN(quantidade)) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  if (valor < 0 || isNaN(valor)) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
}

// 10, 11, 12 e 13. Função para cadastrar produto
function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  let novoProduto = {
    codigo: produtos.length + 1,
    descricao: descricao.trim(),
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);
}

// 14. Função para listar produtos (no console e na tela)
function listarProdutos() {
  console.log(produtos);

  const tbody = document.getElementById("lista-produtos");
  tbody.innerHTML = "";

  if (produtos.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="vazio">Nenhum produto cadastrado no estoque.</td></tr>`;
    return;
  }

  produtos.forEach((prod) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>#${prod.codigo}</strong></td>
      <td>${prod.descricao}</td>
      <td>${prod.quantidade} un.</td>
      <td>R$ ${prod.valor.toFixed(2).replace(".", ",")}</td>
    `;
    tbody.appendChild(tr);
  });
}

// 16, 17 e 18. Função para atualizar o valor do produto (substitui o valor)
function atualizarValor(codigoProduto, novoValor) {
  if (novoValor < 0 || isNaN(novoValor)) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }

  const produto = produtos.find((prod) => prod.codigo === codigoProduto);

  if (produto) {
    produto.valor = novoValor;
  } else {
    throw new Error("Produto não encontrado");
  }
}

// 19 e 20. Função para atualizar a quantidade do produto (soma ao estoque)
function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (novaQuantidade < 1 || isNaN(novaQuantidade)) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  const produto = produtos.find((prod) => prod.codigo === codigoProduto);

  if (produto) {
    produto.quantidade = produto.quantidade + novaQuantidade;
  } else {
    throw new Error("Produto não encontrado");
  }
}

// --- INTEGRAÇÃO COM A INTERFACE (DOM) ---

function exibirMensagem(texto, tipo) {
  const divMsg = document.getElementById("mensagem");
  divMsg.textContent = texto;
  divMsg.className = `mensagem ${tipo}`;

  setTimeout(() => {
    divMsg.classList.add("oculto");
  }, 4000);
}

// Evento: Cadastrar Produto
document.getElementById("form-cadastro").addEventListener("submit", (e) => {
  e.preventDefault();
  const descricao = document.getElementById("descricao").value;
  const quantidade = parseInt(document.getElementById("quantidade").value, 10);
  const valor = parseFloat(document.getElementById("valor").value);

  try {
    cadastrarProduto(descricao, quantidade, valor);
    listarProdutos();
    exibirMensagem("Produto cadastrado com sucesso!", "sucesso");
    e.target.reset();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

// Evento: Atualizar Valor
document.getElementById("form-valor").addEventListener("submit", (e) => {
  e.preventDefault();
  const codigo = parseInt(document.getElementById("cod-valor").value, 10);
  const novoValor = parseFloat(document.getElementById("novo-valor").value);

  try {
    atualizarValor(codigo, novoValor);
    listarProdutos();
    exibirMensagem(`Valor do produto #${codigo} atualizado com sucesso!`, "sucesso");
    e.target.reset();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

// Evento: Atualizar Quantidade
document.getElementById("form-quantidade").addEventListener("submit", (e) => {
  e.preventDefault();
  const codigo = parseInt(document.getElementById("cod-qtd").value, 10);
  const novaQuantidade = parseInt(document.getElementById("nova-qtd").value, 10);

  try {
    atualizarQuantidade(codigo, novaQuantidade);
    listarProdutos();
    exibirMensagem(`Quantidade adicionada ao produto #${codigo}!`, "sucesso");
    e.target.reset();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});