let quantidade = 0;

function adicionar(id) {
    quantidade++;
    document.getElementById('qtdCarrinho').textContent = quantidade;
    alert('Bolsa adicionada ao carrinho! 🛒');
}
