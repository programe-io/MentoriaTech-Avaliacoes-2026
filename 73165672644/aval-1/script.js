// Lista inicial de produtos (array de objetos)
let estoque = [];

// 1. CADASTRAR NOVO PRODUTO
const form = document.getElementById('form-produto');

form.addEventListener('submit', function(evento) {
  evento.preventDefault(); // Evita que a página recarregue

  const codigo = document.getElementById('codigo').value.trim();
  const descricao = document.getElementById('descricao').value.trim();
  const quantidade = parseInt(document.getElementById('quantidade').value);
  const valor = parseFloat(document.getElementById('valor').value);

  // Verifica se o código já existe
  const produtoExiste = estoque.some(item => item.codigo === codigo);
  if (produtoExiste) {
    alert('Já existe um produto cadastrado com esse código!');
    return;
  }

  // Adiciona o produto no array
  estoque.push({ codigo, descricao, quantidade, valor });

  form.reset(); // Limpa os campos
  listarProdutos(); // Atualiza a tabela na tela
});

// 2. LISTAR OS PRODUTOS CADASTRADOS
function listarProdutos() {
  const tabela = document.getElementById('lista-produtos');
  tabela.innerHTML = ''; // Limpa a tabela antes de redesenhar

  estoque.forEach(produto => {
    const linha = document.createElement('tr');
    linha.innerHTML = `
      <td>${produto.codigo}</td>
      <td>${produto.descricao}</td>
      <td>${produto.quantidade}</td>
      <td>R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
    `;
    tabela.appendChild(linha);
  });
}

// 3. ALTERAR O VALOR DE UM PRODUTO
function alterarValor() {
  const codigoBusca = document.getElementById('codigo-busca').value.trim();
  const novoValor = parseFloat(document.getElementById('novo-valor').value);

  const produto = estoque.find(item => item.codigo === codigoBusca);

  if (!produto) {
    alert('Produto não encontrado!');
    return;
  }

  if (isNaN(novoValor) || novoValor < 0) {
    alert('Digite um valor válido!');
    return;
  }

  produto.valor = novoValor;
  document.getElementById('codigo-busca').value = '';
  document.getElementById('novo-valor').value = '';
  listarProdutos();
}

// 4. ALTERAR A QUANTIDADE DE UM PRODUTO
function alterarQuantidade() {
  const codigoBusca = document.getElementById('codigo-busca-qtd').value.trim();
  const novaQtd = parseInt(document.getElementById('nova-quantidade').value);

  const produto = estoque.find(item => item.codigo === codigoBusca);

  if (!produto) {
    alert('Produto não encontrado!');
    return;
  }

  if (isNaN(novaQtd) || novaQtd < 0) {
    alert('Digite uma quantidade válida!');
    return;
  }

  produto.quantidade = novaQtd;
  document.getElementById('codigo-busca-qtd').value = '';
  document.getElementById('nova-quantidade').value = '';
  listarProdutos();
}