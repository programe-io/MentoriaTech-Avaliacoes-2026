// Lista (Array) de Produtos
let produtos = [];

function validarProduto(descricao, quantidade, valor) {
    if (descricao.trim().length < 5) {
        throw new Error("Descrição deve ter no mínimo cinco caracteres");
    }
    if (quantidade < 1 || isNaN(quantidade)) {
        throw new Error("Quantidade deve ser maior que zero");
    }
    if (valor < 0 || isNaN(valor)) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }
}

function cadastrarProduto(descricao, quantidade, valor) {
    validarProduto(descricao, quantidade, valor);
    let novoProduto = {
        "codigo": produtos.length + 1,
        "descricao": descricao.trim(),
        "quantidade": quantidade,
        "valor": valor
    };
    produtos.push(novoProduto);
}

function listarProdutos() {
    const tbody = document.getElementById("lista-produtos");
    tbody.innerHTML = "";

    if (produtos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:#64748b;">Nenhum produto cadastrado.</td></tr>`;
        return;
    }

    produtos.forEach(prod => {
        const total = prod.quantidade * prod.valor;
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>#${prod.codigo}</td>
            <td>${prod.descricao}</td>
            <td>${prod.quantidade} un.</td>
            <td>R$ ${prod.valor.toFixed(2).replace('.', ',')}</td>
            <td><strong>R$ ${total.toFixed(2).replace('.', ',')}</strong></td>
        `;
        tbody.appendChild(tr);
    });
}

function atualizarValor(codigoProduto, novoValor) {
    if (novoValor < 0 || isNaN(novoValor)) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }
    const produto = produtos.find(prod => prod.codigo === codigoProduto);
    if (produto) {
        produto.valor = novoValor;
    } else {
        throw new Error("Produto não encontrado");
    }
}

function atualizarQuantidade(codigoProduto, novaQuantidade) {
    if (novaQuantidade < 1 || isNaN(novaQuantidade)) {
        throw new Error("Quantidade deve ser maior que zero");
    }
    const produto = produtos.find(prod => prod.codigo === codigoProduto);
    if (produto) {
        produto.quantidade += novaQuantidade;
    } else {
        throw new Error("Produto não encontrado");
    }
}

// Função auxiliar para mostrar erros ou sucessos na tela
function exibirMensagem(texto, tipo) {
    const box = document.getElementById("mensagem");
    box.textContent = texto;
    box.className = `mensagem ${tipo}`;
    setTimeout(() => {
        box.classList.add("oculto");
    }, 4000);
}

// Eventos dos Formulários
document.getElementById("form-cadastro").addEventListener("submit", function(e) {
    e.preventDefault();
    try {
        const desc = document.getElementById("descricao").value;
        const qtd = parseInt(document.getElementById("quantidade").value);
        const val = parseFloat(document.getElementById("valor").value);

        cadastrarProduto(desc, qtd, val);
        listarProdutos();
        this.reset();
        exibirMensagem("Produto cadastrado com sucesso!", "sucesso");
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
});

document.getElementById("form-valor").addEventListener("submit", function(e) {
    e.preventDefault();
    try {
        const cod = parseInt(document.getElementById("cod-valor").value);
        const novoVal = parseFloat(document.getElementById("novo-valor").value);

        atualizarValor(cod, novoVal);
        listarProdutos();
        this.reset();
        exibirMensagem("Valor atualizado com sucesso!", "sucesso");
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
});

document.getElementById("form-quantidade").addEventListener("submit", function(e) {
    e.preventDefault();
    try {
        const cod = parseInt(document.getElementById("cod-qtd").value);
        const novaQtd = parseInt(document.getElementById("nova-qtd").value);

        atualizarQuantidade(cod, novaQtd);
        listarProdutos();
        this.reset();
        exibirMensagem("Quantidade adicionada com sucesso!", "sucesso");
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
});

// Dados iniciais do seu teste
cadastrarProduto("Cadeira Gamer", 12, 699.00);
cadastrarProduto("Mouse Logi", 38, 99.00);
atualizarValor(2, 97.00);
atualizarQuantidade(1, 3);
listarProdutos();
