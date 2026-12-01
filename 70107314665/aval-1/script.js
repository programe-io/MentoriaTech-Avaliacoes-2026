
const chaveEstoque = "produtos_estoque";

let produtos = carregarProdutos();

// ELEMENTOS DO HTML
const formProduto = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");
const busca = document.getElementById("busca");

const produtoId = document.getElementById("produtoId");
const nome = document.getElementById("nome");
const categoria = document.getElementById("categoria");
const preco = document.getElementById("preco");
const quantidade = document.getElementById("quantidade");

const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

// CARREGAR PRODUTOS
function carregarProdutos() {
    try {
        return JSON.parse(localStorage.getItem(chaveEstoque)) || [];
    } catch {
        return [];
    }
}

// SALVAR PRODUTOS
function salvarProdutos() {
    localStorage.setItem(chaveEstoque, JSON.stringify(produtos));
}

// FORMATAR VALORES EM REAIS
function formatar(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// ATUALIZAR RESUMO
function atualizarResumo() {
    const total = produtos.length;

    const unidades = produtos.reduce(
        (soma, produto) => soma + produto.quantidade, 0
    );

    const baixo = produtos.filter(
        produto => produto.quantidade <= 5
    ).length;

    const valor = produtos.reduce(
        (soma, produto) =>
            soma + produto.preco * produto.quantidade, 0
    );

    document.getElementById("totalProdutos").textContent = total;

    document.getElementById("totalUnidades").textContent = unidades;

    document.getElementById("estoqueBaixo").textContent = baixo;

    document.getElementById("valorEstoque").textContent =
        formatar(valor);
}

// CRIAR BOTÃO DE AÇÃO
function criarBotao(texto, classe, acao, id) {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.textContent = texto;
    botao.className = `acao ${classe}`;
    botao.dataset.acao = acao;
    botao.dataset.id = id;

    return botao;
}

// CRIAR LINHA DA TABELA
function criarLinha(produto) {
    const tr = document.createElement("tr");

    const dados = [
        produto.id,
        produto.nome,
        produto.categoria,
        formatar(produto.preco),
        produto.quantidade
    ];

    dados.forEach(valor => {
        const td = document.createElement("td");
        td.textContent = valor;
        tr.appendChild(td);
    });

    // STATUS DO ESTOQUE
    const tdStatus = document.createElement("td");
    const selo = document.createElement("span");

    if (produto.quantidade <= 5) {
        selo.textContent = "Estoque baixo";
        selo.className = "status baixo";
    } else {
        selo.textContent = "Disponível";
        selo.className = "status disponivel";
    }

    tdStatus.appendChild(selo);
    tr.appendChild(tdStatus);

    // BOTÕES DE AÇÃO
    const tdAcoes = document.createElement("td");
    const acoes = document.createElement("div");

    acoes.className = "acoes";

    acoes.appendChild(
        criarBotao("Editar", "editar", "editar", produto.id)
    );

    acoes.appendChild(
        criarBotao("+ Entrada", "entrada", "entrada", produto.id)
    );

    acoes.appendChild(
        criarBotao("- Saída", "saida", "saida", produto.id)
    );

    acoes.appendChild(
        criarBotao("Excluir", "excluir", "excluir", produto.id)
    );

    tdAcoes.appendChild(acoes);
    tr.appendChild(tdAcoes);

    return tr;
}

// RENDERIZAR PRODUTOS
function render() {
    const termo = busca.value.trim().toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo) ||
        produto.categoria.toLowerCase().includes(termo) ||
        String(produto.id).includes(termo)
    );

    listaProdutos.replaceChildren();

    if (filtrados.length === 0) {
        const tr = document.createElement("tr");
        const td = document.createElement("td");

        td.colSpan = 7;
        td.textContent = "Nenhum produto encontrado.";
        td.style.textAlign = "center";

        tr.appendChild(td);
        listaProdutos.appendChild(tr);
    } else {
        filtrados.forEach(produto => {
            listaProdutos.appendChild(criarLinha(produto));
        });
    }

    atualizarResumo();
}

// CADASTRAR E EDITAR PRODUTO
formProduto.addEventListener("submit", function(event) {
    event.preventDefault();

    const nomeProduto = nome.value.trim();
    const categoriaProduto = categoria.value.trim();
    const precoProduto = Number(preco.value);
    const quantidadeProduto = Number(quantidade.value);

    if (
        !nomeProduto ||
        !categoriaProduto ||
        preco.value === "" ||
        quantidade.value === "" ||
        !Number.isFinite(precoProduto) ||
        !Number.isInteger(quantidadeProduto) ||
        precoProduto <= 0 ||
        quantidadeProduto < 0
    ) {
        alert("Preencha os campos corretamente.");
        return;
    }

    if (produtoId.value) {
        const produto = produtos.find(
            item => item.id === Number(produtoId.value)
        );

        if (!produto) {
            alert("Produto não encontrado.");
            return;
        }

        produto.nome = nomeProduto;
        produto.categoria = categoriaProduto;
        produto.preco = precoProduto;
        produto.quantidade = quantidadeProduto;

        alert("Produto atualizado com sucesso!");

    } else {
        const novoProduto = {
            id: Date.now(),
            nome: nomeProduto,
            categoria: categoriaProduto,
            preco: precoProduto,
            quantidade: quantidadeProduto
        };

        produtos.push(novoProduto);

        alert("Produto cadastrado com sucesso!");
    }

    salvarProdutos();
    formProduto.reset();
    produtoId.value = "";
    btnSalvar.textContent = "Cadastrar produto";
    btnCancelar.hidden = true;

    render();
});

// EDITAR PRODUTO
function editarProduto(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    produtoId.value = produto.id;
    nome.value = produto.nome;
    categoria.value = produto.categoria;
    preco.value = produto.preco;
    quantidade.value = produto.quantidade;

    btnSalvar.textContent = "Salvar alterações";
    btnCancelar.hidden = false;

    formProduto.scrollIntoView({
        behavior: "smooth"
    });
}

// CANCELAR EDIÇÃO
btnCancelar.addEventListener("click", function() {
    formProduto.reset();

    produtoId.value = "";
    btnSalvar.textContent = "Cadastrar produto";
    btnCancelar.hidden = true;
});

// EXCLUIR PRODUTO
function excluirProduto(id) {
    const confirmar = confirm(
        "Deseja realmente excluir este produto?"
    );

    if (!confirmar) return;

    produtos = produtos.filter(produto => produto.id !== id);

    salvarProdutos();
    render();

    alert("Produto excluído com sucesso!");
}

// ENTRADA DE ESTOQUE
function entradaEstoque(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const valor = prompt(
        `Quantas unidades deseja adicionar ao produto ${produto.nome}?`
    );

    if (valor === null) return;

    if (!/^\d+$/.test(valor.trim()) || Number(valor) <= 0) {
        alert("Informe uma quantidade inteira maior que zero.");
        return;
    }

    produto.quantidade += Number(valor);

    salvarProdutos();
    render();

    alert("Entrada registrada com sucesso!");
}

// SAÍDA DE ESTOQUE
function saidaEstoque(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) return;

    const valor = prompt(
        `Quantas unidades deseja retirar de ${produto.nome}?\nDisponível: ${produto.quantidade}`
    );

    if (valor === null) return;

    if (!/^\d+$/.test(valor.trim()) || Number(valor) <= 0) {
        alert("Informe uma quantidade inteira maior que zero.");
        return;
    }

    const quantidadeSaida = Number(valor);

    if (quantidadeSaida > produto.quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    produto.quantidade -= quantidadeSaida;

    salvarProdutos();
    render();

    alert("Saída registrada com sucesso!");
}

// EVENTOS DOS BOTÕES DA TABELA
listaProdutos.addEventListener("click", function(event) {
    const botao = event.target.closest("button");

    if (!botao) return;

    const acao = botao.dataset.acao;
    const id = Number(botao.dataset.id);

    if (acao === "editar") {
        editarProduto(id);
    }

    if (acao === "excluir") {
        excluirProduto(id);
    }

    if (acao === "entrada") {
        entradaEstoque(id);
    }

    if (acao === "saida") {
        saidaEstoque(id);
    }
});

// PESQUISAR PRODUTOS
busca.addEventListener("input", render);

// INICIAR A APLICAÇÃO
render();
