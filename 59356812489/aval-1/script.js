
const formulario = document.getElementById("formulario");
const lista = document.getElementById("listaProdutos");
const busca = document.getElementById("busca");

let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvar() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function mostrarProdutos(filtro = "") {
    lista.innerHTML = "";

    produtos.forEach((produto, index) => {
        if (produto.nome.toLowerCase().includes(filtro.toLowerCase())) {

            const linha = document.createElement("tr");

            linha.innerHTML = `
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${Number(produto.preco).toFixed(2)}</td>
                <td>
                    <button class="excluir" onclick="excluirProduto(${index})">
                        Excluir
                    </button>
                </td>
            `;

            lista.appendChild(linha);
        }
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    produtos.push({
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    salvar();
    mostrarProdutos();

    formulario.reset();
});

function excluirProduto(index) {
    produtos.splice(index, 1);

    salvar();
    mostrarProdutos(busca.value);
}

busca.addEventListener("input", function() {
    mostrarProdutos(busca.value);
});

mostrarProdutos();
