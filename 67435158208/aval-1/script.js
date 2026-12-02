const STORAGE_KEY = "estoque_produtos_v1";

// Estado inicial carregado do localStorage
let produtos = carregarProdutos();

// Referências do DOM
const formCadastro = document.getElementById("form-cadastro");
const inputCodigo = document.getElementById("codigo");
const inputDescricao = document.getElementById("descricao");
const inputQuantidade = document.getElementById("quantidade");
const inputValor = document.getElementById("valor");
const corpoTabela = document.getElementById("lista-produtos");
const totalEstoqueEl = document.getElementById("total-estoque");
const mensagemEl = document.getElementById("mensagem");

const formatadorMoeda = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function carregarProdutos() {
  try {
    const salvo = localStorage.getItem(STORAGE_KEY);
    return salvo ? JSON.parse(salvo) : [];
  } catch {
    return [];
  }
}

function salvarProdutos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(produtos));
}

function exibirMensagem(texto, tipo = "sucesso") {
  mensagemEl.textContent = texto;
  mensagemEl.className = `mensagem visivel ${tipo}`;
}

function buscarProdutoPorCodigo(codigo) {
  const normalizado = codigo.trim().toLowerCase();
  return produtos.find((item) => item.codigo.toLowerCase() === normalizado);
}

// 1. Cadastrar novo produto
function cadastrarProduto(codigo, descricao, quantidade, valor) {
  const codigoLimpo = codigo.trim().toUpperCase();
  const descricaoLimpa = descricao.trim();
  const qtdNumero = Number(quantidade);
  const valorNumero = Number(valor);

  if (!codigoLimpo || !descricaoLimpa) {
    return { ok: false, mensagem: "Código e descrição são obrigatórios." };
  }

  if (buscarProdutoPorCodigo(codigoLimpo)) {
    return { ok: false, mensagem: `Já existe um produto com o código "${codigoLimpo}".` };
  }

  if (!Number.isInteger(qtdNumero) || qtdNumero < 0) {
    return { ok: false, mensagem: "A quantidade deve ser um número inteiro maior ou igual a 0." };
  }

  if (!Number.isFinite(valorNumero) || valorNumero <= 0) {
    return { ok: false, mensagem: "O valor deve ser maior que R$ 0,00." };
  }

  const novoProduto = {
    codigo: codigoLimpo,
    descricao: descricaoLimpa,
    quantidade: qtdNumero,
    valor: Number(valorNumero.toFixed(2)),
  };

  produtos.push(novoProduto);
  salvarProdutos();
  renderizarProdutos();

  return { ok: true, mensagem: `Produto "${novoProduto.descricao}" cadastrado com sucesso.` };
}

// 2. Alterar quantidade de um produto
function alterarQuantidade(codigo, novaQuantidade) {
  const produto = buscarProdutoPorCodigo(codigo);
  const qtdNumero = Number(novaQuantidade);

  if (!produto) {
    return { ok: false, mensagem: "Produto não encontrado." };
  }

  if (!Number.isInteger(qtdNumero) || qtdNumero < 0) {
    return { ok: false, mensagem: "Informe uma quantidade inteira válida (0 ou maior)." };
  }

  produto.quantidade = qtdNumero;
  salvarProdutos();
  renderizarProdutos();

  return {
    ok: true,
    mensagem: `Quantidade de "${produto.descricao}" atualizada para ${qtdNumero}.`,
  };
}

// 3. Alterar valor de um produto
function alterarValor(codigo, novoValor) {
  const produto = buscarProdutoPorCodigo(codigo);
  const valorNumero = Number(String(novoValor).replace(",", "."));

  if (!produto) {
    return { ok: false, mensagem: "Produto não encontrado." };
  }

  if (!Number.isFinite(valorNumero) || valorNumero <= 0) {
    return { ok: false, mensagem: "Informe um valor maior que R$ 0,00." };
  }

  produto.valor = Number(valorNumero.toFixed(2));
  salvarProdutos();
  renderizarProdutos();

  return {
    ok: true,
    mensagem: `Valor de "${produto.descricao}" atualizado para ${formatadorMoeda.format(produto.valor)}.`,
  };
}

// 4. Listar produtos cadastrados e calcular total do estoque
function renderizarProdutos() {
  corpoTabela.innerHTML = "";

  if (produtos.length === 0) {
    corpoTabela.innerHTML = `
      <tr>
        <td colspan="6" class="vazio">Nenhum produto cadastrado até o momento.</td>
      </tr>
    `;
    totalEstoqueEl.textContent = `Valor total em estoque: ${formatadorMoeda.format(0)}`;
    return;
  }

  let totalGeral = 0;

  for (const produto of produtos) {
    const subtotal = produto.quantidade * produto.valor;
    totalGeral += subtotal;

    const tr = document.createElement("tr");

    const tdCodigo = document.createElement("td");
    tdCodigo.textContent = produto.codigo;

    const tdDescricao = document.createElement("td");
    tdDescricao.textContent = produto.descricao;

    const tdQuantidade = document.createElement("td");
    tdQuantidade.textContent = String(produto.quantidade);

    const tdValor = document.createElement("td");
    tdValor.textContent = formatadorMoeda.format(produto.valor);

    const tdSubtotal = document.createElement("td");
    tdSubtotal.textContent = formatadorMoeda.format(subtotal);

    const tdAcoes = document.createElement("td");
    const divAcoes = document.createElement("div");
    divAcoes.className = "acoes-celula";

    const btnQtd = document.createElement("button");
    btnQtd.type = "button";
    btnQtd.className = "btn btn-acao";
    btnQtd.textContent = "Alterar Qtd";
    btnQtd.addEventListener("click", () => {
      const entrada = prompt(`Nova quantidade para "${produto.descricao}" (atual: ${produto.quantidade}):`, produto.quantidade);
      if (entrada === null) return;
      const resultado = alterarQuantidade(produto.codigo, entrada);
      exibirMensagem(resultado.mensagem, resultado.ok ? "sucesso" : "erro");
    });

    const btnValor = document.createElement("button");
    btnValor.type = "button";
    btnValor.className = "btn btn-acao";
    btnValor.textContent = "Alterar Valor";
    btnValor.addEventListener("click", () => {
      const entrada = prompt(`Novo valor unitário para "${produto.descricao}" (atual: ${produto.valor.toFixed(2)}):`, produto.valor.toFixed(2));
      if (entrada === null) return;
      const resultado = alterarValor(produto.codigo, entrada);
      exibirMensagem(resultado.mensagem, resultado.ok ? "sucesso" : "erro");
    });

    divAcoes.append(btnQtd, btnValor);
    tdAcoes.appendChild(divAcoes);

    tr.append(tdCodigo, tdDescricao, tdQuantidade, tdValor, tdSubtotal, tdAcoes);
    corpoTabela.appendChild(tr);
  }

  totalEstoqueEl.textContent = `Valor total em estoque: ${formatadorMoeda.format(totalGeral)}`;
}

// Eventos
formCadastro.addEventListener("submit", (event) => {
  event.preventDefault();

  const resultado = cadastrarProduto(
    inputCodigo.value,
    inputDescricao.value,
    inputQuantidade.value,
    inputValor.value
  );

  exibirMensagem(resultado.mensagem, resultado.ok ? "sucesso" : "erro");

  if (resultado.ok) {
    formCadastro.reset();
    inputCodigo.focus();
  }
});

// Renderização inicial
renderizarProdutos();