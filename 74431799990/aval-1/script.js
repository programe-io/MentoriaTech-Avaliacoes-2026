
// ===================================
// SISTEMA DE CONTROLE DE ESTOQUE
// ===================================

// CARREGAR DADOS
let produtos = JSON.parse(
    localStorage.getItem('estoque_produtos') || '[]'
);

let movimentos = JSON.parse(
    localStorage.getItem('estoque_movimentos') || '[]'
);


// ===================================
// SALVAR DADOS
// ===================================

function salvar() {
    localStorage.setItem(
        'estoque_produtos',
        JSON.stringify(produtos)
    );

    localStorage.setItem(
        'estoque_movimentos',
        JSON.stringify(movimentos)
    );

    atualizar();
}


// ===================================
// FORMATAÇÃO DE MOEDA
// ===================================

function moeda(valor) {
    return Number(valor).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}


// ===================================
// PROTEÇÃO DE TEXTO HTML
// ===================================

function esc(valor) {
    return String(valor).replace(/[&<>"']/g, caractere => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[caractere]));
}


// ===================================
// ATUALIZAR DASHBOARD
// ===================================

function atualizar() {

    document.getElementById('total').textContent =
        produtos.length;

    document.getElementById('unidades').textContent =
        produtos.reduce((total, p) => total + p.quantidade, 0);

    document.getElementById('valor').textContent =
        moeda(produtos.reduce(
            (total, p) => total + p.quantidade * p.preco, 0
        ));

    document.getElementById('baixo').textContent =
        produtos.filter(p => p.quantidade <= p.minimo).length;

    listar();
    atualizarSelect();
    historico();
}


// ===================================
// LISTAR PRODUTOS
// ===================================

function listar() {

    const busca = document
        .getElementById('busca')
        .value.toLowerCase();

    const filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(busca) ||
        p.codigo.toLowerCase().includes(busca)
    );

    document.getElementById('lista').innerHTML =
        filtrados.map(p => `
        <tr>
            <td>${esc(p.codigo)}</td>
            <td>${esc(p.nome)}</td>
            <td>${esc(p.categoria)}</td>
            <td>${p.quantidade}</td>
            <td>${moeda(p.preco)}</td>

            <td>
                ${
                    p.quantidade <= p.minimo
                    ? '<span class="status-baixo">Estoque baixo</span>'
                    : '<span class="status-ok">Normal</span>'
                }
            </td>

            <td>
                <button class="btn-edit"
                    onclick="editar('${p.id}')">
                    Editar
                </button>

                <button class="btn-delete"
                    onclick="excluir('${p.id}')">
                    Excluir
                </button>
            </td>
        </tr>
        `).join('');
}


// ===================================
// BUSCAR PRODUTOS
// ===================================

document.getElementById('busca')
    .addEventListener('input', listar);


// ===================================
// CADASTRAR PRODUTO
// ===================================

document.getElementById('formProduto')
    .addEventListener('submit', function(event) {

        event.preventDefault();

        const id = document.getElementById('editId').value;

        const codigo = document
            .getElementById('codigo').value.trim();

        // Verificar código duplicado
        if (produtos.some(p =>
            p.codigo.toLowerCase() === codigo.toLowerCase()
            && p.id !== id
        )) {
            alert('Este código já está cadastrado!');
            return;
        }

        const produto = {

            id: id || String(Date.now()),

            codigo: codigo,

            nome: document
                .getElementById('nome').value.trim(),

            categoria: document
                .getElementById('categoria').value.trim(),

            quantidade: Number(
                document.getElementById('quantidade').value
            ),

            minimo: Number(
                document.getElementById('minimo').value
            ),

            preco: Number(
                document.getElementById('preco').value
            )
        };

        if (id) {

            produtos = produtos.map(p =>
                p.id === id ? produto : p
            );

        } else {

            produtos.push(produto);

        }

        salvar();

        this.reset();

        document.getElementById('editId').value = '';

        document.getElementById('minimo').value = 5;

        alert('Produto salvo com sucesso!');
    });


// ===================================
// EDITAR PRODUTO
// ===================================

function editar(id) {

    const produto = produtos.find(p => p.id === id);

    if (!produto) return;

    document.getElementById('editId').value = produto.id;

    document.getElementById('codigo').value = produto.codigo;

    document.getElementById('nome').value = produto.nome;

    document.getElementById('categoria').value =
        produto.categoria;

    document.getElementById('quantidade').value =
        produto.quantidade;

    document.getElementById('minimo').value =
        produto.minimo;

    document.getElementById('preco').value =
        produto.preco;

    document.getElementById('cadastro')
        .scrollIntoView({ behavior: 'smooth' });
}


// ===================================
// EXCLUIR PRODUTO
// ===================================

function excluir(id) {

    const confirmar = confirm(
        'Deseja realmente excluir este produto?'
    );

    if (!confirmar) return;

    produtos = produtos.filter(p => p.id !== id);

    salvar();

    alert('Produto excluído!');
}


// ===================================
// ATUALIZAR SELECT
// ===================================

function atualizarSelect() {

    document.getElementById('produtoMov').innerHTML =
        produtos.map(p => `
            <option value="${p.id}">
                ${esc(p.nome)} (${p.quantidade} unidades)
            </option>
        `).join('');
}


// ===================================
// ENTRADA E SAÍDA DE PRODUTOS
// ===================================

document.getElementById('formMov')
    .addEventListener('submit', function(event) {

        event.preventDefault();

        const id = document.getElementById('produtoMov').value;

        const produto = produtos.find(p => p.id === id);

        const quantidade = Number(
            document.getElementById('qtdMov').value
        );

        const tipo = document.getElementById('tipo').value;

        if (!produto || quantidade <= 0) {
            alert('Selecione um produto e informe uma quantidade válida!');
            return;
        }

        if (tipo === 'saida' && quantidade > produto.quantidade) {

            alert('Estoque insuficiente!');

            return;
        }

        if (tipo === 'entrada') {

            produto.quantidade += quantidade;

        } else {

            produto.quantidade -= quantidade;

        }

        movimentos.unshift({

            data: new Date().toLocaleString('pt-BR'),

            nome: produto.nome,

            tipo: tipo,

            qtd: quantidade

        });

        salvar();

        this.reset();

        alert('Movimentação registrada com sucesso!');
    });


// ===================================
// HISTÓRICO DE MOVIMENTAÇÕES
// ===================================

function historico() {

    document.getElementById('historico').innerHTML =
        movimentos.map(m => `
        <tr>

            <td>${esc(m.data)}</td>

            <td>${esc(m.nome)}</td>

            <td>
                ${m.tipo === 'entrada' ? '📥 Entrada' : '📤 Saída'}
            </td>

            <td>${m.qtd}</td>

        </tr>
        `).join('');
}


// ===================================
// EXPORTAR ESTOQUE PARA CSV
// ===================================

function exportar() {

    const linhas = [
        ['Código', 'Produto', 'Categoria', 'Quantidade', 'Mínimo', 'Preço']
    ];

    produtos.forEach(p => {

        linhas.push([
            p.codigo,
            p.nome,
            p.categoria,
            p.quantidade,
            p.minimo,
            p.preco
        ]);

    });

    const csv = '\uFEFF' + linhas
        .map(linha =>
            linha.map(valor =>
                '"' + String(valor).replace(/"/g, '""') + '"'
            ).join(';')
        ).join('\n');

    const arquivo = new Blob(
        [csv],
        { type: 'text/csv;charset=utf-8;' }
    );

    const link = document.createElement('a');

    link.href = URL.createObjectURL(arquivo);

    link.download = 'estoque.csv';

    link.click();

    URL.revokeObjectURL(link.href);
}


// ===================================
// INICIAR SISTEMA
// ===================================

atualizar();
