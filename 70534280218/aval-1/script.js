let produtos = [];

function adicionarProduto() {
    const nome = document.getElementById("nome").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (nome === "" || quantidade < 0 || preco <= 0 ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("preco").value === "") {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const produto = {
        id: Date.now(),
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";

    listarProdutos();
}

function listarProdutos() {
    const lista = document.getElementById("listaProdutos");
    const pesquisa = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(pesquisa)
    );

    if (filtrados.length === 0) {
        lista.innerHTML = "<p>Nenhum produto encontrado.</p>";
        return;
    }

    filtrados.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <div>
                    <strong>${produto.nome}</strong>
                    <p>Quantidade: ${produto.quantidade}</p>
                    <p>Preço: R$ ${produto.preco.toFixed(2)}</p>
                </div>

                <button onclick="removerProduto(${produto.id})">
                    Excluir
                </button>
            </div>
        `;
    });
}

function removerProduto(id) {
    produtos = produtos.filter(produto => produto.id !== id);
    listarProdutos();
}