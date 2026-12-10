
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");

// Salvar produtos
function salvarEstoque() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar produto
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const valor = Number(document.getElementById("valor").value);
    const quantidade = Number(document.getElementById("quantidade").value);

    if (!nome || !Number.isFinite(valor) || valor <= 0 ||
        !Number.isInteger(quantidade) || quantidade < 0) {
        alert("Preencha os dados corretamente!");
        return;
    }

    const produto = {
        id: Date.now(),
        nome: nome,
        valor: valor,
        quantidade: quantidade
    };

    produtos.push(produto);

    salvarEstoque();
    listarProdutos();

    form.reset();

    alert("Produto cadastrado com sucesso!");
});

// Listar produtos
function listarProdutos() {
    lista.innerHTML = "";

    if (produtos.length === 0) {
        lista.innerHTML = `
            <tr>
                <td colspan="4" class="vazio">
                    Nenhum produto cadastrado.
                </td>
            </tr>
        `;
    }

    produtos.forEach(function(produto) {
        const linha = document.createElement("tr");

        const nome = document.createElement("td");
        nome.textContent = produto.nome;

        const valor = document.createElement("td");
        valor.textContent = produto.valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });

        const quantidade = document.createElement("td");
        quantidade.textContent = produto.quantidade;

        const acoes = document.createElement("td");
        acoes.className = "acoes";

        const btnValor = document.createElement("button");
        btnValor.className = "btn-editar";
        btnValor.textContent = "Alterar valor";
        btnValor.addEventListener("click", () => alterarValor(produto.id));

        const btnQuantidade = document.createElement("button");
        btnQuantidade.className = "btn-editar";
        btnQuantidade.textContent = "Alterar quantidade";
        btnQuantidade.addEventListener("click", () => alterarQuantidade(produto.id));

        const btnExcluir = document.createElement("button");
        btnExcluir.className = "btn-excluir";
        btnExcluir.textContent = "Excluir";
        btnExcluir.addEventListener("click", () => excluirProduto(produto.id));

        acoes.append(btnValor, btnQuantidade, btnExcluir);

        linha.append(nome, valor, quantidade, acoes);
        lista.appendChild(linha);
    });

    atualizarResumo();
}

// Alterar valor
function alterarValor(id) {
    const produto = produtos.find(p => p.id === id);

    const novoValor = prompt(
        "Digite o novo valor do produto (R$):",
        produto.valor
    );

    if (novoValor === null || novoValor.trim() === "") return;

    const valor = Number(novoValor.replace(",", "."));

    if (!Number.isFinite(valor) || valor <= 0) {
        alert("Digite um valor válido!");
        return;
    }

    produto.valor = valor;

    salvarEstoque();
    listarProdutos();

    alert("Valor atualizado!");
}

// Alterar quantidade
function alterarQuantidade(id) {
    const produto = produtos.find(p => p.id === id);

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

    salvarEstoque();
    listarProdutos();

    alert("Quantidade atualizada!");
}

// Excluir produto
function excluirProduto(id) {
    const confirmar = confirm("Deseja excluir este produto?");

    if (!confirmar) return;

    produtos = produtos.filter(p => p.id !== id);

    salvarEstoque();
    listarProdutos();
}

// Atualizar resumo
function atualizarResumo() {
    document.getElementById("totalProdutos").textContent = produtos.length;

    const total = produtos.reduce(
        (soma, produto) => soma + produto.quantidade, 0
    );

    document.getElementById("totalItens").textContent = total;
}

// Mostrar produtos ao abrir a página
listarProdutos();
