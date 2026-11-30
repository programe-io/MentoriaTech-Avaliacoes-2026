
let produtos = [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (codigo <= 0 || quantidade < 0 || valor < 0 || !descricao) {
        alert("Preencha os campos corretamente!");
        return;
    }

    const existe = produtos.some(p => p.codigo === codigo);

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    form.reset();

    listarProdutos();

    alert("Produto cadastrado com sucesso!");
});

function listarProdutos(filtro = "") {
    lista.innerHTML = "";

    const encontrados = produtos.filter(p =>
        p.codigo.toString().includes(filtro) ||
        p.descricao.toLowerCase().includes(filtro.toLowerCase())
    );

    encontrados.forEach(produto => {
        const linha = document.createElement("tr");

        const celulas = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        celulas.forEach(valor => {
            const td = document.createElement("td");
            td.textContent = valor;
            linha.appendChild(td);
        });

        const acoes = document.createElement("td");

        const editarValor = document.createElement("button");
        editarValor.textContent = "Valor";
        editarValor.className = "editar";
        editarValor.addEventListener("click", () => alterarValor(produto.codigo));

        const editarQuantidade = document.createElement("button");
        editarQuantidade.textContent = "Quantidade";
        editarQuantidade.className = "editar";
        editarQuantidade.addEventListener("click", () => alterarQuantidade(produto.codigo));

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";
        excluir.addEventListener("click", () => excluirProduto(produto.codigo));

        acoes.append(editarValor, editarQuantidade, excluir);
        linha.appendChild(acoes);

        lista.appendChild(linha);
    });

    atualizarResumo();
}

function alterarValor(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    const novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido!");
        return;
    }

    produto.valor = valor;

    listarProdutos(document.getElementById("pesquisa").value);
    alert("Valor alterado com sucesso!");
}

function alterarQuantidade(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    produto.quantidade = quantidade;

    listarProdutos(document.getElementById("pesquisa").value);
    alert("Quantidade alterada com sucesso!");
}

function excluirProduto(codigo) {
    if (!confirm("Deseja realmente excluir este produto?")) return;

    produtos = produtos.filter(p => p.codigo !== codigo);

    listarProdutos(document.getElementById("pesquisa").value);
}

function atualizarResumo() {
    const totalProdutos = produtos.length;

    const totalQuantidade = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const valorTotal = produtos.reduce(
        (total, p) => total + p.quantidade * p.valor, 0
    );

    document.getElementById("totalProdutos").textContent = totalProdutos;

    document.getElementById("totalQuantidade").textContent = totalQuantidade;

    document.getElementById("valorTotal").textContent =
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

document.getElementById("pesquisa").addEventListener("input", function() {
    listarProdutos(this.value);
});

listarProdutos();
