
const produtoForm = document.getElementById("produtoForm");

const codigoInput = document.getElementById("codigo");
const descricaoInput = document.getElementById("descricao");
const quantidadeInput = document.getElementById("quantidade");
const precoInput = document.getElementById("preco");
const produtoIdInput = document.getElementById("produtoId");

const listaProdutos = document.getElementById("listaProdutos");
const pesquisaInput = document.getElementById("pesquisa");

const totalProdutos = document.getElementById("totalProdutos");
const totalUnidades = document.getElementById("totalUnidades");
const valorEstoque = document.getElementById("valorEstoque");

const tituloFormulario = document.getElementById("tituloFormulario");
const btnSalvar = document.getElementById("btnSalvar");
const btnCancelar = document.getElementById("btnCancelar");

const mensagemVazia = document.getElementById("mensagemVazia");
const notificacao = document.getElementById("notificacao");

const CHAVE_ESTOQUE = "controleEstoqueProdutos";

let produtos = [];

// CARREGAR PRODUTOS

function carregarProdutos() {
    try {
        const dados = localStorage.getItem(CHAVE_ESTOQUE);
        produtos = dados ? JSON.parse(dados) : [];

        if (!Array.isArray(produtos)) {
            produtos = [];
        }
    } catch (erro) {
        produtos = [];
        mostrarNotificacao("Não foi possível carregar os produtos.");
    }

    atualizarSistema();
}

// SALVAR PRODUTOS

function salvarProdutos() {
    try {
        localStorage.setItem(
            CHAVE_ESTOQUE,
            JSON.stringify(produtos)
        );

        return true;
    } catch (erro) {
        mostrarNotificacao("Erro ao salvar os dados do estoque.");
        return false;
    }
}

// FORMATAR VALORES EM REAIS

function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// PROTEGER TEXTO EXIBIDO NA TABELA

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return caracteres[caractere];
    });
}

// MOSTRAR NOTIFICAÇÃO

let temporizador;

function mostrarNotificacao(mensagem) {
    notificacao.textContent = mensagem;
    notificacao.classList.add("mostrar");

    clearTimeout(temporizador);

    temporizador = setTimeout(() => {
        notificacao.classList.remove("mostrar");
    }, 3000);
}

// CADASTRAR OU EDITAR PRODUTO

produtoForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = codigoInput.value.trim();
    const descricao = descricaoInput.value.trim();
    const quantidade = Number(quantidadeInput.value);
    const preco = Number(precoInput.value);

    const idAtual = produtoIdInput.value;

    // VALIDAR INFORMAÇÕES

    if (!codigo || !descricao) {
        mostrarNotificacao("Preencha todos os campos.");
        return;
    }

    if (
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(preco) ||
        preco < 0
    ) {
        mostrarNotificacao("Informe quantidade e preço válidos.");
        return;
    }

    // VERIFICAR CÓDIGO REPETIDO

    const codigoExiste = produtos.some(produto => {
        return (
            produto.codigo.toLowerCase() === codigo.toLowerCase() &&
            produto.id !== idAtual
        );
    });

    if (codigoExiste) {
        mostrarNotificacao("Este código já está cadastrado.");
        return;
    }

    // CRIAR OBJETO DO PRODUTO

    const produto = {
        id: idAtual || (
            window.crypto && crypto.randomUUID
                ? crypto.randomUUID()
                : String(Date.now())
        ),
        codigo,
        descricao,
        quantidade,
        preco
    };

    // VERIFICAR SE É CADASTRO OU EDIÇÃO

    if (idAtual) {
        const indice = produtos.findIndex(
            item => item.id === idAtual
        );

        if (indice !== -1) {
            produtos[indice] = produto;
        }

        mostrarNotificacao("Produto atualizado com sucesso!");
    } else {
        produtos.push(produto);
        mostrarNotificacao("Produto cadastrado com sucesso!");
    }

    if (salvarProdutos()) {
        atualizarSistema();
        limparFormulario();
    }
});

// LISTAR PRODUTOS

function listarProdutos() {
    const termo = pesquisaInput.value.trim().toLowerCase();

    const produtosFiltrados = produtos.filter(produto => {
        return (
            produto.codigo.toLowerCase().includes(termo) ||
            produto.descricao.toLowerCase().includes(termo)
        );
    });

    listaProdutos.innerHTML = "";

    mensagemVazia.hidden = produtosFiltrados.length > 0;

    if (produtosFiltrados.length === 0) {
        return;
    }

    produtosFiltrados.forEach(produto => {
        const valorTotal = produto.quantidade * produto.preco;

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escaparHTML(produto.codigo)}</td>

            <td>${escaparHTML(produto.descricao)}</td>

            <td>${produto.quantidade}</td>

            <td>${formatarMoeda(produto.preco)}</td>

            <td>${formatarMoeda(valorTotal)}</td>

            <td>
                <button
                    class="btn-editar"
                    data-acao="editar"
                    data-id="${escaparHTML(produto.id)}"
                >
                    Editar
                </button>

                <button
                    class="btn-excluir"
                    data-acao="excluir"
                    data-id="${escaparHTML(produto.id)}"
                >
                    Excluir
                </button>
            </td>
        `;

        listaProdutos.appendChild(linha);
    });
}

// EDITAR OU EXCLUIR PRODUTO

listaProdutos.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-acao]");

    if (!botao) {
        return;
    }

    const id = botao.dataset.id;
    const acao = botao.dataset.acao;

    if (acao === "editar") {
        editarProduto(id);
    }

    if (acao === "excluir") {
        excluirProduto(id);
    }
});

// EDITAR PRODUTO

function editarProduto(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) {
        mostrarNotificacao("Produto não encontrado.");
        return;
    }

    produtoIdInput.value = produto.id;

    codigoInput.value = produto.codigo;
    descricaoInput.value = produto.descricao;
    quantidadeInput.value = produto.quantidade;
    precoInput.value = produto.preco;

    tituloFormulario.textContent = "Editar produto";
    btnSalvar.textContent = "Atualizar produto";
    btnCancelar.hidden = false;

    document.getElementById("tituloFormulario").scrollIntoView({
        behavior: "smooth"
    });
}

// EXCLUIR PRODUTO

function excluirProduto(id) {
    const produto = produtos.find(item => item.id === id);

    if (!produto) {
        mostrarNotificacao("Produto não encontrado.");
        return;
    }

    const confirmar = confirm(
        `Deseja excluir o produto ${produto.descricao}?`
    );

    if (!confirmar) {
        return;
    }

    produtos = produtos.filter(item => item.id !== id);

    if (salvarProdutos()) {
        atualizarSistema();
        mostrarNotificacao("Produto excluído com sucesso!");

        if (produtoIdInput.value === id) {
            limparFormulario();
        }
    }
}

// LIMPAR FORMULÁRIO

function limparFormulario() {
    produtoForm.reset();

    produtoIdInput.value = "";

    tituloFormulario.textContent = "Cadastrar produto";
    btnSalvar.textContent = "Cadastrar produto";

    btnCancelar.hidden = true;
}

// CANCELAR EDIÇÃO

btnCancelar.addEventListener("click", function() {
    limparFormulario();
    mostrarNotificacao("Edição cancelada.");
});

// ATUALIZAR INDICADORES

function atualizarResumo() {
    const quantidadeProdutos = produtos.length;

    const unidades = produtos.reduce((total, produto) => {
        return total + produto.quantidade;
    }, 0);

    const valorTotal = produtos.reduce((total, produto) => {
        return total + (produto.quantidade * produto.preco);
    }, 0);

    totalProdutos.textContent = quantidadeProdutos;

    totalUnidades.textContent = unidades;

    valorEstoque.textContent = formatarMoeda(valorTotal);
}

// ATUALIZAR SISTEMA

function atualizarSistema() {
    atualizarResumo();
    listarProdutos();
}

// PESQUISAR PRODUTOS

pesquisaInput.addEventListener("input", listarProdutos);

// INICIAR SISTEMA

carregarProdutos();
