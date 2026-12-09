// Array que simula o banco de dados em memória
const estoque = [];

// Referências aos elementos do DOM
const formCadastro = document.getElementById('form-cadastro');
const formAlterar = document.getElementById('form-alterar');
const tabelaProdutos = document.getElementById('tabela-produtos');
const btnListar = document.getElementById('btn-listar');

// 1. Cadastrar um novo produto
function cadastrarProduto(codigo, descricao, quantidade, valor) {
  const existe = estoque.some((item) => item.codigo.toLowerCase() === codigo.toLowerCase());

  if (existe) {
    alert('Erro: Já existe um produto cadastrado com este código!');
    return;
  }

  const novoProduto = {
    codigo: codigo.trim(),
    descricao: descricao.trim(),
    quantidade: Number(quantidade),
    valor: Number(valor)
  };

  estoque.push(novoProduto);
  listarProdutos();
}

// 2. Listar os produtos cadastrados
function listarProdutos() {
  tabelaProdutos.innerHTML = '';

  if (estoque.length === 0) {
    tabelaProdutos.innerHTML = '<tr><td colspan="4" style="text-align:center;">Nenhum produto cadastrado.</td></tr>';
    return;
  }

  estoque.forEach((produto) => {
    const linha = document.createElement('tr');
    linha.innerHTML = `
      <td>${produto.codigo}</td>
      <td>${produto.descricao}</td>
      <td>${produto.quantidade}</td>
      <td>R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
    `;
    tabelaProdutos.appendChild(linha);
  });
}

// 3. Alterar o valor de um produto
function alterarValor(codigo, novoValor) {
  const produto = estoque.find((item) => item.codigo.toLowerCase() === codigo.toLowerCase());
  if (!produto) return false;

  produto.valor = Number(novoValor);
  return true;
}

// 4. Alterar a quantidade de um produto
function alterarQuantidade(codigo, novaQuantidade) {
  const produto = estoque.find((item) => item.codigo.toLowerCase() === codigo.toLowerCase());
  if (!produto) return false;

  produto.quantidade = Number(novaQuantidade);
  return true;
}

// Eventos dos formulários
formCadastro.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const codigo = document.getElementById('codigo').value;
  const descricao = document.getElementById('descricao').value;
  const quantidade = document.getElementById('quantidade').value;
  const valor = document.getElementById('valor').value;

  cadastrarProduto(codigo, descricao, quantidade, valor);
  formCadastro.reset();
});

formAlterar.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const codigoBusca = document.getElementById('codigo-busca').value.trim();
  const novoValor = document.getElementById('novo-valor').value;
  const novaQuantidade = document.getElementById('nova-quantidade').value;

  if (novoValor === '' && novaQuantidade === '') {
    alert('Informe um novo valor ou uma nova quantidade para atualizar.');
    return;
  }

  let atualizado = false;

  if (novoValor !== '') {
    atualizado = alterarValor(codigoBusca, novoValor);
  }

  if (novaQuantidade !== '') {
    atualizado = alterarQuantidade(codigoBusca, novaQuantidade);
  }

  if (!atualizado) {
    alert('Produto não encontrado com o código informado.');
    return;
  }

  alert('Produto atualizado com sucesso!');
  formAlterar.reset();
  listarProdutos();
});

btnListar.addEventListener('click', listarProdutos);

// Inicializa a tabela vazia ao carregar a página
listarProdutos();
