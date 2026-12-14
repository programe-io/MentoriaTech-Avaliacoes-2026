
let produtos = JSON.parse(localStorage.getItem("estoque")) || [];

const formulario = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

// Salvar dados
function salvar() {
    localStorage.setItem("estoque", JSON.stringify(produtos));
}

// Cadastrar produto
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Código já cadastrado!");
        return;
    }

    if (quantidade < 0 || valor < 0) {
        alert("Informe valores válidos!");
        return;
    }

    const produto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    produtos.push(produto);

    salvar();
    mostrarProdutos();
    atualizarIndicadores();

    formulario.reset();

    alert("Produto cadastrado!");
});

// Listar produtos
function mostrarProdutos() {

    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = produtos.filter(p =>
        p.codigo.toLowerCase().includes(termo) ||
        p.descricao.toLowerCase().includes(termo)
    );

    if (filtrados.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="5" class="vazio">
                    Nenhum produto encontrado.
                </td>
            </tr>
        `;
    }

    filtrados.forEach(produto => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${escapar(produto.codigo)}</td>
            <td>${escapar(produto.descricao)}</td>
            <td>${produto.quantidade} unidades</td>
            <td>${formatarMoeda(produto.valor)}</td>

            <td>
                <div class="acoes">
                    <button class="editar"
                        data-acao="valor"
                        data-codigo="${escapar(produto.codigo)}">
                        Valor
                    </button>

                    <button class="editar"
                        data-acao="quantidade"
                        data-codigo="${escapar(produto.codigo)}">
                        Qtd.
                    </button>

                    <button class="excluir"
                        data-acao="excluir"
                        data-codigo="${escapar(produto.codigo)}">
                        Excluir
                    </button>
                </div>
            </td>
        `;

        lista.appendChild(linha);
    });

    document.getElementById("contador").textContent =
        `${filtrados.length} produtos encontrados`;
}

// Atualizar indicadores
function atualizarIndicadores() {

    const quantidadeTotal = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    const valorTotal = produtos.reduce(
        (total, p) => total + (p.quantidade * p.valor), 0
    );

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        quantidadeTotal;

    document.getElementById("valorEstoque").textContent =
        formatarMoeda(valorTotal);
}

// Formatar valores em reais
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Proteger textos inseridos na tabela
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// Ações da tabela
lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = botao.dataset.codigo;
    const acao = botao.dataset.acao;

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    // Alterar valor
    if (acao === "valor") {

        const novoValor = prompt(
            "Digite o novo valor:",
            produto.valor
        );

        if (novoValor === null || novoValor.trim() === "") return;

        const valor = Number(novoValor);

        if (!Number.isFinite(valor) || valor < 0) {
            alert("Valor inválido!");
            return;
        }

        produto.valor = valor;

        alert("Valor atualizado!");

    }

    // Alterar quantidade
    else if (acao === "quantidade") {

        const novaQuantidade = prompt(
            "Digite a nova quantidade:",
            produto.quantidade
        );

        if (novaQuantidade === null || novaQuantidade.trim() === "") return;

        const quantidade = Number(novaQuantidade);

        if (!Number.isInteger(quantidade) || quantidade < 0) {
            alert("Quantidade inválida!");
            return;
        }

        produto.quantidade = quantidade;

        alert("Quantidade atualizada!");

    }

    // Excluir produto
    else if (acao === "excluir") {

        if (!confirm("Deseja excluir este produto?")) return;

        produtos = produtos.filter(p => p.codigo !== codigo);

        alert("Produto excluído!");
    }

    salvar();
    mostrarProdutos();
    atualizarIndicadores();
});

// Pesquisa
pesquisa.addEventListener("input", mostrarProdutos);

// Inicialização
mostrarProdutos();
atualizarIndicadores();
