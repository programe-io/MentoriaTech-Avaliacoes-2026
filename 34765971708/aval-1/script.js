let estoque = [];

function cadastrar() {
  let codigo = document.getElementById("codigo").value;
  let descricao = document.getElementById("descricao").value;
  let qtd = document.getElementById("qtd").value;
  let valor = document.getElementById("valor").value;

  if (codigo == "" || descricao == "" || qtd == "" || valor == "") {
    alert("Preencha todos os campos!");
    return;
  }

  estoque.push({ codigo: codigo, descricao: descricao, qtd: Number(qtd), valor: Number(valor) });
  listar();

  document.getElementById("codigo").value = "";
  document.getElementById("descricao").value = "";
  document.getElementById("qtd").value = "";
  document.getElementById("valor").value = "";
}

function listar() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  estoque.forEach((produto, index) => {
    lista.innerHTML += `
      <tr>
        <td>${produto.codigo}</td>
        <td>${produto.descricao}</td>
        <td><span id="qtd-${index}">${produto.qtd}</span></td>
        <td><span id="valor-${index}">R$ ${produto.valor}</span></td>
        <td>
          <button onclick="alterarQuantidade(${index})">Alterar Qtd</button>
          <button onclick="alterarValor(${index})">Alterar Valor</button>
        </td>
      </tr>
    `;
  });
}

function alterarQuantidade(index) {
  let celula = document.getElementById("qtd-" + index);
  let atual = estoque[index].qtd;
  celula.innerHTML = `<input type="number" id="novaQtd-${index}" value="${atual}" style="width:60px"> <button onclick="salvarQtd(${index})">Salvar</button>`;
}

function salvarQtd(index) {
  let nova = document.getElementById("novaQtd-" + index).value;
  if (nova != "") {
    estoque[index].qtd = Number(nova);
    listar();
  }
}

function alterarValor(index) {
  let celula = document.getElementById("valor-" + index);
  let atual = estoque[index].valor;
  celula.innerHTML = `<input type="number" id="novoValor-${index}" value="${atual}" style="width:60px"> <button onclick="salvarValor(${index})">Salvar</button>`;
}

function salvarValor(index) {
  let novo = document.getElementById("novoValor-" + index).value;
  if (novo != "") {
    estoque[index].valor = Number(novo);
    listar();
  }
}