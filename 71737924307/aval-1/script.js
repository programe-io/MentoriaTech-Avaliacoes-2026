// 4. Criação da lista de produtos
let produtos = [];

// 6, 7, 8 e 9. Função para validar produto
function validarProduto(descricao, quantidade, valor) {
    if (descricao.trim().length < 5) {
        throw new Error("Descrição deve ter, no mínimo, cinco caracteres");
    }
    if (quantidade < 1) {
        throw new Error("Quantidade deve ser maior que zero");
    }
    if (valor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }
}

// 10, 11 e 12. Função para cadastrar produto
function cadastrarProduto(descricao, quantidade, valor) {
    validarProduto(descricao, quantidade, valor);

    let novoProduto = {
        codigo: produtos.length + 1,
        descricao: descricao.trim(),
        quantidade: quantidade,
        valor: valor
    };

    produtos.push(novoProduto);
}

// Função para listar os produtos cadastrados na tabela HTML
function listarProdutos() {
    const tbody = document.getElementById("tabela-produtos");
    tbody.innerHTML = "";

    if (produtos.length === 0) {
        tbody.innerHTML = `<tr><td colspan="4" style="text-align:center;">Nenhum produto cadastrado no estoque.</td></tr>`;
        return;
    }

    for (let i = 0; i < produtos.length; i++) {
        let produto = produtos[i];
        let tr = document.createElement("tr");

        tr.innerHTML = `
            <td>#${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade} un.</td>
            <td>R$ ${produto.valor.toFixed(2).replace('.', ',')}</td>
        `;

        tbody.appendChild(tr);
    }
}

// Função para atualizar o valor de um produto
function atualizarValor(codigoProduto, novoValor) {
    if (novoValor < 0) {
        throw new Error("Valor deve ser maior ou igual a zero");
    }

    let produtoEncontrado = produtos.find(p => p.codigo === codigoProduto);

    if (!produtoEncontrado) {
        throw new Error("Produto não encontrado com o código informado");
    }

    produtoEncontrado.valor = novoValor;
}

// Função para atualizar a quantidade de um produto
function atualizarQuantidade(codigoProduto, novaQuantidade) {
    if (novaQuantidade < 0) {
        throw new Error("Quantidade não pode ser negativa");
    }

    let produtoEncontrado = produtos.find(p => p.codigo === codigoProduto);

    if (!produtoEncontrado) {
        throw new Error("Produto não encontrado com o código informado");
    }

    produtoEncontrado.quantidade = novaQuantidade;
}

// --- Conexão com os formulários do HTML e exibição de mensagens ---

function exibirMensagem(texto, tipo) {
    const divMensagem = document.getElementById("mensagem");
    divMensagem.textContent = texto;
    divMensagem.className = `mensagem ${tipo}`;

    setTimeout(() => {
        divMensagem.className = "mensagem oculto";
    }, 4000);
}

// Evento de Cadastro
document.getElementById("form-cadastro").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const descricao = document.getElementById("descricao").value;
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    try {
        cadastrarProduto(descricao, quantidade, valor);
        listarProdutos();
        this.reset();
        exibirMensagem("Produto cadastrado com sucesso!", "sucesso");
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
});

// Evento de Atualizar Valor
document.getElementById("form-valor").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const codigo = Number(document.getElementById("cod-valor").value);
    const novoValor = Number(document.getElementById("novo-valor").value);

    try {
        atualizarValor(codigo, novoValor);
        listarProdutos();
        this.reset();
        exibirMensagem("Valor atualizado com sucesso!", "sucesso");
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
});

// Evento de Atualizar Quantidade
document.getElementById("form-quantidade").addEventListener("submit", function (evento) {
    evento.preventDefault();

    const codigo = Number(document.getElementById("cod-quantidade").value);
    const novaQuantidade = Number(document.getElementById("nova-quantidade").value);

    try {
        atualizarQuantidade(codigo, novaQuantidade);
        listarProdutos();
        this.reset();
        exibirMensagem("Quantidade atualizada com sucesso!", "sucesso");
    } catch (erro) {
        exibirMensagem(erro.message, "erro");
    }
});

// Inicializa a tabela ao abrir a página
listarProdutos();
