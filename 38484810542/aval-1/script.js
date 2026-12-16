/* ============================================================
   SISTEMA DE ESTOQUE DE PRODUTOS
   Cada produto é um objeto:
   { codigo, descricao, quantidade, valor }
   ============================================================ */

/* ---------- 1. ESTADO E PERSISTÊNCIA ---------- */

const CHAVE = 'estoque.produtos.v1';

let produtos = carregarProdutos();
let edicao = null; // guarda { codigo, campo } enquanto o modal está aberto

function carregarProdutos() {
  try {
    const bruto = localStorage.getItem(CHAVE);
    const dados = bruto ? JSON.parse(bruto) : [];
    return Array.isArray(dados) ? dados : [];
  } catch (erro) {
    return [];
  }
}

function salvarProdutos() {
  try {
    localStorage.setItem(CHAVE, JSON.stringify(produtos));
  } catch (erro) {
    aviso('Não foi possível salvar os dados no navegador.', 'erro');
  }
}

/* ---------- 2. REFERÊNCIAS DO DOM ---------- */

const form           = document.getElementById('formProduto');
const campoCodigo    = document.getElementById('codigo');
const campoDescricao = document.getElementById('descricao');
const campoQuantidade= document.getElementById('quantidade');
const campoValor     = document.getElementById('valor');

const corpoTabela  = document.getElementById('corpoTabela');
const statProdutos = document.getElementById('statProdutos');
const statItens    = document.getElementById('statItens');
const statValor    = document.getElementById('statValor');

const overlay       = document.getElementById('overlay');
const modalTitulo   = document.getElementById('modalTitulo');
const modalDescricao= document.getElementById('modalDescricao');
const modalLabel    = document.getElementById('modalLabel');
const modalInput    = document.getElementById('modalInput');
const modalErro     = document.getElementById('modalErro');
const modalSalvar   = document.getElementById('modalSalvar');
const modalCancelar = document.getElementById('modalCancelar');

/* ---------- 3. FORMATAÇÃO ---------- */

const moeda = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

const numero = new Intl.NumberFormat('pt-BR', {
  maximumFractionDigits: 2
});

/* ---------- 4. VALIDAÇÃO ---------- */

function validarProduto(produto) {
  if (!produto.codigo) return 'Informe o código do produto.';
  if (produto.codigo.length < 2) return 'O código deve ter ao menos 2 caracteres.';

  const repetido = produtos.some(function (item) {
    return item.codigo.toLowerCase() === produto.codigo.toLowerCase();
  });
  if (repetido) return 'Já existe um produto com esse código.';

  if (!produto.descricao) return 'Informe a descrição do produto.';
  if (produto.descricao.length < 2) return 'A descrição deve ter ao menos 2 caracteres.';

  if (!Number.isFinite(produto.quantidade)) return 'Informe uma quantidade numérica.';
  if (produto.quantidade < 0) return 'A quantidade não pode ser negativa.';

  if (!Number.isFinite(produto.valor)) return 'Informe um valor numérico.';
  if (produto.valor < 0) return 'O valor não pode ser negativo.';

  return ''; // string vazia = tudo certo
}

/* ---------- 5. CADASTRAR PRODUTO ---------- */

form.addEventListener('submit', function (evento) {
  evento.preventDefault(); // impede o recarregamento da página

  const textoQuantidade = campoQuantidade.value.trim();
  const textoValor      = campoValor.value.trim();

  const novoProduto = {
    codigo:     campoCodigo.value.trim(),
    descricao:  campoDescricao.value.trim(),
    quantidade: textoQuantidade === '' ? NaN : Number(textoQuantidade),
    valor:      textoValor === '' ? NaN : Number(textoValor)
  };

  const mensagem = validarProduto(novoProduto);
  if (mensagem !== '') {
    aviso(mensagem, 'erro');
    return; // interrompe o cadastro
  }

  produtos.push(novoProduto); // 1) atualiza o estado
  salvarProdutos();           // 2) salva no navegador
  renderizar();               // 3) redesenha a tela

  form.reset();
  campoCodigo.focus();
  aviso('Produto cadastrado com sucesso.', 'ok');
});

/* ---------- 6. LISTAR PRODUTOS ---------- */

function renderizar() {
  corpoTabela.textContent = ''; // limpa o corpo da tabela

  if (produtos.length === 0) {
    const linha = document.createElement('tr');
    const celula = document.createElement('td');

    celula.colSpan = 6;
    celula.className = 'empty';
    celula.textContent = 'Nenhum produto cadastrado. Use o formulário para adicionar o primeiro.';

    linha.appendChild(celula);
    corpoTabela.appendChild(linha);
  } else {
    produtos.forEach(function (produto) {
      corpoTabela.appendChild(criarLinha(produto));
    });
  }

  atualizarResumo();
}

function criarCelula(conteudo, classe) {
  const td = document.createElement('td');
  if (classe) td.className = classe;

  if (conteudo instanceof Node) {
    td.appendChild(conteudo);
  } else {
    td.textContent = conteudo;
  }

  return td;
}

function criarLinha(produto) {
  const tr = document.createElement('tr');

  // Código
  const spanCodigo = document.createElement('span');
  spanCodigo.className = 'code';
  spanCodigo.textContent = produto.codigo;
  tr.appendChild(criarCelula(spanCodigo));

  // Descrição
  tr.appendChild(criarCelula(produto.descricao, 'desc'));

  // Quantidade
  tr.appendChild(criarCelula(numero.format(produto.quantidade), 'num'));

  // Valor unitário
  tr.appendChild(criarCelula(moeda.format(produto.valor), 'num'));

  // Total do item
  tr.appendChild(criarCelula(moeda.format(produto.quantidade * produto.valor), 'num total'));

  // Ações
  const tdAcoes = document.createElement('td');
  const caixa = document.createElement('div');
  caixa.className = 'acoes';

  caixa.appendChild(criarBotao('Alterar valor', 'valor', produto.codigo, 'btn soft'));
  caixa.appendChild(criarBotao('Alterar qtd.', 'quantidade', produto.codigo, 'btn warn'));

  tdAcoes.appendChild(caixa);
  tr.appendChild(tdAcoes);

  return tr;
}

function criarBotao(texto, acao, codigo, classes) {
  const botao = document.createElement('button');

  botao.type = 'button';
  botao.className = classes + ' small';
  botao.textContent = texto;

  // dataset guarda dados no próprio elemento, como atributos data-*
  botao.dataset.acao = acao;
  botao.dataset.codigo = codigo;

  return botao;
}

/* ---------- 7. RESUMO (totais) ---------- */

function atualizarResumo() {
  const totalItens = produtos.reduce(function (soma, produto) {
    return soma + produto.quantidade;
  }, 0);

  const valorTotal = produtos.reduce(function (soma, produto) {
    return soma + produto.quantidade * produto.valor;
  }, 0);

  statProdutos.textContent = produtos.length;
  statItens.textContent = numero.format(totalItens);
  statValor.textContent = moeda.format(valorTotal);
}

/* ---------- 8. ALTERAR VALOR E QUANTIDADE ---------- */

// Delegação de evento: um único listener na tabela
corpoTabela.addEventListener('click', function (evento) {
  const botao = evento.target.closest('button[data-acao]');
  if (!botao) return;

  const codigo = botao.dataset.codigo;
  const acao = botao.dataset.acao;

  if (acao === 'valor') abrirEdicao(codigo, 'valor');
  if (acao === 'quantidade') abrirEdicao(codigo, 'quantidade');
});

function abrirEdicao(codigo, campo) {
  const produto = produtos.find(function (item) {
    return item.codigo === codigo;
  });

  if (!produto) return; // produto não encontrado

  edicao = { codigo: codigo, campo: campo };

  if (campo === 'valor') {
    modalTitulo.textContent = 'Alterar valor';
    modalLabel.textContent = 'Novo valor unitário (R$)';
    modalInput.step = '0.01';
    modalInput.value = produto.valor;
  } else {
    modalTitulo.textContent = 'Alterar quantidade';
    modalLabel.textContent = 'Nova quantidade em estoque';
    modalInput.step = '1';
    modalInput.value = produto.quantidade;
  }

  modalDescricao.textContent = produto.codigo + ' — ' + produto.descricao;
  modalErro.hidden = true;
  modalErro.textContent = '';

  overlay.hidden = false;
  modalInput.focus();
  modalInput.select();
}

function fecharEdicao() {
  overlay.hidden = true;
  edicao = null;
}

function confirmarEdicao() {
  if (!edicao) return;

  const texto = modalInput.value.trim();
  const valorDigitado = texto === '' ? NaN : Number(texto);

  if (!Number.isFinite(valorDigitado)) {
    modalErro.textContent = 'Digite um número válido.';
    modalErro.hidden = false;
    return;
  }

  if (valorDigitado < 0) {
    modalErro.textContent = 'O valor não pode ser negativo.';
    modalErro.hidden = false;
    return;
  }

  const produto = produtos.find(function (item) {
    return item.codigo === edicao.codigo;
  });

  if (!produto) {
    fecharEdicao();
    return;
  }

  if (edicao.campo === 'valor') {
    produto.valor = valorDigitado;
    aviso('Valor atualizado com sucesso.', 'ok');
  } else {
    produto.quantidade = valorDigitado;
    aviso('Quantidade atualizada com sucesso.', 'ok');
  }

  salvarProdutos();
  renderizar();
  fecharEdicao();
}

modalSalvar.addEventListener('click', confirmarEdicao);
modalCancelar.addEventListener('click', fecharEdicao);

modalInput.addEventListener('keydown', function (evento) {
  if (evento.key === 'Enter') {
    evento.preventDefault();
    confirmarEdicao();
  }
});

// clicar no fundo escuro fecha o modal
overlay.addEventListener('click', function (evento) {
  if (evento.target === overlay) fecharEdicao();
});

// tecla Esc fecha o modal
document.addEventListener('keydown', function (evento) {
  if (evento.key === 'Escape' && !overlay.hidden) fecharEdicao();
});

/* ---------- 9. AVISOS (toast) ---------- */

const elementoToast = document.getElementById('toast');
let timerToast = null;

function aviso(mensagem, tipo) {
  elementoToast.textContent = mensagem;
  elementoToast.className = 'toast show ' + (tipo || '');

  clearTimeout(timerToast);
  timerToast = setTimeout(function () {
    elementoToast.className = 'toast ' + (tipo || '');
  }, 2600);
}

/* ---------- 10. INICIALIZAÇÃO ---------- */

renderizar();
campoCodigo.focus();
