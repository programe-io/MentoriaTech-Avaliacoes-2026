
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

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

    produtos.push({
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    salvarProdutos();
    mostrarProdutos();

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function mostrarProdutos() {
    const lista = document.getElementById("listaProdutos");
    const pesquisa = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";

    let valorTotal = 0;

    produtos.forEach((produto, index) => {
        const total = produto.quantidade * produto.preco;
        valorTotal += total;

        if (produto.nome.toLowerCase().includes(pesquisa)) {
            lista.innerHTML += `
                <tr>
                    <td>${produto.nome}</td>
                    <td>${produto.quantidade}</td>
                    <td>R$ ${produto.preco.toFixed(2)}</td>
                    <td>R$ ${total.toFixed(2)}</td>
                    <td>
                        <button onclick="editarProduto(${index})">Editar</button>
                        <button class="excluir" onclick="excluirProduto(${index})">Excluir</button>
                    </td>
                </tr>
            `;
        }
    });

    document.getElementById("valorTotal").textContent =
        "Valor total do estoque: R$ " + valorTotal.toFixed(2);
}

function editarProduto(index) {
    const produto = produtos[index];

    const novoNome = prompt("Novo nome:", produto.nome);
    if (novoNome === null) return;

    const novaQuantidade = prompt("Nova quantidade:", produto.quantidade);
    if (novaQuantidade === null) return;

    const novoPreco = prompt("Novo preço:", produto.preco);
    if (novoPreco === null) return;

    const quantidade = Number(novaQuantidade);
    const preco = Number(novoPreco);

    if (novoNome.trim() === "" || novaQuantidade.trim() === "" ||
        novaPreco.trim() === "" || quantidade < 0 ||
        preco <= 0 || !Number.isFinite(quantidade) ||
        !Number.isFinite(preco)) {
        alert("Dados inválidos!");
        return;
    }

    produto.nome = novoNome.trim();
    produto.quantidade = quantidade;
    produto.preco = preco;

    salvarProdutos();
    mostrarProdutos();
}

function excluirProduto(index) {
    if (confirm("Deseja excluir este produto?")) {
        produtos.splice(index, 1);
        salvarProdutos();
        mostrarProdutos();
    }
}

mostrarProdutos();
