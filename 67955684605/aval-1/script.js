// Array que simula o banco de dados do estoque
let estoque = [];

// Elementos do DOM
const formCadastro = document.getElementById('form-cadastro');
const tabelaProdutos = document.getElementById('tabela-produtos');
const mensagemStatus = document.getElementById('mensagem-status');

// Função para exibir feedback visual ao usuário
function mostrarMensagem(texto, cor) {
    mensagemStatus.textContent = texto;
    mensagemStatus.style.color = cor;
    setTimeout(() => {
        mensagemStatus.textContent = '';
    }, 4000);
}

// 1. CADASTRAR NOVO PRODUTO
formCadastro.addEventListener('submit', function(event) {
    event.preventDefault(); // Evita que a página recarregue

    const codigo = document.getElementById('codigo').value.trim().toUpperCase();
    const descricao = document.getElementById('descricao').value.trim();
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const valor = parseFloat(document.getElementById('valor').value);

    // Verifica se o código já existe no estoque
    const produtoExistente = estoque.find(prod => prod.codigo === codigo);
    if (produtoExistente) {
        alert('Erro: Já existe um produto cadastrado com este código!');
        return;
    }

    // Cria o objeto do produto e adiciona ao array
    const novoProduto = {
        codigo,
        descricao,
        quantidade,
        valor
    };

    estoque.push(novoProduto);
    formCadastro.reset(); // Limpa os campos do formulário
    listarProdutos();     // Atualiza a tabela na tela
});

// 2. LISTAR OS PRODUTOS CADASTRADOS
function listarProdutos() {
    tabelaProdutos.innerHTML = ''; // Limpa a tabela antes de redesenhar

    if (estoque.length === 0) {
        tabelaProdutos.innerHTML = '<tr><td colspan="5" style="text-align:center;">Nenhum produto cadastrado no estoque.</td></tr>';
        return;
    }

    estoque.forEach(produto => {
        const totalItem = produto.quantidade * produto.valor;
        
        const linha = document.createElement('tr');
        linha.innerHTML = `
            <td><strong>${produto.codigo}</strong></td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade} un.</td>
            <td>R$ ${produto.valor.toFixed(2)}</td>
            <td>R$ ${totalItem.toFixed(2)}</td>
        `;
        tabelaProdutos.appendChild(linha);
    });
}

// 3. ALTERAR O VALOR DE UM PRODUTO
document.getElementById('btn-alterar-valor').addEventListener('click', () => {
    const codigoBusca = document.getElementById('codigo-busca').value.trim().toUpperCase();
    const novoValor = parseFloat(document.getElementById('novo-dado').value);

    if (!codigoBusca || isNaN(novoValor) || novoValor < 0) {
        mostrarMensagem('Informe um código válido e um valor positivo.', '#e74c3c');
        return;
    }

    const produto = estoque.find(p => p.codigo === codigoBusca);

    if (produto) {
        produto.valor = novoValor;
        listarProdutos();
        mostrarMensagem(`Valor do produto ${codigoBusca} atualizado para R$ ${novoValor.toFixed(2)}!`, '#27ae60');
    } else {
        mostrarMensagem('Produto não encontrado no estoque.', '#e74c3c');
    }
});

// 4. ALTERAR A QUANTIDADE DE UM PRODUTO
document.getElementById('btn-alterar-qtd').addEventListener('click', () => {
    const codigoBusca = document.getElementById('codigo-busca').value.trim().toUpperCase();
    const novaQtd = parseInt(document.getElementById('novo-dado').value);

    if (!codigoBusca || isNaN(novaQtd) || novaQtd < 0) {
        mostrarMensagem('Informe um código válido e uma quantidade inteira positiva.', '#e74c3c');
        return;
    }

    const produto = estoque.find(p => p.codigo === codigoBusca);

    if (produto) {
        produto.quantidade = novaQtd;
        listarProdutos();
        mostrarMensagem(`Quantidade do produto ${codigoBusca} atualizada para ${novaQtd} unidades!`, '#27ae60');
    } else {
        mostrarMensagem('Produto não encontrado no estoque.', '#e74c3c');
    }
});

// Inicializa a tabela vazia ao carregar a página
listarProdutos();