
const formProduto = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");

// Lista de produtos armazenados durante o uso
let produtos = [];

// Cadastro de produto
formProduto.addEventListener("submit", function(event) {
    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Verifica se o código já existe
    const codigoExistente = produtos.some(produto => produto.codigo === codigo);

    if (codigoExistente) {
        alert("Este código já está cadastrado!");
        return;
    }

    if (quantidade < 0 || valor < 0) {
        alert("Quantidade e valor não podem ser negativos.");
        return;
    }

    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(produto);

    formProduto.reset();

    mostrarProdutos();
});

// Listar produtos
function mostrarProdutos() {
    listaProdutos.innerHTML = "";

    if (produtos.length === 0) {
        listaProdutos.innerHTML =
            '<p class="mensagem-vazia">Nenhum produto cadastrado.</p>';
        return;
    }

    produtos.forEach(function(produto, index) {
        const div = document.createElement("div");
        div.className = "produto";

        div.innerHTML = `
            <h3>${escapeHTML(produto.descricao)}</h3>
            <p><strong>Código:</strong> ${escapeHTML(produto.codigo)}</p>
            <p><strong>Quantidade:</strong> ${produto.quantidade}</p>
            <p><strong>Valor:</strong> ${produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })}</p>

            <div class="acoes">
                <button class="btn-valor" onclick="alterarValor(${index})">
                    Alterar Valor
                </button>

                <button class="btn-quantidade" onclick="alterarQuantidade(${index})">
                    Alterar Quantidade
                </button>
            </div>
        `;

        listaProdutos.appendChild(div);
    });
}

// Alterar valor do produto
function alterarValor(index) {
    const novoValor = prompt("Digite o novo valor do produto:");

    if (novoValor === null || novoValor.trim() === "") {
        return;
    }

    const valor = Number(novoValor);

    if (!Number.isFinite(valor) || valor < 0) {
        alert("Digite um valor válido, igual ou maior que zero.");
        return;
    }

    produtos[index].valor = valor;

    mostrarProdutos();
}

// Alterar quantidade do produto
function alterarQuantidade(index) {
    const novaQuantidade = prompt("Digite a nova quantidade do produto:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade inteira, igual ou maior que zero.");
        return;
    }

    produtos[index].quantidade = quantidade;

    mostrarProdutos();
}

// Evita inserir texto digitado como HTML
function escapeHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function(caractere) {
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

// Exibição inicial
mostrarProdutos();
