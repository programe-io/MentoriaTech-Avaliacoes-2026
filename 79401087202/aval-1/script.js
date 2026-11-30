
// ===================================
// CONTROLE DE ESTOQUE
// FLORICULTURA E CAFETERIA
// ===================================

// Recuperar produtos salvos no navegador
let produtos = JSON.parse(
    localStorage.getItem("produtos")
) || [];

let editando = null;

const form = document.getElementById("formProduto");

// ===================================
// SALVAR DADOS
// ===================================

function salvarDados() {
    localStorage.setItem(
        "produtos",
        JSON.stringify(produtos)
    );
}

// ===================================
// FORMATAR MOEDA
// ===================================

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ===================================
// CADASTRAR PRODUTO
// ===================================

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value;
    const preco = Number(document.getElementById("preco").value);
    const quantidade = Number(document.getElementById("quantidade").value);
    const minimo = Number(document.getElementById("minimo").value);

    if (
        !codigo ||
        !nome ||
        !categoria ||
        !Number.isFinite(preco) ||
        !Number.isInteger(quantidade) ||
        !Number.isInteger(minimo) ||
        preco < 0 ||
        quantidade < 0 ||
        minimo < 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // Verificar código duplicado
    const duplicado = produtos.some((produto, index) =>
        produto.codigo.toLowerCase() === codigo.toLowerCase()
        && index !== editando
    );

    if (duplicado) {
        alert("Este código já está cadastrado!");
        return;
    }

    const produto = {
        codigo: codigo,
        nome: nome,
        categoria: categoria,
        preco: preco,
        quantidade: quantidade,
        minimo: minimo
    };

    if (editando !== null) {

        produtos[editando] = produto;
        alert("Produto atualizado com sucesso!");

        editando = null;

    } else {

        produtos.push(produto);
        alert("Produto cadastrado com sucesso!");

    }

    salvarDados();
    atualizarTabela();
    form.reset();

    document.getElementById("btnSalvar").textContent =
        "Cadastrar Produto";

});

// ===================================
// MOSTRAR PRODUTOS NA TABELA
// ===================================

function atualizarTabela(filtro = "") {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    const filtrados = produtos
        .map((produto, index) => ({ produto, index }))
        .filter(({ produto }) =>
            produto.nome.toLowerCase().includes(filtro.toLowerCase()) ||
            produto.codigo.toLowerCase().includes(filtro.toLowerCase())
        );

    filtrados.forEach(({ produto, index }) => {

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

            const celula = document.createElement("td");

            celula.textContent = valor;

            linha.appendChild(celula);

        });

        if (produto.quantidade <= produto.minimo) {
            linha.children[5].className = "baixo";
        }

        // Botões de ação
        const acoes = document.createElement("td");

        const btnEditar = document.createElement("button");

        btnEditar.textContent = "Editar";
        btnEditar.className = "editar";

        btnEditar.onclick = function() {
            editarProduto(index);
        };

        const btnExcluir = document.createElement("button");

        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "excluir";

        btnExcluir.onclick = function() {
            excluirProduto(index);
        };

        acoes.append(btnEditar, btnExcluir);

        linha.appendChild(acoes);

        lista.appendChild(linha);

    });

    atualizarResumo();

}

// ===================================
// ATUALIZAR RESUMO DO ESTOQUE
// ===================================

function atualizarResumo() {

    // Total de produtos cadastrados
    const totalProdutos = produtos.length;

    // Quantidade total de itens
    const totalItens = produtos.reduce(
        (total, produto) =>
            total + produto.quantidade, 0
    );

    // Valor total do estoque
    const valor = produtos.reduce(
        (total, produto) =>
            total + (produto.preco * produto.quantidade), 0
    );

    // Produtos com estoque baixo
    const baixo = produtos.filter(
        produto =>
            produto.quantidade <= produto.minimo
    ).length;

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalItens").textContent =
        totalItens;

    document.getElementById("valorEstoque").textContent =
        moeda(valor);

    document.getElementById("estoqueBaixo").textContent =
        baixo;

}

// ===================================
// EDITAR PRODUTO
// ===================================

function editarProduto(index) {

    const produto = produtos[index];

    document.getElementById("codigo").value =
        produto.codigo;

    document.getElementById("nome").value =
        produto.nome;

    document.getElementById("categoria").value =
        produto.categoria;

    document.getElementById("preco").value =
        produto.preco;

    document.getElementById("quantidade").value =
        produto.quantidade;

    document.getElementById("minimo").value =
        produto.minimo;

    editando = index;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// ===================================
// EXCLUIR PRODUTO
// ===================================

function excluirProduto(index) {

    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {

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

        alert("Produto excluído com sucesso!");

    }

}

// ===================================
// PESQUISAR PRODUTOS
// ===================================

document.getElementById("pesquisa")
.addEventListener("input", function() {

    atualizarTabela(this.value);

});

// ===================================
// INICIALIZAR SISTEMA
// ===================================

atualizarTabela();
