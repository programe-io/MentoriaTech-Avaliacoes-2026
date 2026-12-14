// Estado da aplicação
let produtos = [];
let editandoId = null;

// Elementos do DOM
const formProduto = document.getElementById('formProduto');
const listaProdutos = document.getElementById('listaProdutos');
const busca = document.getElementById('busca');
const filtroCategoria = document.getElementById('filtroCategoria');
const totalProdutos = document.getElementById('totalProdutos');
const totalItens = document.getElementById('totalItens');
const valorTotal = document.getElementById('valorTotal');

// Carregar dados do localStorage ao iniciar
document.addEventListener('DOMContentLoaded', () => {
    carregarProdutos();
    renderizar();
});

// Event Listeners
formProduto.addEventListener('submit', salvarProduto);
busca.addEventListener('input', renderizar);
filtroCategoria.addEventListener('change', renderizar);

/**
 * Salva um novo produto ou atualiza um existente
 */
function salvarProduto(e) {
    e.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const categoria = document.getElementById('categoria').value;
    const quantidade = parseInt(document.getElementById('quantidade').value);
    const preco = parseFloat(document.getElementById('preco').value);

    // Validações
    if (!nome || !categoria || isNaN(quantidade) || isNaN(preco)) {
        alert('Preencha todos os campos corretamente!');
        return;
    }

    if (quantidade < 1 || preco < 0) {
        alert('Quantidade deve ser maior que zero e preço não pode ser negativo!');
        return;
    }

    if (editandoId !== null) {
        // Modo edição
        const indice = produtos.findIndex(p => p.id === editandoId);
        if (indice !== -1) {
            produtos[indice] = {
                ...produtos[indice],
                nome,
                categoria,
                quantidade,
                preco
            };
        }
        editandoId = null;
        document.querySelector('.btn-primary').textContent = 'Adicionar Produto';
    } else {
        // Modo criação
        const produto = {
            id: Date.now(),
            nome,
            categoria,
            quantidade,
            preco
        };
        produtos.push(produto);
    }

    salvarNoLocalStorage();
    renderizar();
    formProduto.reset();
}

/**
 * Renderiza a lista de produtos na tabela
 */
function renderizar() {
    const termoBusca = busca.value.toLowerCase().trim();
    const categoria = filtroCategoria.value;

    // Filtrar produtos
    let produtosFiltrados = produtos.filter(produto => {
        const coincideNome = produto.nome.toLowerCase().includes(termoBusca);
        const coincideCategoria = !categoria || produto.categoria === categoria;
        return coincideNome && coincideCategoria;
    });

    // Limpar tabela
    listaProdutos.innerHTML = '';

    if (produtosFiltrados.length === 0) {
        listaProdutos.innerHTML = `
            <tr>
                <td colspan="6" class="mensagem-vazia">
                    Nenhum produto encontrado.
                </td>
            </tr>
        `;
        atualizarResumo();
        return;
    }

    // Inserir produtos
    produtosFiltrados.forEach(produto => {
        const tr = document.createElement('tr');
        const total = produto.quantidade * produto.preco;
        const classeEstoque = getClasseEstoque(produto.quantidade);

        tr.innerHTML = `
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td class="${classeEstoque}">${produto.quantidade}</td>
            <td>R$ ${produto.preco.toFixed(2)}</td>
            <td>R$ ${total.toFixed(2)}</td>
            <td>
                <button class="btn btn-edit" onclick="editarProduto(${produto.id})">Editar</button>
                <button class="btn btn-danger" onclick="removerProduto(${produto.id})">Remover</button>
            </td>
        `;

        listaProdutos.appendChild(tr);
    });

    atualizarResumo();
}

/**
 * Atualiza os cards de resumo
 */
function atualizarResumo() {
    const totalProd = produtos.length;
    const totalItensEstoque = produtos.reduce((sum, p) => sum + p.quantidade, 0);
    const valorEstoque = produtos.reduce((sum, p) => sum + (p.quantidade * p.preco), 0);

    totalProdutos.textContent = totalProd;
    totalItens.textContent = totalItensEstoque;
    valorTotal.textContent = `R$ ${valorEstoque.toFixed(2)}`;
}

/**
 * Retorna classe CSS conforme nível de estoque
 */
function getClasseEstoque(quantidade) {
    if (quantidade <= 5) return 'estoque-baixo';
    if (quantidade <= 15) return 'estoque-medio';
    return 'estoque-bom';
}

/**
 * Carrega produtos do localStorage
 */
function carregarProdutos() {
    const dados = localStorage.getItem('produtos');
    produtos = dados ? JSON.parse(dados) : [];
}

/**
 * Salva produtos no localStorage
 */
function salvarNoLocalStorage() {
    localStorage.setItem('produtos', JSON.stringify(produtos));
}

/**
 * Prepara produto para edição
 */
function editarProduto(id) {
    const produto = produtos.find(p => p.id === id);
    if (!produto) return;

    document.getElementById('nome').value = produto.nome;
    document.getElementById('categoria').value = produto.categoria;
    document.getElementById('quantidade').value = produto.quantidade;
    document.getElementById('preco').value = produto.preco;

    editandoId = id;
    document.querySelector('.btn-primary').textContent = 'Salvar Alterações';
    document.getElementById('nome').focus();
}

/**
 * Remove um produto
 */
function removerProduto(id) {
    if (confirm('Tem certeza que deseja remover este produto?')) {
        produtos = produtos.filter(p => p.id !== id);
        salvarNoLocalStorage();
        renderizar();
    }
}