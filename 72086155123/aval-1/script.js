
// Recuperar produtos salvos no navegador
let produtos = JSON.parse(
    localStorage.getItem("produtosEstoque")
) || [];

// Elementos HTML
const formulario = document.getElementById("formProduto");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

// Salvar produtos
function salvar() {
    localStorage.setItem(
        "produtosEstoque",
        JSON.stringify(produtos)
    );
}

// Cadastrar produto
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const preco = Number(document.getElementById("preco").value);
    const quantidade = Number(document.getElementById("quantidade").value);

    if (!nome || !categoria || preco <= 0 ||
        !Number.isFinite(preco) || !Number.isInteger(quantidade) ||
        quantidade < 0) {
        alert("Preencha os dados corretamente!");
        return;
    }

    const produto = {
        id: Date.now(),
        nome: nome,
        categoria: categoria,
        preco: preco,
        quantidade: quantidade
    };

    produtos.push(produto);

    salvar();
    atualizarTela();

    formulario.reset();

    alert("Produto cadastrado com sucesso!");
});

// Listar produtos
function atualizarTela() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(termo)
    );

    filtrados.forEach(produto => {

        const linha = document.createElement("tr");

        const dados = [
            produto.nome,
            produto.categoria,
            produto.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            }),
            produto.quantidade
        ];

        dados.forEach(valor => {
            const celula = document.createElement("td");
            celula.textContent = valor;
            linha.appendChild(celula);
        });

        const acoes = document.createElement("td");

        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "editar";
        editar.onclick = () => alterarProduto(produto.id);

        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "excluir";
        excluir.onclick = () => excluirProduto(produto.id);

        acoes.append(editar, excluir);
        linha.appendChild(acoes);

        lista.appendChild(linha);
    });

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalQuantidade").textContent =
        produtos.reduce((total, p) => total + p.quantidade, 0);

    const valorTotal = produtos.reduce(
        (total, p) => total + p.preco * p.quantidade, 0
    );

    document.getElementById("valorEstoque").textContent =
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

// Alterar preço e quantidade
function alterarProduto(id) {
    const produto = produtos.find(p => p.id === id);

    const novoPreco = prompt(
        "Digite o novo preço do produto:",
        produto.preco
    );

    if (novoPreco === null) return;

    const preco = Number(novoPreco);

    if (!Number.isFinite(preco) || preco <= 0) {
        alert("Preço inválido!");
        return;
    }

    const novaQuantidade = prompt(
        "Digite a nova quantidade em estoque:",
        produto.quantidade
    );

    if (novaQuantidade === null) return;

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.preco = preco;
    produto.quantidade = quantidade;

    salvar();
    atualizarTela();

    alert("Produto atualizado com sucesso!");
}

// Excluir produto
function excluirProduto(id) {
    if (!confirm("Deseja realmente excluir este produto?")) {
        return;
    }

    produtos = produtos.filter(p => p.id !== id);

    salvar();
    atualizarTela();

    alert("Produto excluído!");
}

// Pesquisar produtos
pesquisa.addEventListener("input", atualizarTela);

// Carregar sistema
atualizarTela();