JavaScript



let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function salvar() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

function cadastrar() {
    let nome = document.getElementById("nome").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let preco = Number(document.getElementById("preco").value);

    if (nome === "" || quantidade <= 0 || preco <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    let produto = {
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    salvar();
    mostrar();

    document.getElementById("nome").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function excluir(index) {
    produtos.splice(index, 1);
    salvar();
    mostrar();
}

function mostrar() {
    let lista = document.getElementById("lista");

    lista.innerHTML = "";

    let totalQuantidade = 0;

    produtos.forEach((produto, index) => {
        totalQuantidade += produto.quantidade;

        lista.innerHTML += `
            <tr>
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.preco.toFixed(2)}</td>
                <td>
                    <button class="excluir"
                    onclick="excluir(${index})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").textContent = produtos.length;

    document.getElementById("quantidadeTotal").textContent = totalQuantidade;
}

mostrar();