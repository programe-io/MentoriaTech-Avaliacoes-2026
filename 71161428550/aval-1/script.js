// Estado inicial da aplicação (Array de objetos representando o estoque)
let estoque = [
    { codigo: 'PRD01', descricao: 'Mouse Sem Fio', quantidade: 15, valor: 89.90 },
    { codigo: 'PRD02', descricao: 'Monitor 24 Polegadas', quantidade: 8, valor: 750.00 }
];

// Seleção dos elementos do DOM
const formCadastro = document.getElementById('form-cadastro');
const tabelaProdutos = document.getElementById('tabela-produtos');
const mensagemVazia = document.getElementById('mensagem-vazia');

// Formatador de moeda para o padrão brasileiro
const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// 1. LISTAR OS PRODUTOS CADASTRADOS
function renderizarTabela() {
    tabelaProdutos.innerHTML = '';

    if (estoque.length === 0) {
        mensagemVazia.style.display = 'block';
        return;
    }

    mensagemVazia.style.display = 'none';

    estoque.forEach((produto) => {
        const tr = document.createElement('tr');
        const valorTotal = produto.quantidade * produto.valor;

        tr.innerHTML = `
            <td><strong>${produto.codigo}</strong></td>
            <td>${produto.descricao}</td>
            <td>${produto.quantidade} un.</td>
            <td>${formatarMoeda(produto.valor)}</td>
            <td>${formatarMoeda(valorTotal)}</td>
            <td>
                <button class="btn-action" onclick="alterarQuantidade('${produto.codigo}')">Alterar Qtd</button>
                <button class="btn-action" onclick="alterarValor('${produto.codigo}')">Alterar Valor</button>
            </td>
        `;

        tabelaProdutos.appendChild(tr);
    });
}

// 2. CADASTRAR UM NOVO PRODUTO
function cadastrarProduto(evento) {
    evento.preventDefault();

    const codigo = document.getElementById('codigo').value.trim().toUpperCase();
    const descricao = document.getElementById('descricao').value.trim();
    const quantidade = parseInt(document.getElementById('quantidade').value, 10);
    const valor = parseFloat(document.getElementById('valor').value);

    // Validação: impedir códigos duplicados
    const produtoExistente = estoque.some((item) => item.codigo === codigo);
    if (produtoExistente) {
        alert(`Erro: Já existe um produto cadastrado com o código "${codigo}".`);
        return;
    }

    const novoProduto = { codigo, descricao, quantidade, valor };
    estoque.push(novoProduto);

    formCadastro.reset();
    renderizarTabela();
}

// 3. ALTERAR A QUANTIDADE DE UM PRODUTO
function alterarQuantidade(codigo) {
    const produto = estoque.find((item) => item.codigo === codigo);
    if (!produto) return;

    const entrada = prompt(
        `Produto: ${produto.descricao}\nQuantidade atual: ${produto.quantidade}\n\nDigite a nova quantidade:`,
        produto.quantidade
    );

    if (entrada === null) return; // Usuário cancelou

    const novaQuantidade = parseInt(entrada, 10);

    if (isNaN(novaQuantidade) || novaQuantidade < 0) {
        alert('Por favor, insira um número inteiro válido (maior ou igual a zero).');
        return;
    }

    produto.quantidade = novaQuantidade;
    renderizarTabela();
}

// 4. ALTERAR O VALOR DE UM PRODUTO
function alterarValor(codigo) {
    const produto = estoque.find((item) => item.codigo === codigo);
    if (!produto) return;

    const entrada = prompt(
        `Produto: ${produto.descricao}\nValor atual: ${formatarMoeda(produto.valor)}\n\nDigite o novo valor (use ponto para centavos, ex: 120.50):`,
        produto.valor
    );

    if (entrada === null) return; // Usuário cancelou

    // Substitui vírgula por ponto caso o usuário digite no formato brasileiro
    const novoValor = parseFloat(entrada.replace(',', '.'));

    if (isNaN(novoValor) || novoValor <= 0) {
        alert('Por favor, insira um valor numérico válido maior que zero.');
        return;
    }

    produto.valor = novoValor;
    renderizarTabela();
}

// Inicialização dos eventos
formCadastro.addEventListener('submit', cadastrarProduto);
document.addEventListener('DOMContentLoaded', renderizarTabela);