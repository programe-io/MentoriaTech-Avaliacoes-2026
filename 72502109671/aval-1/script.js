
let produtos = [];

function validarProduto(produto) {
    return produto.codigo !== "" &&
           produto.descricao !== "" &&
           produto.quantidade >= 0 &&
           produto.valor > 0;
}

function cadastrarProduto(produto) {
    if (!validarProduto(produto)) {
        alert("Dados inválidos!");
        return;
    }

    if (produtos.some(p => p.codigo === produto.codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    produtos.push(produto);
    render();
}

function render() {
    const lista = document.getElementById("lista-produtos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>
                    <button onclick="removerProduto('${produto.codigo}')">
                        Remover
                    </button>
                </td>
            </tr>
        `;
    });
}

function removerProduto(codigo) {
    produtos = produtos.filter(p => p.codigo !== codigo);
    render();
}

document.getElementById("form-produto")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const produto = {
        codigo: document.getElementById("codigo").value,
        descricao: document.getElementById("descricao").value,
        quantidade: Number(document.getElementById("quantidade").value),
        valor: Number(document.getElementById("valor").value)
    };

    cadastrarProduto(produto);

    this.reset();
});
