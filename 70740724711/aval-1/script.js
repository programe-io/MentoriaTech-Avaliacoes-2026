
let produtos = [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const total = document.getElementById("total");
const pesquisa = document.getElementById("pesquisa");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    const produto = {
        id: Date.now(),
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    form.reset();

    mostrarProdutos();
});

function mostrarProdutos() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    filtrados.forEach(produto => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.preco.toFixed(2).replace(".", ",")}</td>
            <td>
                <button class="excluir"
                    onclick="excluirProduto(${produto.id})">
                    Excluir
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });

    total.textContent = produtos.length;
}

function excluirProduto(id) {
    produtos = produtos.filter(produto => produto.id !== id);

    mostrarProdutos();
}

pesquisa.addEventListener("input", mostrarProdutos);
