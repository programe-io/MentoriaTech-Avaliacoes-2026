
let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

let editando = null;

const form = document.getElementById("formProduto");

// SALVAR DADOS
function salvarDados() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

// FORMATAR VALORES
function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// CADASTRAR PRODUTO
form.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value;
    const preco = Number(document.getElementById("preco").value);
    const quantidade = Number(document.getElementById("quantidade").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (
        !codigo || !nome || !categoria ||
        !Number.isFinite(preco) ||
        !Number.isInteger(quantidade) ||
        !Number.isInteger(minimo) ||
        preco < 0 || quantidade < 0 || minimo < 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    const duplicado = produtos.some((p, index) =>
        p.codigo.toLowerCase() === codigo.toLowerCase()
        && index !== editando
    );

    if (duplicado) {
        alert("Código já cadastrado!");
        return;
    }

    const produto = {
        codigo,
        nome,
        categoria,
        preco,
        quantidade,
        minimo
    };

    if (editando !== null) {
        produtos[editando] = produto;
        editando = null;
        alert("Produto atualizado!");
    } else {
        produtos.push(produto);
        alert("Produto cadastrado!");
    }

    salvarDados();
    atualizarTabela();
    form.reset();

    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";

});

// ATUALIZAR TABELA
function atualizarTabela(filtro = "") {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos
        .map((produto, index) => ({ produto, index }))
        .filter(({ produto }) =>
            produto.nome.toLowerCase().includes(filtro.toLowerCase()) ||
            produto.codigo.toLowerCase().includes(filtro.toLowerCase())
        )
        .forEach(({ produto, index }) => {

            const situacao = produto.quantidade <= produto.minimo
                ? "Estoque baixo"
                : "Disponível";

            const linha = document.createElement("tr");

            const valores = [
                produto.codigo,
                produto.nome,
                produto.categoria,
                moeda(produto.preco),
                produto.quantidade,
                situacao
            ];

            valores.forEach(valor => {
                const td = document.createElement("td");
                td.textContent = valor;
                linha.appendChild(td);
            });

            if (produto.quantidade <= produto.minimo) {
                linha.children[5].className = "baixo";
            }

            const acoes = document.createElement("td");

            const editar = document.createElement("button");
            editar.textContent = "Editar";
            editar.className = "editar";
            editar.onclick = () => editarProduto(index);

            const excluir = document.createElement("button");
            excluir.textContent = "Excluir";
            excluir.className = "excluir";
            excluir.onclick = () => excluirProduto(index);

            acoes.append(editar, excluir);
            linha.appendChild(acoes);

            lista.appendChild(linha);

        });

    atualizarResumo();
}

// ATUALIZAR INDICADORES
function atualizarResumo() {

    const totalProdutos = produtos.length;

    const totalItens = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const valorEstoque = produtos.reduce(
        (total, p) => total + (p.preco * p.quantidade), 0
    );

    const estoqueBaixo = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalItens").textContent =
        totalItens;

    document.getElementById("valorEstoque").textContent =
        moeda(valorEstoque);

    document.getElementById("estoqueBaixo").textContent =
        estoqueBaixo;
}

// EDITAR PRODUTO
function editarProduto(index) {

    const p = produtos[index];

    document.getElementById("codigo").value = p.codigo;
    document.getElementById("nome").value = p.nome;
    document.getElementById("categoria").value = p.categoria;
    document.getElementById("preco").value = p.preco;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("minimo").value = p.minimo;

    editando = index;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// EXCLUIR PRODUTO
function excluirProduto(index) {

    if (confirm("Deseja realmente excluir este produto?")) {

        produtos.splice(index, 1);

        if (editando === index) {
            editando = null;
            form.reset();

            document.getElementById("btnSalvar").textContent =
                "Cadastrar Produto";

        } else if (editando !== null && editando > index) {
            editando--;
        }

        salvarDados();
        atualizarTabela();

        alert("Produto excluído!");
    }
}

// PESQUISAR PRODUTOS
document.getElementById("pesquisa")
.addEventListener("input", function() {
    atualizarTabela(this.value);
});

// INICIAR SISTEMA
atualizarTabela();
