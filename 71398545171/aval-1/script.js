
let produtos = [];

function validarProduto(descricao, quantidade, valor){
    if(descricao.length < 5){
        throw new Error("Descricao deve ter no mínimo cinco caracteres");
    }
    if(quantidade < 1){
        throw new Error("Quantidade deve ser maior que zero");
    }
    if(valor < 0){
        throw new Error("Valor deve ser maior igual a zero");
    }
}

function cadastrarProduto(descricao, quantidade, valor){
    validarProduto(descricao, quantidade, valor);

    let novoProduto = {
        "codigo": produtos.length + 1,
        "descricao": descricao,
        "quantidade": quantidade,
        "valor": valor
    }

    produtos.push(novoProduto);
}

function listarProdutos(){
    let lista = document.getElementById("listaProdutos");

    lista.innerHTML = "";

    produtos.forEach(produto => {
        lista.innerHTML += `
            <div class="produto">
                <strong>Código:</strong> ${produto.codigo}<br>
                <strong>Descrição:</strong> ${produto.descricao}<br>
                <strong>Quantidade:</strong> ${produto.quantidade}<br>
                <strong>Valor:</strong> R$ ${produto.valor.toFixed(2)}
            </div>
        `;
    });
}

function atualizarValor(codigoProduto, novoValor){
    if(novoValor < 0){
        throw new Error("Valor deve maior igual a zero");
    }

    const produto = produtos.find(prod => prod.codigo === codigoProduto);

    if(produto){
        produto.valor = novoValor;
    }
    else{
        throw new Error("Produto não encontrado");
    }
}

function atualizarQuantidade(codigoProduto, novaQuantidade){
    if(novaQuantidade < 1){
        throw new Error("Quantidade deve ser maior que zero");
    }

    const produto = produtos.find(prod => prod.codigo === codigoProduto);

    if(produto){
        produto.quantidade += novaQuantidade;
    }
    else{
        throw new Error("Produto não encontrado");
    }
}

// Funções para conectar o HTML ao JavaScript

function adicionarProduto(){
    try {
        let descricao = document.getElementById("descricao").value;
        let quantidade = Number(document.getElementById("quantidade").value);
        let valor = Number(document.getElementById("valor").value);

        cadastrarProduto(descricao, quantidade, valor);

        listarProdutos();

        document.getElementById("mensagem").innerText = "Produto cadastrado com sucesso!";

    } catch(erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

function alterarValor(){
    try {
        let codigo = Number(document.getElementById("codigoValor").value);
        let valor = Number(document.getElementById("novoValor").value);

        atualizarValor(codigo, valor);

        listarProdutos();

        document.getElementById("mensagem").innerText = "Valor atualizado com sucesso!";

    } catch(erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

function alterarQuantidade(){
    try {
        let codigo = Number(document.getElementById("codigoQuantidade").value);
        let quantidade = Number(document.getElementById("novaQuantidade").value);

        atualizarQuantidade(codigo, quantidade);

        listarProdutos();

        document.getElementById("mensagem").innerText = "Quantidade atualizada com sucesso!";

    } catch(erro) {
        document.getElementById("mensagem").innerText = erro.message;
    }
}

// Cadastro inicial dos produtos

listarProdutos();

cadastrarProduto("Cadeira Gamer", 12, 699.00);
cadastrarProduto("Mouse Logi", 38, 99.00);

listarProdutos();
