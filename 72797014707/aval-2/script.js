
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const formulario = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");
const total = document.getElementById("totalProdutos");

// Salvar produtos no navegador
function salvar() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    if (produtos.some(p => p.codigo === codigo)) {
        alert("Esse código já está cadastrado!");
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

    formulario.reset();

    alert("Produto cadastrado com sucesso!");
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
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>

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

    total.textContent = `Total de produtos: ${produtos.length}`;
}

// Evitar interpretação de HTML nos dados cadastrados
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// Alterar valor, quantidade ou excluir
lista.addEventListener("click", function(event) {

    const botao = event.target.closest("button");

    if (!botao) return;

    const codigo = botao.dataset.codigo;
    const acao = botao.dataset.acao;

    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) return;

    if (acao === "valor") {

        const novoValor = prompt("Digite o novo valor:", produto.valor);

        if (novoValor === null || novoValor.trim() === "") return;

        const valor = Number(novoValor);

        if (!Number.isFinite(valor) || valor < 0) {
            alert("Digite um valor válido!");
            return;
        }

        produto.valor = valor;

        alert("Valor atualizado!");

    } else if (acao === "quantidade") {

        const novaQuantidade = prompt(
            "Digite a nova quantidade:",
            produto.quantidade
        );

        if (novaQuantidade === null || novaQuantidade.trim() === "") return;

        const quantidade = Number(novaQuantidade);

        if (!Number.isInteger(quantidade) || quantidade < 0) {
            alert("Digite uma quantidade inteira válida!");
            return;
        }

        produto.quantidade = quantidade;

        alert("Quantidade atualizada!");

    } else if (acao === "excluir") {

        if (!confirm("Deseja realmente excluir este produto?")) return;

        produtos = produtos.filter(p => p.codigo !== codigo);

        alert("Produto excluído!");
    }

    salvar();
    mostrarProdutos();
});

// Pesquisar produtos
pesquisa.addEventListener("input", mostrarProdutos);

// Mostrar produtos ao abrir a página
mostrarProdutos();
