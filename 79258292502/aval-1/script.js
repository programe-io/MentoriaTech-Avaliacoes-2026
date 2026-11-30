
let produtos = JSON.parse(
    localStorage.getItem("estoqueProdutos") || "[]"
);

function salvarDados() {
    localStorage.setItem(
        "estoqueProdutos",
        JSON.stringify(produtos)
    );
}

function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarResumo() {
    let unidades = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    let baixo = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    let valor = produtos.reduce(
        (total, p) => total + p.preco * p.quantidade, 0
    );

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        unidades;

    document.getElementById("estoqueBaixo").textContent =
        baixo;

    document.getElementById("valorEstoque").textContent =
        moeda(valor);
}

function renderizar() {
    let tabela = document.getElementById("listaProdutos");

    let busca = document.getElementById("pesquisa")
        .value.toLowerCase();

    tabela.innerHTML = "";

    produtos.filter(p =>
        p.nome.toLowerCase().includes(busca) ||
        p.codigo.toLowerCase().includes(busca) ||
        p.categoria.toLowerCase().includes(busca)
    ).forEach(p => {

        let status = p.quantidade <= p.minimo
            ? '<span class="baixo">Estoque baixo</span>'
            : '<span class="normal">Normal</span>';

        tabela.innerHTML += `
            <tr>
                <td>${p.codigo}</td>
                <td>${p.nome}</td>
                <td>${p.categoria}</td>
                <td>${moeda(p.preco)}</td>
                <td>${p.quantidade}</td>
                <td>${status}</td>
                <td>
                    <button class="btn-editar"
                        onclick="editar(${p.id})">Editar</button>

                    <button class="btn-excluir"
                        onclick="excluir(${p.id})">Excluir</button>
                </td>
            </tr>
        `;
    });

    atualizarResumo();
    atualizarSelecao();
}

document.getElementById("formProduto")
.addEventListener("submit", function(e) {
    e.preventDefault();

    let id = document.getElementById("produtoId").value;

    let codigo = document.getElementById("codigo").value.trim();
    let nome = document.getElementById("nome").value.trim();
    let categoria = document.getElementById("categoria").value.trim();

    let preco = Number(document.getElementById("preco").value);
    let quantidade = Number(document.getElementById("quantidade").value);
    let minimo = Number(document.getElementById("minimo").value);

    if (!codigo || !nome || !categoria ||
        !Number.isFinite(preco) || preco <= 0 ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isInteger(minimo) || minimo < 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    let duplicado = produtos.some(p =>
        p.codigo.toLowerCase() === codigo.toLowerCase() &&
        p.id !== Number(id)
    );

    if (duplicado) {
        alert("Código já cadastrado!");
        return;
    }

    if (id) {
        let p = produtos.find(p => p.id === Number(id));

        p.codigo = codigo;
        p.nome = nome;
        p.categoria = categoria;
        p.preco = preco;
        p.quantidade = quantidade;
        p.minimo = minimo;

    } else {
        produtos.push({
            id: Date.now(),
            codigo,
            nome,
            categoria,
            preco,
            quantidade,
            minimo
        });
    }

    salvarDados();
    this.reset();

    document.getElementById("produtoId").value = "";
    document.getElementById("botaoSalvar").textContent =
        "Cadastrar produto";

    renderizar();

    alert("Produto cadastrado com sucesso!");
});

function editar(id) {
    let p = produtos.find(p => p.id === id);

    if (!p) return;

    document.getElementById("produtoId").value = p.id;
    document.getElementById("codigo").value = p.codigo;
    document.getElementById("nome").value = p.nome;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("preco").value = p.preco;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("minimo").value = p.minimo;

    document.getElementById("botaoSalvar").textContent =
        "Salvar alterações";

    document.getElementById("formProduto").scrollIntoView({
        behavior: "smooth"
    });
}

function excluir(id) {
    if (!confirm("Deseja excluir este produto?")) return;

    produtos = produtos.filter(p => p.id !== id);

    salvarDados();
    renderizar();
}

function atualizarSelecao() {
    let select = document.getElementById("produtoMovimento");
    let selecionado = select.value;

    select.innerHTML =
        '<option value="">Selecione um produto</option>';

    produtos.forEach(p => {
        let option = document.createElement("option");

        option.value = p.id;
        option.textContent =
            p.nome + " (Estoque: " + p.quantidade + ")";

        select.appendChild(option);
    });

    if (produtos.some(p => String(p.id) === selecionado)) {
        select.value = selecionado;
    }
}

function movimentar(tipo) {
    let id = Number(
        document.getElementById("produtoMovimento").value
    );

    let quantidade = Number(
        document.getElementById("quantidadeMovimento").value
    );

    let produto = produtos.find(p => p.id === id);

    if (!produto) {
        alert("Selecione um produto!");
        return;
    }

    if (!Number.isInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade válida!");
        return;
    }

    if (tipo === "saida" && quantidade > produto.quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    if (tipo === "entrada") {
        produto.quantidade += quantidade;
    } else {
        produto.quantidade -= quantidade;
    }

    salvarDados();

    document.getElementById("quantidadeMovimento").value = "";

    renderizar();

    alert("Movimentação realizada com sucesso!");
}

renderizar();
