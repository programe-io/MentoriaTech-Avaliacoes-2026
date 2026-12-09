let produtos = [];

function validarProduto(descricao, quantidade, valor) {
  if (typeof descricao !== "string" || descricao.trim().length < 5) {
    throw new Error("Descrição deve ter no mínimo cinco caracteres.");
  }
  if (Number.isNaN(quantidade) || quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero.");
  }
  if (Number.isNaN(valor) || valor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero.");
  }
}

function cadastrarProduto(descricao, quantidade, valor) {
  const descLimpa = descricao.trim();
  const qtdNum = Number(quantidade);
  const valorNum = Number(valor);

  validarProduto(descLimpa, qtdNum, valorNum);

  const novoProduto = {
    codigo: produtos.length + 1,
    descricao: descLimpa,
    quantidade: qtdNum,
    valor: valorNum
  };

  produtos.push(novoProduto);
  return novoProduto;
}

function listarProdutos() {
  console.log(produtos);
  return produtos;
}

function atualizarValor(codigoProduto, novoValor) {
  const codigoNum = Number(codigoProduto);
  const valorNum = Number(novoValor);

  if (Number.isNaN(valorNum) || valorNum < 0) {
    throw new Error("Valor deve ser maior ou igual a zero.");
  }

  const produto = produtos.find((prod) => prod.codigo === codigoNum);

  if (produto) {
    produto.valor = valorNum;
    return produto;
  }

  throw new Error("Produto não encontrado.");
}

function atualizarQuantidade(codigoProduto, novaQuantidade) {
  const codigoNum = Number(codigoProduto);
  const qtdNum = Number(novaQuantidade);

  if (Number.isNaN(qtdNum) || qtdNum < 1) {
    throw new Error("Quantidade deve ser maior que zero.");
  }

  const produto = produtos.find((prod) => prod.codigo === codigoNum);

  if (produto) {
    produto.quantidade += qtdNum;
    return produto;
  }

  throw new Error("Produto não encontrado.");
}

// --- Interface e Menu Interativo ---
const botoesMenu = document.querySelectorAll(".menu-btn");
const paineis = document.querySelectorAll(".painel");
const caixaMensagem = document.getElementById("mensagem");
const corpoTabela = document.getElementById("tabela-produtos");

function exibirMensagem(texto, tipo = "sucesso") {
  caixaMensagem.textContent = texto;
  caixaMensagem.className = `mensagem ${tipo}`;
}

function limparMensagem() {
  caixaMensagem.textContent = "";
  caixaMensagem.className = "mensagem oculto";
}

function abrirSecao(nomeSecao) {
  limparMensagem();

  botoesMenu.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.secao === nomeSecao);
  });

  paineis.forEach((painel) => {
    painel.classList.toggle("ativo", painel.id === `secao-${nomeSecao}`);
  });

  if (nomeSecao === "listar") {
    renderizarTabela();
  }
}

function formatarMoeda(valor) {
  return valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function renderizarTabela() {
  const lista = listarProdutos();
  corpoTabela.innerHTML = "";

  if (lista.length === 0) {
    corpoTabela.innerHTML = `<tr><td colspan="5" class="vazio">Nenhum produto cadastrado ainda.</td></tr>`;
    return;
  }

  lista.forEach((prod) => {
    const subtotal = prod.quantidade * prod.valor;
    const linha = document.createElement("tr");
    linha.innerHTML = `
      <td>#${prod.codigo}</td>
      <td>${prod.descricao}</td>
      <td>${prod.quantidade}</td>
      <td>${formatarMoeda(prod.valor)}</td>
      <td>${formatarMoeda(subtotal)}</td>
    `;
    corpoTabela.appendChild(linha);
  });
}

botoesMenu.forEach((btn) => {
  btn.addEventListener("click", () => abrirSecao(btn.dataset.secao));
});

document.getElementById("form-cadastrar").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const descricao = document.getElementById("descricao").value;
    const quantidade = document.getElementById("quantidade").value;
    const valor = document.getElementById("valor").value;

    const criado = cadastrarProduto(descricao, quantidade, valor);
    event.target.reset();
    exibirMensagem(`Produto "${criado.descricao}" cadastrado com código #${criado.codigo}!`, "sucesso");
    renderizarTabela();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

document.getElementById("form-valor").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const codigo = document.getElementById("codigo-valor").value;
    const novoValor = document.getElementById("novo-valor").value;

    const atualizado = atualizarValor(codigo, novoValor);
    event.target.reset();
    exibirMensagem(
      `Valor do produto #${atualizado.codigo} atualizado para ${formatarMoeda(atualizado.valor)}.`,
      "sucesso"
    );
    renderizarTabela();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

document.getElementById("form-qtd").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    const codigo = document.getElementById("codigo-qtd").value;
    const novaQtd = document.getElementById("nova-qtd").value;

    const atualizado = atualizarQuantidade(codigo, novaQtd);
    event.target.reset();
    exibirMensagem(
      `Quantidade do produto #${atualizado.codigo} atualizada para ${atualizado.quantidade} un.`,
      "sucesso"
    );
    renderizarTabela();
  } catch (erro) {
    exibirMensagem(erro.message, "erro");
  }
});

document.getElementById("btn-atualizar-lista").addEventListener("click", () => {
  limparMensagem();
  renderizarTabela();
});

// Dados iniciais de exemplo (equivalentes aos testes do seu código)
cadastrarProduto("Cadeira Gamer", 12, 699.0);
cadastrarProduto("Mouse Logi", 38, 99.0);
atualizarValor(2, 97.0);
atualizarQuantidade(1, 3);
renderizarTabela();