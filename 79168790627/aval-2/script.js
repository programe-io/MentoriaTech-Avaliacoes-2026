
let estoque = JSON.parse(
    localStorage.getItem("estoque")
) || [];

function salvarEstoque() {
    localStorage.setItem(
        "estoque",
        JSON.stringify(estoque)
    );
}

function adicionarProduto() {
    let nome = document.getElementById("produto").value;
    let quantidade = Number(
        document.getElementById("quantidade").value
    );

    if (nome.trim() === "" || quantidade < 0 ||
        document.getElementById("quantidade").value === "") {
        alert("Preencha os campos corretamente!");
        return;
    }

    estoque.push({
        nome: nome,
        quantidade: quantidade
    });

    salvarEstoque();
    mostrarEstoque();

    document.getElementById("produto").value = "";
    document.getElementById("quantidade").value = "";
}

function mostrarEstoque() {
    let lista = document.getElementById("listaEstoque");

    lista.innerHTML = "";

    estoque.forEach((produto, indice) => {
        lista.innerHTML += `
            <tr>
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>
                    <button class="excluir"
                    onclick="excluirProduto(${indice})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

function excluirProduto(indice) {
    estoque.splice(indice, 1);

    salvarEstoque();
    mostrarEstoque();
}

mostrarEstoque();
