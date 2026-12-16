let carrinho = [];

function verProdutos() {
    document.getElementById('produtos').scrollIntoView({ behavior: 'smooth' });
}

function adicionarCarrinho(nome, preco) {
    carrinho.push({ nome, preco });
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('listaCarrinho');
    const totalEl = document.getElementById('total');
    lista.innerHTML = '';
    let total = 0;

    carrinho.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.nome} - R$ ${item.preco.toFixed(2)}`;
        lista.appendChild(li);
        total += item.preco;
    });

    totalEl.textContent = `Total: R$ ${total.toFixed(2)}`;
}
