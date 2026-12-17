// Array que armazena os produtos em memória
const estoque = [];

const form = document.getElementById('form-produto');
const tabela = document.getElementById('tabela-produtos');
const mensagemVazia = document.getElementById('mensagem-vazia');

// 1. Cadastrar um novo produto
form.addEventListener('submit', function (event) {
    event.preventDefault(); // Evita recarregar a página

    const codigo = document.getElementById('codigo').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const valor = parseFloat(document.getElementById('valor').value);

    // Verifica se já existe um produto com o mesmo código
    const produtoExistente = estoque.find(item => item.codigo === codigo);
    if (produtoExistente) {
        alert('Já existe um produto cadastrado com este código!');
        return;
    }

    const novoProduto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    estoque.push(novoProduto);
    form.reset();
    listarProdutos();
});

// 2. Listar os produtos cadastrados
function listarProdutos() {
    tabela.innerHTML = '';

    if (estoque.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    estoque.forEach(produto => {
        const linha = document.createElement('tr');

        const valorFormatado = produto.valor.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL'
        });

        linha.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade}</td>
            <td>${valorFormatado}</td>
            <td>
                <button class="btn-editar-qtd" onclick="alterarQuantidade('${produto.codigo}')">Alterar Qtd</button>
                <button class="btn-editar-valor" onclick="alterarValor('${produto.codigo}')">Alterar Valor</button>
            </td>
        `;

        tabela.appendChild(linha);
    });
}

// 3. Alterar o valor de um produto
function alterarValor(codigo) {
    const produto = estoque.find(item => item.codigo === codigo);
    if (!produto) return;

    const entrada = prompt(`Novo valor (R$) para "${produto.descricao}":`, produto.valor);
    if (entrada === null) return; // Usuário cancelou

    const novoValor = parseFloat(entrada.replace(',', '.'));
    if (isNaN(novoValor) || novoValor < 0) {
        alert('Por favor, informe um valor válido.');
        return;
    }

    produto.valor = novoValor;
    listarProdutos();
}

// 4. Alterar a quantidade de um produto
function alterarQuantidade(codigo) {
    const produto = estoque.find(item => item.codigo === codigo);
    if (!produto) return;

    const entrada = prompt(`Nova quantidade para "${produto.descricao}":`, produto.quantidade);
    if (entrada === null) return; // Usuário cancelou

    const novaQuantidade = parseInt(entrada);
    if (isNaN(novaQuantidade) || novaQuantidade < 0) {
        alert('Por favor, informe uma quantidade válida (número inteiro >= 0).');
        return;
    }

    produto.quantidade = novaQuantidade;
    listarProdutos();
}