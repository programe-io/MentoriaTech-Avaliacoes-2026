
let produtos = [];

function cadastrarProduto() {
    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (!codigo || !descricao ||
        document.getElementById("quantidade").value === "" ||
        document.getElementById("valor").value === "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (quantidade < 0 || valor < 0 ||
        !Number.isFinite(quantidade) ||
        !Number.isFinite(valor)) {
        alert("Informe valores válidos!");
        return;
    }

    const existe = produtos.some(p => p.codigo === codigo);

    if (existe) {
        alert("Esse código já está cadastrado!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    alert("Produto cadastrado com sucesso!");

    limparCampos();
    listarProdutos();
}

function listarProdutos() {
    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach((produto, index) => {
        lista.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
                <td>
                    <div class="acoes">
                        <button class="preco"
                        onclick="alterarValor(${index})">
                            Preço
                        </button>

                        <button class="quantidade"
                        onclick="alterarQuantidade(${index})">
                            Estoque
                        </button>
                    </div>
                </td>
            </tr>
        `;
    });

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    const total = produtos.reduce(
        (soma, produto) => soma + produto.quantidade, 0
    );

    document.getElementById("totalItens").textContent = total;
}

function alterarValor(index) {
    const novoValor = prompt("Digite o novo valor:");

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produtos[index].valor = valor;

    alert("Valor alterado com sucesso!");
    listarProdutos();
}

function alterarQuantidade(index) {
    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    produtos[index].quantidade = quantidade;

    alert("Quantidade alterada com sucesso!");
    listarProdutos();
}

function limparCampos() {
    document.getElementById("codigo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("quantidade").value = "";
    document.getElementById("valor").value = "";
}
