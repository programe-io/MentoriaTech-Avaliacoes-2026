
"use strict";

// ==========================================
// 1. DADOS DO SISTEMA
// ==========================================

const CHAVE_ARMAZENAMENTO = "stockflow_produtos";

let produtos = carregarProdutos();
let temporizadorNotificacao = null;

const formatoMoeda = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});


// ==========================================
// 2. ARMAZENAMENTO
// ==========================================

function carregarProdutos() {
    try {
        const dados = localStorage.getItem(CHAVE_ARMAZENAMENTO);
        const lista = dados ? JSON.parse(dados) : [];

        return Array.isArray(lista) ? lista : [];
    } catch (erro) {
        console.error("Erro ao carregar produtos:", erro);
        return [];
    }
}

function salvarProdutos() {
    try {
        localStorage.setItem(
            CHAVE_ARMAZENAMENTO,
            JSON.stringify(produtos)
        );
    } catch (erro) {
        console.error("Erro ao salvar produtos:", erro);
        mostrarNotificacao(
            "Não foi possível salvar os dados no navegador.",
            "error"
        );
    }
}


// ==========================================
// 3. CONVERSÃO DE VALORES
// ==========================================

function converterValor(valor) {
    let texto = String(valor).trim().replace(/\s/g, "");

    if (texto === "") {
        return NaN;
    }

    // Aceita valores como 89,90 e 89.90.
    if (texto.includes(",") && texto.includes(".")) {
        texto = texto.replace(/\./g, "").replace(",", ".");
    } else {
        texto = texto.replace(",", ".");
    }

    return Number(texto);
}


// ==========================================
// 4. VALIDAÇÃO
// ==========================================

function validarProduto(descricao, quantidade, valor) {
    const nome = String(descricao).trim();

    if (nome.length < 5) {
        throw new Error(
            "A descrição deve ter pelo menos 5 caracteres."
        );
    }

    if (!Number.isInteger(quantidade) || quantidade < 1) {
        throw new Error(
            "A quantidade deve ser um número inteiro maior que zero."
        );
    }

    if (!Number.isFinite(valor) || valor < 0) {
        throw new Error(
            "Informe um valor válido, maior ou igual a zero."
        );
    }

    return true;
}


// ==========================================
// 5. CADASTRO
// ==========================================

function cadastrarProduto(descricao, quantidade, valor) {
    descricao = String(descricao).trim();

    validarProduto(descricao, quantidade, valor);

    const novoProduto = {
        codigo: produtos.length + 1,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);

    salvarProdutos();
    listarProdutos();
    atualizarIndicadores();

    return novoProduto;
}


// ==========================================
// 6. BUSCA
// ==========================================

function buscarProdutoPorCodigo(codigoProduto) {
    return produtos.find(
        produto => produto.codigo === Number(codigoProduto)
    );
}


// ==========================================
// 7. LISTAGEM
// ==========================================

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => {
        const mapa = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return mapa[caractere];
    });
}

function listarProdutos() {
    const tabela = document.getElementById("corpoTabela");

    if (!tabela) return;

    const campoPesquisa = document.getElementById("pesquisa");
    const termo = campoPesquisa
        ? campoPesquisa.value.trim().toLowerCase()
        : "";

    const encontrados = produtos.filter(produto =>
        produto.descricao.toLowerCase().includes(termo) ||
        String(produto.codigo).includes(termo)
    );

    if (encontrados.length === 0) {
        const mensagem = produtos.length === 0
            ? "Nenhum produto cadastrado"
            : "Nenhum produto encontrado";

        const complemento = produtos.length === 0
            ? "Os produtos cadastrados aparecerão aqui."
            : "Verifique o nome ou código pesquisado.";

        tabela.innerHTML = `
            <tr>
                <td colspan="5" class="empty-state">
                    <div class="empty-icon">▤</div>
                    <strong>${mensagem}</strong>
                    <span>${complemento}</span>
                </td>
            </tr>
        `;

        return;
    }

    tabela.innerHTML = encontrados.map(produto => {
        const total = produto.quantidade * produto.valor;

        return `
            <tr>
                <td>
                    <span class="product-code">#${produto.codigo}</span>
                </td>
                <td>
                    <span class="product-name">
                        ${escaparHTML(produto.descricao)}
                    </span>
                </td>
                <td>
                    <span class="quantity-badge">
                        ${produto.quantidade} un.
                    </span>
                </td>
                <td>${formatoMoeda.format(produto.valor)}</td>
                <td>
                    <span class="total-value">
                        ${formatoMoeda.format(total)}
                    </span>
                </td>
            </tr>
        `;
    }).join("");
}


// ==========================================
// 8. ATUALIZAÇÃO DO VALOR
// ==========================================

function atualizarValor(codigoProduto, novoValor) {
    const codigo = Number(codigoProduto);

    if (!Number.isInteger(codigo) || codigo < 1) {
        throw new Error("Informe um código válido.");
    }

    if (!Number.isFinite(novoValor) || novoValor < 0) {
        throw new Error("O novo valor não pode ser negativo.");
    }

    const produto = buscarProdutoPorCodigo(codigo);

    if (!produto) {
        throw new Error("Produto não encontrado.");
    }

    produto.valor = novoValor;

    salvarProdutos();
    listarProdutos();
    atualizarIndicadores();

    return produto;
}


// ==========================================
// 9. ATUALIZAÇÃO DA QUANTIDADE
// ==========================================

function atualizarQuantidade(codigoProduto, novaQuantidade) {
    const codigo = Number(codigoProduto);

    if (!Number.isInteger(codigo) || codigo < 1) {
        throw new Error("Informe um código válido.");
    }

    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
        throw new Error(
            "A quantidade deve ser um número inteiro maior que zero."
        );
    }

    const produto = buscarProdutoPorCodigo(codigo);

    if (!produto) {
        throw new Error("Produto não encontrado.");
    }

    produto.quantidade += novaQuantidade;

    salvarProdutos();
    listarProdutos();
    atualizarIndicadores();

    return produto;
}


// ==========================================
// 10. INDICADORES DO PAINEL
// ==========================================

function atualizarIndicadores() {
    const totalProdutos = produtos.length;

    const totalUnidades = produtos.reduce(
        (total, produto) => total + produto.quantidade,
        0
    );

    const valorEstoque = produtos.reduce(
        (total, produto) =>
            total + produto.quantidade * produto.valor,
        0
    );

    const elementoProdutos = document.getElementById("totalProdutos");
    const elementoUnidades = document.getElementById("totalUnidades");
    const elementoValor = document.getElementById("valorEstoque");
    const elementoContador = document.getElementById("contadorProdutos");

    if (elementoProdutos) {
        elementoProdutos.textContent = totalProdutos;
    }

    if (elementoUnidades) {
        elementoUnidades.textContent =
            totalUnidades.toLocaleString("pt-BR");
    }

    if (elementoValor) {
        elementoValor.textContent =
            formatoMoeda.format(valorEstoque);
    }

    if (elementoContador) {
        elementoContador.textContent =
            totalProdutos === 1
                ? "1 produto"
                : `${totalProdutos} produtos`;
    }
}


// ==========================================
// 11. NOTIFICAÇÕES
// ==========================================

function mostrarNotificacao(mensagem, tipo = "success") {
    const notificacao = document.getElementById("notificacao");

    if (!notificacao) {
        console.log(mensagem);
        return;
    }

    notificacao.textContent = mensagem;
    notificacao.className = `toast ${tipo} show`;

    clearTimeout(temporizadorNotificacao);

    temporizadorNotificacao = setTimeout(() => {
        notificacao.classList.remove("show");
    }, 3500);
}


// ==========================================
// 12. CONFIGURAÇÃO DOS FORMULÁRIOS
// ==========================================

function configurarEventos() {

    // CADASTRO DE PRODUTOS

    const formularioCadastro = document.getElementById("formCadastro");

    if (formularioCadastro) {
        formularioCadastro.addEventListener("submit", function(evento) {
            evento.preventDefault();

            try {
                const descricao =
                    document.getElementById("descricao").value;

                const quantidade = Number(
                    document.getElementById("quantidade").value
                );

                const valor = converterValor(
                    document.getElementById("valor").value
                );

                const produto = cadastrarProduto(
                    descricao,
                    quantidade,
                    valor
                );

                formularioCadastro.reset();

                mostrarNotificacao(
                    `Produto ${produto.descricao} cadastrado! Código: ${produto.codigo}.`,
                    "success"
                );

            } catch (erro) {
                mostrarNotificacao(erro.message, "error");
            }
        });
    }


    // ATUALIZAÇÃO DE VALOR

    const formularioValor = document.getElementById("formValor");

    if (formularioValor) {
        formularioValor.addEventListener("submit", function(evento) {
            evento.preventDefault();

            try {
                const codigo = Number(
                    document.getElementById("codigoValor").value
                );

                const valor = converterValor(
                    document.getElementById("novoValor").value
                );

                atualizarValor(codigo, valor);

                formularioValor.reset();

                mostrarNotificacao(
                    "Valor atualizado com sucesso!",
                    "success"
                );

            } catch (erro) {
                mostrarNotificacao(erro.message, "error");
            }
        });
    }


    // ADIÇÃO DE QUANTIDADE

    const formularioQuantidade =
        document.getElementById("formQuantidade");

    if (formularioQuantidade) {
        formularioQuantidade.addEventListener("submit", function(evento) {
            evento.preventDefault();

            try {
                const codigo = Number(
                    document.getElementById("codigoQuantidade").value
                );

                const quantidade = Number(
                    document.getElementById("novaQuantidade").value
                );

                atualizarQuantidade(codigo, quantidade);

                formularioQuantidade.reset();

                mostrarNotificacao(
                    "Quantidade adicionada ao estoque!",
                    "success"
                );

            } catch (erro) {
                mostrarNotificacao(erro.message, "error");
            }
        });
    }


    // PESQUISA

    const campoPesquisa = document.getElementById("pesquisa");

    if (campoPesquisa) {
        campoPesquisa.addEventListener("input", listarProdutos);
    }


    // NAVEGAÇÃO

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", function() {
            document.querySelectorAll(".nav-link").forEach(item => {
                item.classList.remove("active");
            });

            this.classList.add("active");
        });
    });
}


// ==========================================
// 13. INICIALIZAÇÃO
// ==========================================

function iniciarSistema() {
    configurarEventos();

    const elementoData = document.getElementById("dataAtual");

    if (elementoData) {
        elementoData.textContent = new Date().toLocaleDateString(
            "pt-BR",
            {
                day: "2-digit",
                month: "long",
                year: "numeric"
            }
        );
    }

    listarProdutos();
    atualizarIndicadores();

    console.log("StockFlow iniciado com sucesso!");
}

// Aguarda o HTML estar disponível antes de configurar os eventos.
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarSistema);
} else {
    iniciarSistema();
}
