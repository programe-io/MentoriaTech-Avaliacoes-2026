
let produtos = [];

function validarProduto(descricao, quantidade, valor){
    if(descricao.length < 5){
        throw new Error("Descrição deve ter no mínimo cinco caracteres");
    }

    if(quantidade < 1){
        throw new Error("Quantidade deve ser maior que zero");
    }

    if(valor < 0){
        throw new Error("Valor deve ser maior ou igual a zero");
    }
}

function cadastrarProduto(){
    try {
        let descricao = document.getElementById("descricao").value;
        let quantidade = Number(document.getElementById("quantidade").value);
        let valor = Number(document.getElementById("valor").value);

        validarProduto(descricao, quantidade, valor);

        let novoProduto = {
            codigo: produtos.length + 1,
            descricao: descricao,
            quantidade: quantidade,
            valor: valor
        };

        produtos.push(novoProduto);

        listarProdutos();

        document.getElementById("descricao").value = "";
        document.getElementById("quantidade").value = "";
        document.getElementById("valor").value = "";

    } catch (erro) {
        alert(erro.message);
    }
}

function listarProdutos(){
    let tabela = document.getElementById("listaProdutos");

    tabela.innerHTML = "";

    produtos.forEach(produto => {
        tabela.innerHTML += `
            <tr>
                <td>${produto.codigo}</td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade}</td>
                <td>R$ ${produto.valor.toFixed(2)}</td>
            </tr>
        `;
    });
}

function atualizarValor(){
    try {
        let codigoProduto = Number(document.getElementById("codigoValor").value);
        let novoValor = Number(document.getElementById("novoValor").value);

        if(novoValor < 0){
            throw new Error("Valor deve ser maior ou igual a zero");
        }

        const produto = produtos.find(prod => prod.codigo === codigoProduto);

        if(produto){
            produto.valor = novoValor;
            listarProdutos();
        }
        else{
            throw new Error("Produto não encontrado");
        }

        document.getElementById("codigoValor").value = "";
        document.getElementById("novoValor").value = "";

    } catch (erro) {
        alert(erro.message);
    }
}

function atualizarQuantidade(){
    try {
        let codigoProduto = Number(document.getElementById("codigoQuantidade").value);
        let novaQuantidade = Number(document.getElementById("novaQuantidade").value);

        if(novaQuantidade < 1){
            throw new Error("Quantidade deve ser maior que zero");
        }

        const produto = produtos.find(prod => prod.codigo === codigoProduto);

        if(produto){
            produto.quantidade += novaQuantidade;
            listarProdutos();
        }
        else{
            throw new Error("Produto não encontrado");
        }

        document.getElementById("codigoQuantidade").value = "";
        document.getElementById("novaQuantidade").value = "";

    } catch (erro) {
        alert(erro.message);
    }
}
