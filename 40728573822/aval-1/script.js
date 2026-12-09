
// Array para armazenar os produtos
let produtos = [];

// Recuperar produtos salvos
try {
    produtos = JSON.parse(localStorage.getItem("produtos")) || [];
} catch (erro) {
    produtos = [];
}

// Selecionar elementos HTML
const formulario = document.getElementById("formProduto");
const listaProdutos = document.getElementById("listaProdutos");

// Salvar produtos no navegador
function salvarProdutos() {
    localStorage.setItem("produtos", JSON.stringify(produtos));
}

// Cadastrar um novo produto
function cadastrarProduto(event) {
    event.preventDefault();

    const codigo = Number(document.getElementById("codigo").value);
    const descricao = document.getElementById("descricao").value.trim();
    const quantidade = Number(document.getElementById("quantidade").value);
    const valor = Number(document.getElementById("valor").value);

    // Verificar se o código já existe
    const existe = produtos.some(produto => produto.codigo === codigo);

    if (existe) {
        alert("Já existe um produto com esse código!");
        return;
    }

    // Validar os dados
    if (!Number.isInteger(codigo) || codigo <= 0 ||
        descricao === "" ||
        !Number.isInteger(quantidade) || quantidade < 0 ||
        !Number.isFinite(valor) || valor <= 0) {
        alert("Preencha os campos com valores válidos!");
        return;
    }

    // Criar objeto do produto
    const novoProduto = {
        codigo: codigo,
        descricao: descricao,
        quantidade: quantidade,
        valor: valor
    };

    // Adicionar ao array
    produtos.push(novoProduto);

    salvarProdutos();
    listarProdutos();

    formulario.reset();

    alert("Produto cadastrado com sucesso!");
}

// Listar todos os produtos
function listarProdutos() {
    listaProdutos.innerHTML = "";

    if (produtos.length === 0) {
        const linha = document.createElement("tr");
        const celula = document.createElement("td");

        celula.colSpan = 5;
        celula.textContent = "Nenhum produto cadastrado.";
        celula.style.textAlign = "center";

        linha.appendChild(celula);
        listaProdutos.appendChild(linha);
        return;
    }

    produtos.forEach(produto => {
        const linha = document.createElement("tr");

        // Criar células com segurança
        const dados = [
            produto.codigo,
            produto.descricao,
            produto.quantidade,
            produto.valor.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL"
            })
        ];

        dados.forEach(dado => {
            const celula = document.createElement("td");
            celula.textContent = dado;
            linha.appendChild(celula);
        });

        // Célula de ações
        const acoes = document.createElement("td");

        const botaoValor = document.createElement("button");
        botaoValor.textContent = "Alterar Valor";
        botaoValor.className = "btn-editar";
        botaoValor.onclick = () => alterarValor(produto.codigo);

        const botaoQuantidade = document.createElement("button");
        botaoQuantidade.textContent = "Alterar Qtd.";
        botaoQuantidade.className = "btn-editar";
        botaoQuantidade.onclick = () => alterarQuantidade(produto.codigo);

        acoes.appendChild(botaoValor);
        acoes.appendChild(botaoQuantidade);
        linha.appendChild(acoes);

        listaProdutos.appendChild(linha);
    });
}

// Alterar o valor de um produto
function alterarValor(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    const entrada = prompt("Digite o novo valor do produto:");

    if (entrada === null) return;

    const novoValor = Number(entrada.replace(",", "."));

    if (entrada.trim() === "" ||
        !Number.isFinite(novoValor) || novoValor <= 0) {
        alert("Valor inválido!");
        return;
    }

    produto.valor = novoValor;

    salvarProdutos();
    listarProdutos();

    alert("Valor atualizado com sucesso!");
}

// Alterar a quantidade de um produto
function alterarQuantidade(codigo) {
    const produto = produtos.find(p => p.codigo === codigo);

    if (!produto) {
        alert("Produto não encontrado!");
        return;
    }

    const entrada = prompt("Digite a nova quantidade:");

    if (entrada === null) return;

    const novaQuantidade = Number(entrada);

    if (entrada.trim() === "" ||
        !Number.isInteger(novaQuantidade) || novaQuantidade < 0) {
        alert("Quantidade inválida!");
        return;
    }

    produto.quantidade = novaQuantidade;

    salvarProdutos();
    listarProdutos();

    alert("Quantidade atualizada com sucesso!");
}

// Evento do formulário
formulario.addEventListener("submit", cadastrarProduto);

// Exibir os produtos ao abrir a página
listarProdutos();
