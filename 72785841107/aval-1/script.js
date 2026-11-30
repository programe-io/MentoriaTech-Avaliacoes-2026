
const form = document.getElementById("formProduto");
const descricao = document.getElementById("descricao");
const quantidade = document.getElementById("quantidade");
const preco = document.getElementById("preco");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

let produtos = [
    {
        codigo: 1,
        descricao: "Cadeira Gamer",
        quantidade: 12,
        preco: 699
    },
    {
        codigo: 2,
        descricao: "Mouse Logi",
        quantidade: 38,
        preco: 99
    }
];

let proximoCodigo = 3;

function moeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function atualizarResumo() {
    const totalProdutos = produtos.length;

    const totalUnidades = produtos.reduce(
        (soma, p) => soma + p.quantidade, 0
    );

    const valorEstoque = produtos.reduce(
        (soma, p) => soma + p.quantidade * p.preco, 0
    );

    document.getElementById("totalProdutos").textContent =
        totalProdutos;

    document.getElementById("totalUnidades").textContent =
        totalUnidades;

    document.getElementById("valorEstoque").textContent =
        moeda(valorEstoque);
}

function mostrarProdutos() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const encontrados = produtos.filter(p =>
        p.descricao.toLowerCase().includes(termo)
    );

    encontrados.forEach(p => {
        const linha = document.createElement("tr");

        const total = p.quantidade * p.preco;

        linha.innerHTML = `
            <td>${p.codigo}</td>
            <td>${p.descricao}</td>
            <td>${p.quantidade}</td>
            <td>${moeda(p.preco)}</td>
            <td>${moeda(total)}</td>
            <td>
                <div class="acoes">
                    <button class="editar"
                        data-acao="editar"
                        data-id="${p.codigo}">
                        Editar preço
                    </button>

                    <button class="estoque"
                        data-acao="estoque"
                        data-id="${p.codigo}">
                        + Estoque
                    </button>

                    <button class="excluir"
                        data-acao="excluir"
                        data-id="${p.codigo}">
                        Excluir
                    </button>
                </div>
            </td>
        `;

        lista.appendChild(linha);
    });

    document.getElementById("mensagemVazia").style.display =
        encontrados.length === 0 ? "block" : "none";

    atualizarResumo();
}

// CADASTRAR PRODUTO
form.addEventListener("submit", function(evento) {
    evento.preventDefault();

    const nome = descricao.value.trim();
    const qtd = Number(quantidade.value);
    const valor = Number(preco.value);

    if (!nome || !Number.isInteger(qtd) ||
        qtd <= 0 || !Number.isFinite(valor) || valor <= 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    produtos.push({
        codigo: proximoCodigo++,
        descricao: nome,
        quantidade: qtd,
        preco: valor
    });

    form.reset();
    mostrarProdutos();
});

// PESQUISAR PRODUTO
pesquisa.addEventListener("input", mostrarProdutos);

// AÇÕES DOS PRODUTOS
lista.addEventListener("click", function(evento) {
    const botao = evento.target.closest("button");

    if (!botao) return;

    const codigo = Number(botao.dataset.id);

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    const acao = botao.dataset.acao;

    // EDITAR PREÇO
    if (acao === "editar") {
        const novoPreco = prompt(
            "Digite o novo preço:",
            produto.preco.toFixed(2)
        );

        if (novoPreco === null) return;

        const valor = Number(novoPreco.replace(",", "."));

        if (!Number.isFinite(valor) || valor <= 0) {
            alert("Preço inválido!");
            return;
        }

        produto.preco = valor;
    }

    // ADICIONAR ESTOQUE
    if (acao === "estoque") {
        const entrada = prompt(
            "Quantas unidades deseja adicionar?"
        );

        if (entrada === null) return;

        const qtd = Number(entrada);

        if (!Number.isInteger(qtd) || qtd <= 0) {
            alert("Quantidade inválida!");
            return;
        }

        produto.quantidade += qtd;
    }

    // EXCLUIR PRODUTO
    if (acao === "excluir") {
        const confirmar = confirm(
            "Deseja excluir este produto?"
        );

        if (!confirmar) return;

        produtos = produtos.filter(
            p => p.codigo !== codigo
        );
    }

    mostrarProdutos();
});

// INICIAR SISTEMA
mostrarProdutos();
