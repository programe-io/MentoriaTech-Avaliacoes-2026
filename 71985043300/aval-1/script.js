// Carrega os produtos salvos ou inicia um array vazio
let produtos = JSON.parse(localStorage.getItem('estoque_produtos')) || [];

const form = document.getElementById('produto-form');
const tabelaCorpo = document.getElementById('tabela-corpo');
const inputBusca = document.getElementById('busca');
const mensagemVazia = document.getElementById('mensagem-vazia');

// Salva no LocalStorage e atualiza a tela
function salvarERenderizar() {
    localStorage.setItem('estoque_produtos', JSON.stringify(produtos));
    renderizarTabela(inputBusca.value);
    atualizarResumo();
}

// Formata valores para Real (R$)
function formatarMoeda(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// Adiciona um novo produto
form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const categoria = document.getElementById('categoria').value.trim();
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const preco = parseFloat(document.getElementById('preco').value);

    const novoProduto = {
        id: Date.now(), // Gera um ID único baseado no timestamp
        nome,
        categoria,
        quantidade,
        preco
    };

    produtos.push(novoProduto);
    form.reset();
    salvarERenderizar();
});

// Altera a quantidade (+1 ou -1)
function alterarQuantidade(id, delta) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;

    produto.quantidade += delta;

    // Se chegar a zero, pergunta se deseja remover o item
    if (produto.quantidade <= 0) {
        if (confirm(`A quantidade de "${produto.nome}" chegou a zero. Deseja excluí-lo do estoque?`)) {
            excluirProduto(id);
            return;
        } else {
            produto.quantidade = 1;
        }
    }

    salvarERenderizar();
}

// Exclui um produto
function excluirProduto(id) {
    produtos = produtos.filter(p => p.id !== id);
    salvarERenderizar();
}

// Atualiza os cards do topo
function atualizarResumo() {
    const totalProdutos = produtos.length;
    const totalItens = produtos.reduce((acc, p) => acc + p.quantidade, 0);
    const valorTotal = produtos.reduce((acc, p) => acc + (p.quantidade * p.preco), 0);

    document.getElementById('total-produtos').textContent = totalProdutos;
    document.getElementById('total-itens').textContent = totalItens;
    document.getElementById('valor-total').textContent = formatarMoeda(valorTotal);
}

// Renderiza a tabela aplicando o filtro de busca
function renderizarTabela(filtro = '') {
    tabelaCorpo.innerHTML = '';
    const termo = filtro.toLowerCase();

    const produtosFiltrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(termo) ||
        p.categoria.toLowerCase().includes(termo)
    );

    if (produtosFiltrados.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    produtosFiltrados.forEach(produto => {
        const subtotal = produto.quantidade * produto.preco;
        // Destaca em vermelho se houver menos de 5 unidades
        const classeQtd = produto.quantidade < 5 ? 'estoque-baixo' : '';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${produto.nome}</strong></td>
            <td>${produto.categoria}</td>
            <td>${formatarMoeda(produto.preco)}</td>
            <td><span class="${classeQtd}">${produto.quantidade} un.</span></td>
            <td>${formatarMoeda(subtotal)}</td>
            <td class="acoes">
                <button class="btn-qtd" onclick="alterarQuantidade(${produto.id}, -1)" title="Diminuir">-</button>
                <button class="btn-qtd" onclick="alterarQuantidade(${produto.id}, 1)" title="Aumentar">+</button>
                <button class="btn-excluir" onclick="excluirProduto(${produto.id})">Excluir</button>
            </td>
        `;
        tabelaCorpo.appendChild(tr);
    });
}

// Evento de busca em tempo real
inputBusca.addEventListener('input', (e) => {
    renderizarTabela(e.target.value);
});

// Inicializa a interface ao carregar a página
salvarERenderizar();