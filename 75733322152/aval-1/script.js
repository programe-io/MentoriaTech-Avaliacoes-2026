document.addEventListener('DOMContentLoaded', () => {
    // Array que simula o banco de dados do estoque
    let estoque = [];

    // Seleção de elementos do DOM
    const formProduto = document.getElementById('form-produto');
    const listaProdutos = document.getElementById('lista-produtos');
    const contadorProdutos = document.getElementById('contador-produtos');

    // Formatador de moeda brasileira (R$)
    const formatarMoeda = (valor) => {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };

    // 1. LISTAR PRODUTOS CADASTRADOS
    const renderizarTabela = () => {
        listaProdutos.innerHTML = '';
        contadorProdutos.textContent = `${estoque.length} ${estoque.length === 1 ? 'item' : 'itens'}`;

        if (estoque.length === 0) {
            listaProdutos.innerHTML = `
                <tr>
                    <td colspan="6" class="vazio">Nenhum produto cadastrado no estoque.</td>
                </tr>
            `;
            return;
        }

        estoque.forEach((produto) => {
            const tr = document.createElement('tr');
            const subtotal = produto.quantidade * produto.valor;

            tr.innerHTML = `
                <td><strong>${produto.codigo}</strong></td>
                <td>${produto.descricao}</td>
                <td>${produto.quantidade} un.</td>
                <td>${formatarMoeda(produto.valor)}</td>
                <td>${formatarMoeda(subtotal)}</td>
                <td class="acoes">
                    <button class="btn btn-sm btn-qtd" data-codigo="${produto.codigo}">Alterar Qtd</button>
                    <button class="btn btn-sm btn-valor" data-codigo="${produto.codigo}">Alterar Valor</button>
                </td>
            `;

            listaProdutos.appendChild(tr);
        });
    };

    // 2. CADASTRAR NOVO PRODUTO
    formProduto.addEventListener('submit', (event) => {
        event.preventDefault();

        const codigo = document.getElementById('codigo').value.trim().toUpperCase();
        const descricao = document.getElementById('descricao').value.trim();
        const quantidade = parseInt(document.getElementById('quantidade').value, 10);
        const valor = parseFloat(document.getElementById('valor').value);

        // Validação de código duplicado
        const codigoExiste = estoque.some((item) => item.codigo === codigo);
        if (codigoExiste) {
            alert(`Erro: Já existe um produto cadastrado com o código "${codigo}".`);
            return;
        }

        // Adiciona ao estoque
        estoque.push({
            codigo,
            descricao,
            quantidade,
            valor
        });

        formProduto.reset();
        renderizarTabela();
    });

    // 3 e 4. ALTERAR QUANTIDADE OU VALOR (Delegação de Eventos)
    listaProdutos.addEventListener('click', (event) => {
        const botao = event.target;
        const codigo = botao.getAttribute('data-codigo');

        if (!codigo) return;

        const produto = estoque.find((item) => item.codigo === codigo);
        if (!produto) return;

        // Alterar Quantidade
        if (botao.classList.contains('btn-qtd')) {
            const entrada = prompt(`Digite a nova quantidade para "${produto.descricao}" (Atual: ${produto.quantidade}):`);
            if (entrada === null) return; // Usuário cancelou

            const novaQtd = parseInt(entrada, 10);
            if (isNaN(novaQtd) || novaQtd < 0) {
                alert('Por favor, insira uma quantidade válida (número inteiro maior ou igual a zero).');
                return;
            }

            produto.quantidade = novaQtd;
            renderizarTabela();
        }

        // Alterar Valor
        if (botao.classList.contains('btn-valor')) {
            const entrada = prompt(`Digite o novo valor unitário para "${produto.descricao}" (Atual: ${produto.valor}):`);
            if (entrada === null) return; // Usuário cancelou

            const novoValor = parseFloat(entrada.replace(',', '.'));
            if (isNaN(novoValor) || novoValor < 0) {
                alert('Por favor, insira um valor válido (número maior ou igual a zero).');
                return;
            }

            produto.valor = novoValor;
            renderizarTabela();
        }
    });

    // Inicializa a tabela vazia
    renderizarTabela();
});
