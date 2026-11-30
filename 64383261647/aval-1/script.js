
<!-- Barra de pesquisa -->
<section class="ferramentas">
    <input type="text" id="pesquisa"
    placeholder="Pesquisar roupas...">

    <select id="categoria">
        <option value="todos">Todas as categorias</option>
        <option value="camiseta">Camisetas</option>
        <option value="calca">Calças</option>
        <option value="jaqueta">Jaquetas</option>
    </select>

    <button onclick="mostrarCarrinho()">
        🛒 Carrinho (<span id="quantidade">0</span>)
    </button>
</section>

<!-- Área dos produtos -->
<section class="produtos-avancados">
    <h2>Nova Coleção</h2>
    <div id="listaProdutos"></div>
</section>

<!-- Carrinho -->
<div id="carrinhoModal" class="modal">
    <div class="modal-conteudo">
        <button class="fechar" onclick="fecharCarrinho()">✖</button>
        <h2>Meu Carrinho</h2>

        <div id="itensCarrinho"></div>

        <input id="cupom" placeholder="Digite seu cupom">
        <button onclick="aplicarCupom()">Aplicar cupom</button>

        <h3 id="total">Total: R$ 0,00</h3>

        <button onclick="finalizarCompra()">
            Finalizar compra
        </button>
    </div>
</div>

<!-- Detalhes do produto -->
<div id="produtoModal" class="modal">
    <div class="modal-conteudo">
        <button class="fechar" onclick="fecharProduto()">✖</button>
        <div id="detalhesProduto"></div>
    </div>
</div>
