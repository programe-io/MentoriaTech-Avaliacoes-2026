
let produtos = JSON.parse(localStorage.getItem("estoque")) || [];

const form = document.getElementById("produtoForm");
const lista = document.getElementById("listaProdutos");
const pesquisa = document.getElementById("pesquisa");

function salvarDados() {
    localStorage.setItem("estoque", JSON.stringify(produtos));
}

function atualizarSistema() {
    lista.innerHTML = "";

    const termo = pesquisa.value.toLowerCase();

    const filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(termo) ||
        p.categoria.toLowerCase().includes(termo)
    );

    filtrados.forEach(p => {
        let situacao = "Disponível";
        let classe = "disponivel";

        if (p.quantidade === 0) {
            situacao = "Esgotado";
            classe = "esgotado";
        } else if (p.quantidade <= 5) {
            situacao = "Estoque baixo";
            classe = "baixo";
        }

        const linha = document.createElement("tr");

        const criarCelula = (valor) => {
            const td = document.createElement("td");
            td.textContent = valor;
            return td;
        };

        linha.appendChild(criarCelula(p.nome));
        linha.appendChild(criarCelula(p.categoria));
        linha.appendChild(criarCelula(p.quantidade));

        linha.appendChild(criarCelula(
            p.preco.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ));

        const status = document.createElement("td");
        const etiqueta = document.createElement("span");

        etiqueta.className = `status ${classe}`;
        etiqueta.textContent = situacao;

        status.appendChild(etiqueta);
        linha.appendChild(status);

        const acoes = document.createElement("td");
        acoes.className = "acoes";

        const editar = document.createElement("button");
        editar.className = "editar";
        editar.textContent = "Editar";
        editar.addEventListener("click", () => editarProduto(p.id));

        const excluir = document.createElement("button");
        excluir.className = "excluir";
        excluir.textContent = "Excluir";
        excluir.addEventListener("click", () => excluirProduto(p.id));

        const entrada = document.createElement("button");
        entrada.textContent = "+";
        entrada.title = "Adicionar unidades";
        entrada.addEventListener("click", () => movimentarEstoque(p.id, 1));

        const saida = document.createElement("button");
        saida.textContent = "-";
        saida.title = "Retirar unidades";
        saida.addEventListener("click", () => movimentarEstoque(p.id, -1));

        acoes.append(editar, excluir, entrada, saida);
        linha.appendChild(acoes);

        lista.appendChild(linha);
    });

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalUnidades").textContent =
        produtos.reduce((total, p) => total + p.quantidade, 0);

    document.getElementById("estoqueBaixo").textContent =
        produtos.filter(p => p.quantidade <= 5).length;

    const valorTotal = produtos.reduce(
        (total, p) => total + p.quantidade * p.preco, 0
    );

    document.getElementById("valorEstoque").textContent =
        valorTotal.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

// CADASTRAR E EDITAR

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const id = document.getElementById("produtoId").value;

    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const preco = Number(document.getElementById("preco").value);

    if (!nome || !categoria ||
        !Number.isSafeInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(preco) || preco < 0) {
        alert("Preencha os campos corretamente.");
        return;
    }

    if (id) {
        const produto = produtos.find(p => p.id === Number(id));

        if (produto) {
            produto.nome = nome;
            produto.categoria = categoria;
            produto.quantidade = quantidade;
            produto.preco = preco;
        }
    } else {
        produtos.push({
            id: Date.now(),
            nome,
            categoria,
            quantidade,
            preco
        });
    }

    salvarDados();
    atualizarSistema();
    form.reset();

    document.getElementById("produtoId").value = "";
    document.getElementById("btnSalvar").textContent =
        "Adicionar Produto";
});

// EDITAR PRODUTO

function editarProduto(id) {
    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    document.getElementById("produtoId").value = produto.id;
    document.getElementById("nome").value = produto.nome;
    document.getElementById("categoria").value = produto.categoria;
    document.getElementById("quantidade").value = produto.quantidade;
    document.getElementById("preco").value = produto.preco;

    document.getElementById("btnSalvar").textContent =
        "Salvar Alterações";

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

// EXCLUIR PRODUTO

function excluirProduto(id) {
    if (confirm("Deseja realmente excluir este produto?")) {
        produtos = produtos.filter(p => p.id !== id);

        salvarDados();
        atualizarSistema();
    }
}

// ENTRADA E SAÍDA DE ESTOQUE

function movimentarEstoque(id, operacao) {
    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    if (operacao === -1 && produto.quantidade === 0) {
        alert("Não há unidades disponíveis!");
        return;
    }

    const quantidade = Number(
        prompt("Informe a quantidade de unidades:")
    );

    if (!Number.isSafeInteger(quantidade) || quantidade <= 0) {
        alert("Informe uma quantidade inteira válida.");
        return;
    }

    if (operacao === -1 && quantidade > produto.quantidade) {
        alert("Estoque insuficiente!");
        return;
    }

    produto.quantidade += quantidade * operacao;

    salvarDados();
    atualizarSistema();
}

// PESQUISAR PRODUTOS

pesquisa.addEventListener("input", atualizarSistema);

// INICIALIZAÇÃO

atualizarSistema();
