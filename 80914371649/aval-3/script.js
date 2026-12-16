const produtos = [
    { nome: "Gloss Rosa", preco: 29.90 },
    { nome: "Gloss Vermelho", preco: 34.90 },
    { nome: "Gloss Transparente", preco: 24.90 }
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
