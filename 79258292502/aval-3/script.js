
let produtos = JSON.parse(localStorage.getItem("mengoProdutos")) || [
    {id: 1, nome: "Camisa I Flamengo", modelo: "Masculina", tamanho: "M", preco: 149.90, quantidade: 15, minimo: 5},
    {id: 2, nome: "Camisa II Flamengo", modelo: "Masculina", tamanho: "G", preco: 149.90, quantidade: 12, minimo: 5},
    {id: 3, nome: "Camisa Feminina", modelo: "Feminina", tamanho: "P", preco: 129.90, quantidade: 10, minimo: 3},
    {id: 4, nome: "Camisa Infantil", modelo: "Infantil", tamanho: "12", preco: 99.90, quantidade: 8, minimo: 3},
    {id: 5, nome: "Camisa Retrô", modelo: "Retrô", tamanho: "GG", preco: 159.90, quantidade: 7, minimo: 2}
];

let carrinho = JSON.parse(localStorage.getItem("mengoCarrinho")) || [];
let vendas = Number(localStorage.getItem("mengoVendas")) || 0;

function salvar() {
    localStorage.setItem("mengoProdutos", JSON.stringify(produtos));
    localStorage.setItem("mengoCarrinho", JSON.stringify(carrinho));
    localStorage.setItem("mengoVendas", vendas);
}

function moeda(valor) {
    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// PROTEÇÃO DOS TEXTOS
function escapar(texto) {
    return String(texto).replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[c]);
}

// MOSTRAR PRODUTOS
function mostrarProdutos() {
    let lista = document.getElementById("listaProdutos");
    let busca = document.getElementById("pesquisa").value.toLowerCase();
    let filtro = document.getElementById("filtro").value;

    lista.innerHTML = "";

    let encontrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(busca) &&
        (filtro === "" || p.modelo === filtro)
    );

    if (encontrados.length === 0) {
        lista.innerHTML = "<p>Nenhuma camisa encontrada.</p>";
        return;
    }

    encontrados.forEach(p => {
        lista.innerHTML += `
            <div class="produto">
                <div class="camisa-icone">👕</div>

                <h3>${escapar(p.nome)}</h3>

                <p>Modelo: ${escapar(p.modelo)}</p>

                <p>Tamanho: ${escapar(p.tamanho)}</p>

                <p class="preco">${moeda(p.preco)}</p>

                <p>Disponível: ${p.quantidade} unidades</p>

                <button onclick="adicionarCarrinho(${p.id})"
                    ${p.quantidade <= 0 ? "disabled" : ""}>
                    ${p.quantidade <= 0 ? "Esgotado" : "🛒 Comprar"}
                </button>
            </div>
        `;
    });
}

// CADASTRAR CAMISAS
document.getElementById("formProduto").addEventListener("submit", function(e) {
    e.preventDefault();

    let id = document.getElementById("produtoId").value;
    let nome = document.getElementById("nome").value.trim();
    let modelo = document.getElementById("modelo").value;
    let tamanho = document.getElementById("tamanho").value;
    let preco = Number(document.getElementById("preco").value);
    let quantidade = Number(document.getElementById("quantidade").value);
    let minimo = Number(document.getElementById("minimo").value);

    if (!nome || !modelo || !tamanho ||
        !Number.isFinite(preco) || preco <= 0 ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isInteger(minimo) || minimo < 0) {
        alert("Preencha os campos corretamente!");
        return;
    }

    if (id) {
        let p = produtos.find(p => p.id === Number(id));

        if (!p) return;

        p.nome = nome;
        p.modelo = modelo;
        p.tamanho = tamanho;
        p.preco = preco;
        p.quantidade = quantidade;
        p.minimo = minimo;

    } else {
        produtos.push({
            id: Date.now(),
            nome,
            modelo,
            tamanho,
            preco,
            quantidade,
            minimo
        });
    }

    salvar();
    this.reset();

    document.getElementById("produtoId").value = "";
    document.getElementById("btnSalvar").textContent = "Cadastrar camisa";

    atualizarSistema();

    alert("Camisa cadastrada com sucesso!");
});

// MOSTRAR ESTOQUE
function mostrarEstoque() {
    let tabela = document.getElementById("tabelaEstoque");

    tabela.innerHTML = "";

    produtos.forEach(p => {
        let status = p.quantidade <= p.minimo
            ? '<span class="baixo">Estoque baixo</span>'
            : '<span class="normal">Normal</span>';

        tabela.innerHTML += `
            <tr>
                <td>${escapar(p.nome)}</td>
                <td>${escapar(p.modelo)}</td>
                <td>${escapar(p.tamanho)}</td>
                <td>${moeda(p.preco)}</td>
                <td>${p.quantidade}</td>
                <td>${status}</td>
                <td>
                    <button class="editar"
                        onclick="editarProduto(${p.id})">
                        Editar
                    </button>

                    <button class="excluir"
                        onclick="excluirProduto(${p.id})">
                        Excluir
                    </button>
                </td>
            </tr>
        `;
    });
}

// EDITAR CAMISA
function editarProduto(id) {
    let p = produtos.find(p => p.id === id);

    if (!p) return;

    document.getElementById("produtoId").value = p.id;
    document.getElementById("nome").value = p.nome;
    document.getElementById("modelo").value = p.modelo;
    document.getElementById("tamanho").value = p.tamanho;
    document.getElementById("preco").value = p.preco;
    document.getElementById("quantidade").value = p.quantidade;
    document.getElementById("minimo").value = p.minimo;

    document.getElementById("btnSalvar").textContent = "Salvar alterações";

    document.getElementById("cadastro").scrollIntoView({
        behavior: "smooth"
    });
}

// EXCLUIR CAMISA
function excluirProduto(id) {
    if (!confirm("Deseja excluir esta camisa?")) return;

    if (carrinho.some(item => item.id === id)) {
        alert("Remova a camisa do carrinho antes de excluí-la.");
        return;
    }

    produtos = produtos.filter(p => p.id !== id);

    salvar();
    atualizarSistema();
}

// ADICIONAR AO CARRINHO
function adicionarCarrinho(id) {
    let produto = produtos.find(p => p.id === id);

    if (!produto || produto.quantidade <= 0) {
        alert("Produto indisponível!");
        return;
    }

    let item = carrinho.find(i => i.id === id);
    let quantidadeAtual = item ? item.quantidade : 0;

    if (quantidadeAtual >= produto.quantidade) {
        alert("Quantidade disponível insuficiente!");
        return;
    }

    if (item) {
        item.quantidade++;
    } else {
        carrinho.push({
            id: id,
            quantidade: 1
        });
    }

    salvar();
    mostrarCarrinho();

    alert("Camisa adicionada ao carrinho!");
}

// MOSTRAR CARRINHO
function mostrarCarrinho() {
    let lista = document.getElementById("itensCarrinho");

    lista.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
    }

    carrinho.forEach(item => {
        let p = produtos.find(p => p.id === item.id);

        if (!p) return;

        let subtotal = p.preco * item.quantidade;

        total += subtotal;
        quantidadeTotal += item.quantidade;

        lista.innerHTML += `
            <div class="item-carrinho">
                <span>
                    ${escapar(p.nome)} - Tamanho ${escapar(p.tamanho)}
                    (x${item.quantidade})
                </span>

                <strong>${moeda(subtotal)}</strong>

                <button class="remover"
                    onclick="removerCarrinho(${p.id})">
                    Remover
                </button>
            </div>
        `;
    });

    document.getElementById("totalCompra").textContent = moeda(total);

    document.getElementById("contadorCarrinho").textContent =
        quantidadeTotal;
}

// REMOVER DO CARRINHO
function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item.id !== id);

    salvar();
    mostrarCarrinho();
}

// LIMPAR CARRINHO
function limparCarrinho() {
    if (carrinho.length === 0) return;

    if (!confirm("Deseja limpar o carrinho?")) return;

    carrinho = [];

    salvar();
    mostrarCarrinho();
}

// FINALIZAR COMPRA
function finalizarCompra() {
    if (carrinho.length === 0) {
        alert("O carrinho está vazio!");
        return;
    }

    // Conferir o estoque antes de realizar a venda
    for (let item of carrinho) {
        let p = produtos.find(p => p.id === item.id);

        if (!p || p.quantidade < item.quantidade) {
            alert("Estoque insuficiente para finalizar a compra!");
            return;
        }
    }

    let total = 0;

    carrinho.forEach(item => {
        let p = produtos.find(p => p.id === item.id);

        p.quantidade -= item.quantidade;
        total += p.preco * item.quantidade;
    });

    vendas++;

    carrinho = [];

    salvar();
    atualizarSistema();

    alert(
        "COMPRA REALIZADA COM SUCESSO!\n\n" +
        "Total da compra: " + moeda(total) +
        "\n\nObrigado pela preferência!"
    );
}

// ATUALIZAR INDICADORES
function atualizarResumo() {
    let unidades = produtos.reduce(
        (total, p) => total + p.quantidade, 0
    );

    let baixos = produtos.filter(
        p => p.quantidade <= p.minimo
    ).length;

    document.getElementById("totalProdutos").textContent =
        produtos.length;

    document.getElementById("totalEstoque").textContent =
        unidades;

    document.getElementById("estoqueBaixo").textContent =
        baixos;

    document.getElementById("totalVendas").textContent =
        vendas;
}

// ATUALIZAR SISTEMA
function atualizarSistema() {
    mostrarProdutos();
    mostrarEstoque();
    mostrarCarrinho();
    atualizarResumo();
}

// INICIAR SISTEMA
atualizarSistema();
