
let produtos = [];

function cadastrar() {
    let codigo = Number(document.getElementById("codigo").value);
    let descricao = document.getElementById("descricao").value;
    let quantidade = Number(document.getElementById("quantidade").value);
    let valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao || quantidade < 0 || !Number.isFinite(valor) || valor < 0 ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === "") {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    produtos.push({
        codigo,
        descricao,
        quantidade,
        valor
    });

    alert("Produto cadastrado com sucesso!");
    limpar();
}

function listar() {
    let lista = document.getElementById("lista");

    if (produtos.length === 0) {
        lista.innerHTML = "Nenhum produto cadastrado.";
        return;
    }

    lista.innerHTML = "";

    produtos.forEach(p => {
        lista.innerHTML += `
            <p>
                <strong>Código:</strong> ${p.codigo}<br>
                <strong>Descrição:</strong> ${p.descricao}<br>
                <strong>Quantidade:</strong> ${p.quantidade}<br>
                <strong>Valor:</strong> R$ ${p.valor.toFixed(2)}
            </p>
            <hr>
        `;
    });
}

function alterarValor() {
    let codigo = Number(prompt("Digite o código do produto:"));
    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        let novoValor = prompt("Digite o novo valor:");

        if (novoValor === null || novoValor.trim() === "" ||
            !Number.isFinite(Number(novoValor)) || Number(novoValor) < 0) {
            alert("Valor inválido!");
            return;
        }

        produto.valor = Number(novoValor);
        alert("Valor alterado com sucesso!");
        listar();
    } else {
        alert("Produto não encontrado!");
    }
}

function alterarQuantidade() {
    let codigo = Number(prompt("Digite o código do produto:"));
    let produto = produtos.find(p => p.codigo === codigo);

    if (produto) {
        let novaQuantidade = prompt("Digite a nova quantidade:");

        if (novaQuantidade === null || novaQuantidade.trim() === "" ||
            !Number.isInteger(Number(novaQuantidade)) ||
            Number(novaQuantidade) < 0) {
            alert("Quantidade inválida!");
            return;
        }

        produto.quantidade = Number(novaQuantidade);
        alert("Quantidade alterada com sucesso!");
        listar();
    } else {
        alert("Produto não encontrado!");
    }
}

function limpar() {
    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";
}
