
let estoque = [];

function adicionarCalcado() {
    const nome = document.getElementById("nome").value.trim();
    const tamanho = Number(document.getElementById("tamanho").value);
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (nome === "" || tamanho <= 0 || quantidade <= 0 || preco <= 0) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const calcado = {
        nome: nome,
        tamanho: tamanho,
        quantidade: quantidade,
        preco: preco
    };

    estoque.push(calcado);

    atualizarEstoque();

    document.getElementById("nome").value = "";
    document.getElementById("tamanho").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("preco").value = "";
}

function atualizarEstoque() {
    const lista = document.getElementById("listaEstoque");

    lista.innerHTML = "";

    estoque.forEach((calcado, index) => {
        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${calcado.nome}</td>
            <td>${calcado.tamanho}</td>
            <td>${calcado.quantidade}</td>
            <td>R$ ${calcado.preco.toFixed(2)}</td>
            <td>
                <button class="remover" onclick="removerCalcado(${index})">
                    Remover
                </button>
            </td>
        `;

        lista.appendChild(linha);
    });
}

function removerCalcado(index) {
    estoque.splice(index, 1);
    atualizarEstoque();
}
