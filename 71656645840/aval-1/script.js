
// Lista que armazena os produtos
let produtos = [];

// Captura o formulário
const formulario = document.getElementById("formProduto");

// Captura a tabela
const listaProdutos = document.getElementById("listaProdutos");

// Captura a mensagem
const mensagem = document.getElementById("mensagem");

// Cadastrar produto
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigo = document.getElementById("codigo").value.trim();
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Verificar os dados
    if (
        !codigo ||
        !descricao ||
        !Number.isInteger(quantidade) ||
        quantidade < 0 ||
        !Number.isFinite(valor) ||
        valor < 0
    ) {
        mensagem.textContent = "Preencha todos os campos corretamente!";
        mensagem.style.color = "red";
        return;
    }

    // Verificar se o código já existe
    const existe = produtos.some(function(produto) {
        return produto.codigo.toLowerCase() === codigo.toLowerCase();
    });

    if (existe) {
        mensagem.textContent = "Esse código já está cadastrado!";
        mensagem.style.color = "red";
        return;
    }

    // Criar produto
    const produto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar produto à lista
    produtos.push(produto);

    // Atualizar a tabela
    listarProdutos();

    // Limpar formulário
    formulario.reset();

    mensagem.textContent = "Produto cadastrado com sucesso!";
    mensagem.style.color = "green";

});


// Listar produtos
function listarProdutos() {

    listaProdutos.innerHTML = "";

    produtos.forEach(function(produto, index) {

        const linha = document.createElement("tr");

        const valores = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        valores.forEach(function(valor) {
            const coluna = document.createElement("td");
            coluna.textContent = valor;
            linha.appendChild(coluna);
        });

        const acoes = document.createElement("td");
        acoes.className = "acoes";

        const botaoValor = document.createElement("button");
        botaoValor.className = "preco";
        botaoValor.textContent = "Alterar Valor";
        botaoValor.addEventListener("click", function() {
            alterarValor(index);
        });

        const botaoQuantidade = document.createElement("button");
        botaoQuantidade.className = "estoque";
        botaoQuantidade.textContent = "Alterar Quantidade";
        botaoQuantidade.addEventListener("click", function() {
            alterarQuantidade(index);
        });

        acoes.appendChild(botaoValor);
        acoes.appendChild(botaoQuantidade);

        linha.appendChild(acoes);

        listaProdutos.appendChild(linha);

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
        alert("Digite um valor válido!");
        return;
    }

    produtos[index].valor = valor;

    listarProdutos();

    mensagem.textContent = "Valor alterado com sucesso!";
    mensagem.style.color = "green";

}


// Alterar quantidade do produto
function alterarQuantidade(index) {

    const novaQuantidade = prompt("Digite a nova quantidade:");

    if (novaQuantidade === null || novaQuantidade.trim() === "") {
        return;
    }

    const quantidade = Number(novaQuantidade);

    if (!Number.isInteger(quantidade) || quantidade < 0) {
        alert("Digite uma quantidade inteira válida!");
        return;
    }

    produtos[index].quantidade = quantidade;

    listarProdutos();

    mensagem.textContent = "Quantidade alterada com sucesso!";
    mensagem.style.color = "green";

}
