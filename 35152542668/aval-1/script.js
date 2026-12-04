// Sistema simples de estoque (cadastrar, listar e atualizar produtos)

let produtos = [];

// ---------- Validação ----------

function validarDescricao(descricao) {
  if (descricao.length < 5) {
    throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
  }
}

function validarProduto(descricao, quantidade, valor) {
  validarDescricao(descricao);

  if (quantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  if (valor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }
}

// ---------- Busca ----------

function buscarProdutoPorCodigo(codigoProduto) {
  return produtos.find((prod) => prod.codigo === codigoProduto);
}

// ---------- Operações ----------

function cadastrarProduto(descricao, quantidade, valor) {
  validarProduto(descricao, quantidade, valor);

  let novoProduto = {
    codigo: produtos.length + 1, // gerado automaticamente
    descricao: descricao,
    quantidade: quantidade,
    valor: valor
  };

  produtos.push(novoProduto);
}

// Desenha o array de produtos na tabela
function listarProdutos() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  for (const produto of produtos) {
    const linha = lista.insertRow();
    for (const campo of [produto.codigo, produto.descricao, produto.quantidade, produto.valor]) {
      linha.insertCell().textContent = campo;
    }
  }
}

// O novo valor SUBSTITUI o antigo
function atualizarValor(codigoProduto, novoValor) {
  if (novoValor < 0) {
    throw new Error("Valor deve ser maior ou igual a zero");
  }

  const produto = buscarProdutoPorCodigo(codigoProduto);

  if (produto) {
    produto.valor = novoValor;
  } else {
    throw new Error("Produto não encontrado");
  }
}

// A nova quantidade é SOMADA ao estoque
function atualizarQuantidade(codigoProduto, novaQuantidade) {
  if (novaQuantidade < 1) {
    throw new Error("Quantidade deve ser maior que zero");
  }

  const produto = buscarProdutoPorCodigo(codigoProduto);

  if (produto) {
    produto.quantidade = produto.quantidade + novaQuantidade;
  } else {
    throw new Error("Produto não encontrado");
  }
}

// ---------- Ligação com a tela ----------

function lerTexto(id) {
  return document.getElementById(id).value;
}

function lerNumero(id) {
  const texto = lerTexto(id);
  // sem isto, um campo vazio viraria 0
  if (texto === "") {
    throw new Error("Preencha todos os campos numéricos");
  }
  return Number(texto);
}

function mostrarMensagem(texto, tipo) {
  const mensagem = document.getElementById("mensagem");
  mensagem.textContent = texto;
  mensagem.className = tipo;
}

function aoEnviar(idFormulario, acao, textoSucesso) {
  const formulario = document.getElementById(idFormulario);

  // usa o clique: alguns editores online bloqueiam o envio de formulários
  formulario.querySelector("button").addEventListener("click", () => {
    try {
      acao();
      listarProdutos();
      formulario.querySelectorAll("input").forEach((campo) => (campo.value = ""));
      mostrarMensagem(textoSucesso, "sucesso");
    } catch (erro) {
      mostrarMensagem(erro.message, "erro");
    }
  });
}

aoEnviar("form-cadastro", () => {
  cadastrarProduto(lerTexto("descricao"), lerNumero("quantidade"), lerNumero("valor"));
}, "Produto cadastrado");

aoEnviar("form-valor", () => {
  atualizarValor(lerNumero("codigo-valor"), lerNumero("novo-valor"));
}, "Valor atualizado");

aoEnviar("form-quantidade", () => {
  atualizarQuantidade(lerNumero("codigo-quantidade"), lerNumero("nova-quantidade"));
}, "Quantidade atualizada");