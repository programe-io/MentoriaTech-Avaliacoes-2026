
const form = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

const totalProdutos = document.getElementById("totalProdutos");
const totalUnidades = document.getElementById("totalUnidades");

let produtos = [];

try {
    produtos = JSON.parse(localStorage.getItem("estoque")) || [];
    if (!Array.isArray(produtos)) produtos = [];
} catch {
    produtos = [];
}

// Salvar produtos no navegador
function salvarEstoque() {
    localStorage.setItem("estoque", JSON.stringify(produtos));
}

// Cadastrar produto
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const quantidade = Number(
        document.getElementById("quantidade").value
    );
    const preco = Number(
        document.getElementById("preco").value
    );

    if (
        !nome ||
        !Number.isSafeInteger(quantidade) ||
        quantidade < 1 ||
        !Number.isFinite(preco) ||
        preco < 0
    ) {
        alert("Preencha os campos corretamente!");
        return;
    }

    const produto = {
        id: crypto.randomUUID(),
        nome: nome,
        quantidade: quantidade,
        preco: preco
    };

    produtos.push(produto);

    salvarEstoque();
    atualizarTela();

    form.reset();
});

// Criar botão de ação
function criarBotao(texto, classe, acao, id) {
    const botao = document.createElement("button");

    botao.textContent = texto;
    botao.className = classe;
    botao.type = "button";
    botao.dataset.action = acao;
    botao.dataset.id = id;

    return botao;
}

// Mostrar produtos na tabela
function atualizarTela() {
    lista.replaceChildren();

    const termo = pesquisa.value.trim().toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    filtrados.forEach(produto => {
        const linha = document.createElement("tr");

        const nome = linha.insertCell();
        nome.textContent = produto.nome;

        const quantidade = linha.insertCell();
        quantidade.textContent = produto.quantidade;

        const preco = linha.insertCell();
        preco.textContent = produto.preco.toLocaleString(
            "pt-BR",
            {
                style: "currency",
                currency: "BRL"
            }
        );

        const acoes = linha.insertCell();
        const grupo = document.createElement("div");

        grupo.className = "acoes";

        grupo.append(
            criarBotao("+1", "", "entrada", produto.id),
            criarBotao("-1", "saida", "saida", produto.id),
            criarBotao("Excluir", "remover", "remover", produto.id)
        );

        acoes.appendChild(grupo);
        lista.appendChild(linha);
    });

    if (filtrados.length === 0) {
        const linha = document.createElement("tr");
        const celula = linha.insertCell();

        celula.colSpan = 4;
        celula.textContent = "Nenhum produto encontrado.";

        lista.appendChild(linha);
    }

    totalProdutos.textContent = produtos.length;

    totalUnidades.textContent = produtos.reduce(
        (total, produto) => total + produto.quantidade,
        0
    );
}

// Controlar entrada, saída e exclusão
lista.addEventListener("click", function(event) {
    const botao = event.target.closest("button[data-action]");

    if (!botao) return;

    const produto = produtos.find(
        item => item.id === botao.dataset.id
    );

    if (!produto) return;

    const acao = botao.dataset.action;

    if (acao === "entrada") {
        produto.quantidade++;
    }

    if (acao === "saida") {
        if (produto.quantidade > 0) {
            produto.quantidade--;
        } else {
            alert("Não existe quantidade disponível!");
            return;
        }
    }

    if (acao === "remover") {
        const confirmar = confirm(
            "Deseja excluir este produto?"
        );

        if (!confirmar) return;

        produtos = produtos.filter(
            item => item.id !== produto.id
        );
    }

    salvarEstoque();
    atualizarTela();
});

// Pesquisar produtos
pesquisa.addEventListener("input", atualizarTela);

// Iniciar sistema
atualizarTela();