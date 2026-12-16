const produtos = [
    { nome: "Éclat", preco: 199.90 },
    { nome: "Noite Azul", preco: 249.90 },
    { nome: "Floral", preco: 179.90 }
];

let carrinho = [];

function adicionar(id) {
    const item = produtos[id - 1];
    carrinho.push(item);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById("listaCarrinho");
    const contador = document.getElementById("contador");
    const totalEl = document.getElementById("total");

    lista.innerHTML = "";
    let total = 0;

    carrinho.forEach((produto) => {
        const li = document.createElement("li");
        li.textContent = `${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
        lista.appendChild(li);
        total += produto.preco;
    });

    contador.textContent = carrinho.length;
    totalEl.textContent = `Total: R$ ${total.toFixed(2)}`;
}

function limpar() {
    carrinho = [];
    atualizarCarrinho();
}
