const estoque = [];
const form = document.getElementById('form-produto');
const lista = document.getElementById('lista-produtos');

// Cadastrar produto
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const codigo = document.getElementById('codigo').value.trim();

  if (estoque.some(p => p.codigo === codigo)) {
    return alert('Código já cadastrado.');
  }

  estoque.push({
    codigo,
    descricao: document.getElementById('descricao').value.trim(),
    quantidade: Number(document.getElementById('quantidade').value),
    valor: Number(document.getElementById('valor').value)
  });

  form.reset();
  listarProdutos();
});

// Listar produtos
function listarProdutos() {
  lista.innerHTML = estoque.map((p, i) => `
    <tr>
      <td>${p.codigo}</td>
      <td>${p.descricao}</td>
      <td>${p.quantidade}</td>
      <td>R$ ${p.valor.toFixed(2)}</td>
      <td>
        <button onclick="alterarQuantidade(${i})">Qtd</button>
        <button onclick="alterarValor(${i})">Valor</button>
      </td>
    </tr>
  `).join('');
}

// Alterar quantidade
function alterarQuantidade(index) {
  const novaQtd = Number(prompt('Nova quantidade:', estoque[index].quantidade));
  if (!isNaN(novaQtd) && novaQtd >= 0) {
    estoque[index].quantidade = novaQtd;
    listarProdutos();
  }
}

// Alterar valor
function alterarValor(index) {
  const novoValor = Number(prompt('Novo valor (R$):', estoque[index].valor));
  if (!isNaN(novoValor) && novoValor >= 0) {
    estoque[index].valor = novoValor;
    listarProdutos();
  }
}