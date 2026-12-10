let estoque = [
  { codigo: "001", descricao: "Teclado Mecânico", quantidade: 15, valor: 250.00 },
  { codigo: "002", descricao: "Mouse Sem Fio", quantidade: 30, valor: 89.90 }
];

const formProduto = document.getElementById("formProduto");
const tabelaProdutos = document.getElementById("tabelaProdutos");

function renderizarTabela() {
  tabelaProdutos.innerHTML = "";

  if (estoque.length === 0) {
    tabelaProdutos.innerHTML = `<tr><td colspan="5" class="mensagem-vazia">Nenhum produto cadastrado no estoque.</td></tr>`;
    return;
  }

  estoque.forEach((produto, index) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td><strong>${produto.codigo}</strong></td>
      <td>${produto.descricao}</td>
      <td>${produto.quantidade} un.</td>
      <td>R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
      <td>
        <button class="btn-acao btn-valor" onclick="alterarValor(${index})">Alterar Valor</button>
        <button class="btn-acao btn-qtd" onclick="alterarQuantidade(${index})">Alterar Qtd</button>
      </td>
    `;

    tabelaProdutos.appendChild(tr);
  });
}

formProduto.addEventListener("submit", function(event) {
  event.preventDefault();

  const codigo = document.getElementById("codigo").value.trim();
  const descricao = document.getElementById("descricao").value.trim();
  const quantidade = Number(document.getElementById("quantidade").value);
  const valor = Number(document.getElementById("valor").value);

  const jaExiste = estoque.some(item => item.codigo.toLowerCase() === codigo.toLowerCase());
  if (jaExiste) {
    alert("Erro: Já existe um produto cadastrado com esse código!");
    return;
  }

  estoque.push({ codigo, descricao, quantidade, valor });

  formProduto.reset();
  renderizarTabela();
});

function alterarValor(index) {
  const produto = estoque[index];
  const novoValorStr = prompt(`Digite o novo valor para "${produto.descricao}" (Atual: R$ ${produto.valor.toFixed(2)}):`);

  if (novoValorStr !== null && novoValorStr.trim() !== "") {
    const novoValor = Number(novoValorStr.replace(',', '.'));
    
    if (!isNaN(novoValor) && novoValor >= 0) {
      estoque[index].valor = novoValor;
      renderizarTabela();
    } else {
      alert("Valor inválido! Digite um número positivo.");
    }
  }
}

function alterarQuantidade(index) {
  const produto = estoque[index];
  const novaQtdStr = prompt(`Digite a nova quantidade para "${produto.descricao}" (Atual: ${produto.quantidade}):`);

  if (novaQtdStr !== null && novaQtdStr.trim() !== "") {
    const novaQtd = Number(novaQtdStr);

    if (!isNaN(novaQtd) && novaQtd >= 0 && Number.isInteger(novaQtd)) {
      estoque[index].quantidade = novaQtd;
      renderizarTabela();
    } else {
      alert("Quantidade inválida! Digite um número inteiro positivo.");
    }
  }
}

renderizarTabela();
