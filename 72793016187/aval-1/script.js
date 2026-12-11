
let produtos = [];

function cadastrarProduto() {
    let codigo = document.getElementById("codigo").value;
    let descricao = document.getElementById("descricao").value;
    let quantidade = document.getElementById("quantidade").value;
    let valor = document.getElementById("valor").value;

    if (!codigo || !descricao || quantidade === "" || valor === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
        return;
    }

    produtos.push({
        codigo: codigo,
        descricao: descricao,
        quantidade: Number(quantidade),
        valor: Number(valor)
    });

    alert("Produto cadastrado com sucesso!");

    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";

    listarProdutos();
}

function listarProdutos() {
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = "<h2>Produtos cadastrados</h2>";

    if (produtos.length === 0) {
        resultado.innerHTML += "<p>Nenhum produto cadastrado.</p>";
        return;
    }

    produtos.forEach(produto => {
        resultado.innerHTML += `
            <div class="produto">
                <strong>${produto.descricao}</strong><br>
                Código: ${produto.codigo}<br>
                Quantidade: ${produto.quantidade}<br>
                Valor: R$ ${produto.valor.toFixed(2)}
            </div>
        `;
    });
}

function alterarValor() {
    let codigo = prompt("Digite o código do produto:");

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "" ||
        !Number.isFinite(Number(novoValor)) || Number(novoValor) < 0) {
        alert("Informe um valor válido!");
        return;
    }

    produto.valor = Number(novoValor);

    alert("Valor atualizado com sucesso!");

    listarProdutos();
}

function alterarQuantidade() {
    let codigo = prompt("Digite o código do produto:");

    let produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    let novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "" ||
        !Number.isInteger(Number(novaQuantidade)) || Number(novaQuantidade) < 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    produto.quantidade = Number(novaQuantidade);

    alert("Quantidade atualizada com sucesso!");

    listarProdutos();
}
