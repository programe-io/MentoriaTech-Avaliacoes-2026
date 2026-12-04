
let produtos = [];

const formulario = document.getElementById("form-produto");
const lista = document.getElementById("lista-produtos");

function validarProduto(codigo, descricao, quantidade, valor) {
    return codigo.trim() !== "" &&
           descricao.trim() !== "" &&
           quantidade >= 0 &&
           valor >= 0;
}

function renderizarProdutos() {
    lista.innerHTML = "";

    produtos.forEach((produto, indice) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>
            <td>
                <button onclick="editarProduto(${indice})">
                    Editar
                </button>
                <button onclick="excluirProduto(${indice})">
                    Excluir
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value;
    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (!validarProduto(codigo, descricao, quantidade, valor)) {
        alert("Preencha os dados corretamente!");
        return;
    }

    produtos.push({
        codigo,
        descricao,
        quantidade,
        valor
    });

    renderizarProdutos();
    formulario.reset();

    alert("Produto cadastrado com sucesso!");
});

function editarProduto(indice) {
    const produto = produtos[indice];

    const novaQuantidade = prompt(
        "Digite a nova quantidade:",
        produto.quantidade
    );

    if (novaQuantidade !== null && novaQuantidade.trim() !== "" &&
        Number(novaQuantidade) >= 0) {
        produto.quantidade = Number(novaQuantidade);
        renderizarProdutos();
    }
}

function excluirProduto(indice) {
    if (confirm("Deseja excluir este produto?")) {
        produtos.splice(indice, 1);
        renderizarProdutos();
    }
}
  