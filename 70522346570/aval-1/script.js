
const formulario = document.getElementById("formEstoque");
const listaEstoque = document.getElementById("listaEstoque");

let produtos = [];

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (nome.trim() === "" || quantidade <= 0 || preco <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const produto = {
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    mostrarEstoque();

    formulario.reset();
});

function mostrarEstoque() {
    listaEstoque.innerHTML = "";

    produtos.forEach(function(produto, index) {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.preco.toFixed(2)}</td>
            <td>
                <button class="excluir" onclick="excluirProduto(${index})">
                    Excluir
                </button>
            </td>
        `;

        listaEstoque.appendChild(linha);
    });
}

function excluirProduto(index) {
    produtos.splice(index, 1);
    mostrarEstoque();
}
