
// =====================================
// SISTEMA DE CONTROLE DE ESTOQUE
// =====================================

// CARREGAR PRODUTOS SALVOS
let produtos = JSON.parse(
    localStorage.getItem("estoque")
) || [];


// =====================================
// SALVAR DADOS
// =====================================

function salvar() {
    localStorage.setItem(
        "estoque",
        JSON.stringify(produtos)
    );
}


// =====================================
// FORMATAR VALORES EM REAIS
// =====================================

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// =====================================
// CADASTRAR PRODUTO
// =====================================

document.getElementById("formProduto")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo")
        .value.trim();

    const nome = document.getElementById("nome")
        .value.trim();

    const categoria = document.getElementById("categoria")
        .value.trim();

    const preco = Number(
        document.getElementById("preco").value
    );

    const quantidade = Number(
        document.getElementById("quantidade").value
    );

    const minimo = Number(
        document.getElementById("minimo").value
    );

    // VERIFICAR CÓDIGO REPETIDO
    const existe = produtos.some(
        p => p.codigo.toLowerCase() === codigo.toLowerCase()
    );

    if (existe) {
        alert("Este código já está cadastrado!");
        return;
    }

    // VALIDAR INFORMAÇÕES
    if (
        !codigo ||
        !nome ||
        !categoria ||
        !Number.isFinite(preco) ||
        preco <= 0 ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isInteger(minimo) ||
        minimo < 0
    ) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    // ADICIONAR PRODUTO
    const produto = {
        codigo: codigo,
        nome: nome,
        categoria: categoria,
        preco: preco,
        quantidade: quantidade,
        minimo: minimo
    };

    produtos.push(produto);

    salvar();
    atualizar();

    this.reset();

    alert("Produto cadastrado com sucesso!");

});


// =====================================
// ATUALIZAR TABELA E INDICADORES
// =====================================

function atualizar() {

    const lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach((produto, index) => {

        const linha = document.createElement("tr");

        // CÓDIGO
        const tdCodigo = document.createElement("td");
        tdCodigo.textContent = produto.codigo;

        // NOME
        const tdNome = document.createElement("td");
        tdNome.textContent = produto.nome;

        // CATEGORIA
        const tdCategoria = document.createElement("td");
        tdCategoria.textContent = produto.categoria;

        // PREÇO
        const tdPreco = document.createElement("td");
        tdPreco.textContent = moeda(produto.preco);

        // QUANTIDADE
        const tdQuantidade = document.createElement("td");
        tdQuantidade.textContent = produto.quantidade;

        // STATUS
        const tdStatus = document.createElement("td");

        if (produto.quantidade <= produto.minimo) {

            tdStatus.textContent = "Estoque baixo";
            tdStatus.className = "baixo";

        } else {

            tdStatus.textContent = "Normal";
            tdStatus.className = "normal";

        }

        // AÇÕES
        const tdAcoes = document.createElement("td");

        const acoes = document.createElement("div");
        acoes.className = "acoes";

        // BOTÃO ENTRADA
        const btnEntrada = document.createElement("button");

        btnEntrada.textContent = "+ Entrada";
        btnEntrada.className = "btn-entrada";

        btnEntrada.addEventListener("click", () => {
            movimentar(index, "entrada");
        });

        // BOTÃO SAÍDA
        const btnSaida = document.createElement("button");

        btnSaida.textContent = "- Saída";
        btnSaida.className = "btn-saida";

        btnSaida.addEventListener("click", () => {
            movimentar(index, "saida");
        });

        // BOTÃO EXCLUIR
        const btnExcluir = document.createElement("button");

        btnExcluir.textContent = "Excluir";
        btnExcluir.className = "btn-excluir";

        btnExcluir.addEventListener("click", () => {
            remover(index);
        });

        acoes.append(
            btnEntrada,
            btnSaida,
            btnExcluir
        );

        tdAcoes.appendChild(acoes);

        // ADICIONAR COLUNAS
        linha.append(
            tdCodigo,
            tdNome,
            tdCategoria,
            tdPreco,
            tdQuantidade,
            tdStatus,
            tdAcoes
        );

        lista.appendChild(linha);

    });


    // =====================================
    // ATUALIZAR INDICADORES
    // =====================================

    // TOTAL DE PRODUTOS
    document.getElementById("totalProdutos")
        .textContent = produtos.length;

    // TOTAL DE UNIDADES
    const unidades = produtos.reduce(
        (total, p) => total + p.quantidade,
        0
    );

    document.getElementById("totalUnidades")
        .textContent = unidades;

    // VALOR TOTAL DO ESTOQUE
    const valor = produtos.reduce(
        (total, p) => total + (p.preco * p.quantidade),
        0
    );

    document.getElementById("valorEstoque")
        .textContent = moeda(valor);

    // PRODUTOS COM ESTOQUE BAIXO
    const baixo = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    document.getElementById("estoqueBaixo")
        .textContent = baixo;

    filtrar();

}


// =====================================
// ENTRADA E SAÍDA DE PRODUTOS
// =====================================

function movimentar(index, tipo) {

    const quantidade = Number(
        prompt("Informe a quantidade:")
    );

    if (
        !Number.isInteger(quantidade) ||
        quantidade <= 0
    ) {
        alert("Informe uma quantidade inteira válida!");
        return;
    }

    // ENTRADA
    if (tipo === "entrada") {

        produtos[index].quantidade += quantidade;

        alert("Entrada registrada com sucesso!");

    }

    // SAÍDA
    else {

        if (quantidade > produtos[index].quantidade) {

            alert("Estoque insuficiente!");
            return;

        }

        produtos[index].quantidade -= quantidade;

        alert("Saída registrada com sucesso!");

    }

    salvar();
    atualizar();

}


// =====================================
// EXCLUIR PRODUTO
// =====================================

function remover(index) {

    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (confirmar) {

        produtos.splice(index, 1);

        salvar();
        atualizar();

        alert("Produto excluído com sucesso!");

    }

}


// =====================================
// PESQUISAR PRODUTOS
// =====================================

function filtrar() {

    const pesquisa = document.getElementById("pesquisa")
        .value.toLowerCase();

    const linhas = document.querySelectorAll(
        "#listaProdutos tr"
    );

    linhas.forEach(linha => {

        const texto = linha.textContent.toLowerCase();

        linha.style.display = texto.includes(pesquisa)
            ? ""
            : "none";

    });

}


// =====================================
// EVENTO DE PESQUISA
// =====================================

document.getElementById("pesquisa")
.addEventListener("input", filtrar);


// =====================================
// INICIALIZAR SISTEMA
// =====================================

atualizar();
