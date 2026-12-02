const celulares = [
  { nome: "iPhone 15", preco: 4500 },
  { nome: "Samsung Galaxy S24", preco: 3800 },
  { nome: "Motorola Edge 50", preco: 2200 },
  { nome: "Xiaomi Redmi Note 13", preco: 1400 }
];

let carrinho = [];

function mostrarProdutos() {
  const area = document.getElementById("produtos");

  celulares.forEach((celular, index) => {
    area.innerHTML += `
      <div class="card">
        <h3>📱 ${celular.nome}</h3>
        <p>R$ ${celular.preco.toFixed(2)}</p>
        <button onclick="adicionar(${index})">
          Adicionar ao carrinho
        </button>
      </div>
    `;
  });
}

function adicionar(index) {
  carrinho.push(celulares[index]);
  mostrarCarrinho();
}

function mostrarCarrinho() {
  const area = document.getElementById("carrinho");
  area.innerHTML = "";

  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco;

    area.innerHTML += `
      <p>${item.nome} - R$ ${item.preco.toFixed(2)}
      <button onclick="remover(${index})">Remover</button></p>
    `;
  });

  document.getElementById("total").textContent =
    "Total: R$ " + total.toFixed(2);
}

function remover(index) {
  carrinho.splice(index, 1);
  mostrarCarrinho();
}

mostrarProdutos();