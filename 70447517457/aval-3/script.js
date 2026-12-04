javascript

let total = 0;

function adicionarCarrinho(nome, preco) {
  const lista = document.getElementById("listaCarrinho");

  const item = document.createElement("li");
  item.textContent = nome + " - R\$ " +
    preco.toFixed(2).replace(".", ",");

  lista.appendChild(item);

  total += preco;

  document.getElementById("total").textContent =
    total.toFixed(2).replace(".", ",");

  alert(nome + " foi adicionado ao carrinho!");
\}

function limparCarrinho() {
  document.getElementById("listaCarrinho").innerHTML = "";
  total = 0;
  document.getElementById("total").textContent = "0,00";

  alert("Carrinho limpo com sucesso!");$0