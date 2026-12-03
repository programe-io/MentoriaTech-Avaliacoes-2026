
let produtos = [];

function adicionarProduto() {
    let nome = document.getElementById("nome").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let preco = Number(document.getElementById("preco").value);

    if (nome.trim() === "" || quantidade < 0 ||
        !Number.isInteger(quantidade) ||
        preco < 0 || document.getElementById("quantidade").value === "" ||
        document.getElementById("preco").value === "") {
        alert("Preencha os campos corretamente!");
        return;
    }

    produtos.push({
        nome: nome,
        quantidade: quantidade,
        preco: preco
    });

    atualizarEstoque();

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function atualizarEstoque() {
    let lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    let totalItens = 0;
    let baixo = 0;

    produtos.forEach((produto, index) => {
        totalItens += produto.quantidade;

        let status = produto.quantidade <= 5
            ? "Estoque baixo"
            : "Normal";

        if (produto.quantidade <= 5) {
            baixo++;
        }

        lista.innerHTML += `
            <tr>
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.preco.toFixed(2)}</td>
                <td class="${produto.quantidade <= 5
                    ? 'status-baixo' : 'status-normal'}">
                    ${status}
                </td>
                <td>
                    <button class="excluir"
                        onclick="excluirProduto(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalProdutos").innerText =
        produtos.length;

    document.getElementById("totalItens").innerText =
        totalItens;

    document.getElementById("estoqueBaixo").innerText =
        baixo;
}

function excluirProduto(index) {
    produtos.splice(index, 1);
    atualizarEstoque();
}
