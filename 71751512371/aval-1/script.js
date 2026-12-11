// Array que armazena os objetos dos produtos em memória
const estoque = [];

// Referências aos elementos do DOM
const formCadastro = document.getElementById('form-cadastro');
const formAlterarValor = document.getElementById('form-alterar-valor');
const formAlterarQtd = document.getElementById('form-alterar-qtd');
const tabelaProdutos = document.getElementById('tabela-produtos');
const mensagemVazia = document.getElementById('mensagem-vazia');

// 1. Cadastrar um novo produto
formCadastro.addEventListener('submit', function(event) {
    event.preventDefault();

        const codigo = document.getElementById('codigo').value.trim().toUpperCase();
            const descricao = document.getElementById('descricao').value.trim();
                const quantidade = parseInt(document.getElementById('quantidade').value);
                    const valor = parseFloat(document.getElementById('valor').value);

                        // Verifica se o código já existe
                            const produtoExistente = estoque.find(p => p.codigo === codigo);
                                if (produtoExistente) {
                                        alert('Erro: Já existe um produto cadastrado com este código!');
                                                return;
                                                    }

                                                        // Cria e adiciona o novo produto
                                                            const novoProduto = {
                                                                    codigo: codigo,
                                                                            descricao: descricao,
                                                                                    quantidade: quantidade,
                                                                                            valor: valor
                                                                                                };

                                                                                                    estoque.push(novoProduto);
                                                                                                        formCadastro.reset();
                                                                                                            listarProdutos();
                                                                                                                alert('Produto cadastrado com sucesso!');
                                                                                                                });

                                                                                                                // 2. Listar os produtos cadastrados
                                                                                                                function listarProdutos() {
                                                                                                                    tabelaProdutos.innerHTML = '';

                                                                                                                        if (estoque.length === 0) {
                                                                                                                                mensagemVazia.style.display = 'block';
                                                                                                                                        return;
                                                                                                                                            }

                                                                                                                                                mensagemVazia.style.display = 'none';

                                                                                                                                                    estoque.forEach(produto => {
                                                                                                                                                            const linha = document.createElement('tr');
                                                                                                                                                                    linha.innerHTML = `
                                                                                                                                                                                <td>${produto.codigo}</td>
                                                                                                                                                                                            <td>${produto.descricao}</td>
                                                                                                                                                                                                        <td>${produto.quantidade}</td>
                                                                                                                                                                                                                    <td>${produto.valor.toFixed(2)} €</td>
                                                                                                                                                                                                                            `;
                                                                                                                                                                                                                                    tabelaProdutos.appendChild(linha);
                                                                                                                                                                                                                                        });
                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                        // 3. Alterar o valor de um produto
                                                                                                                                                                                                                                        formAlterarValor.addEventListener('submit', function(event) {
                                                                                                                                                                                                                                            event.preventDefault();

                                                                                                                                                                                                                                                const codigo = document.getElementById('codigo-valor').value.trim().toUpperCase();
                                                                                                                                                                                                                                                    const novoValor = parseFloat(document.getElementById('novo-valor').value);

                                                                                                                                                                                                                                                        const produto = estoque.find(p => p.codigo === codigo);

                                                                                                                                                                                                                                                            if (!produto) {
                                                                                                                                                                                                                                                                    alert('Produto não encontrado com o código informado.');
                                                                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                    produto.valor = novoValor;
                                                                                                                                                                                                                                                                                        formAlterarValor.reset();
                                                                                                                                                                                                                                                                                            listarProdutos();
                                                                                                                                                                                                                                                                                                alert(`Valor do produto "${produto.descricao}" atualizado com sucesso!`);
                                                                                                                                                                                                                                                                                                });

                                                                                                                                                                                                                                                                                                // 4. Alterar a quantidade de um produto
                                                                                                                                                                                                                                                                                                formAlterarQtd.addEventListener('submit', function(event) {
                                                                                                                                                                                                                                                                                                    event.preventDefault();

                                                                                                                                                                                                                                                                                                        const codigo = document.getElementById('codigo-qtd').value.trim().toUpperCase();
                                                                                                                                                                                                                                                                                                            const novaQtd = parseInt(document.getElementById('nova-qtd').value);

                                                                                                                                                                                                                                                                                                                const produto = estoque.find(p => p.codigo === codigo);

                                                                                                                                                                                                                                                                                                                    if (!produto) {
                                                                                                                                                                                                                                                                                                                            alert('Produto não encontrado com o código informado.');
                                                                                                                                                                                                                                                                                                                                    return;
                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                            produto.quantidade = novaQtd;
                                                                                                                                                                                                                                                                                                                                                formAlterarQtd.reset();
                                                                                                                                                                                                                                                                                                                                                    listarProdutos();
                                                                                                                                                                                                                                                                                                                                                        alert(`Quantidade do produto "${produto.descricao}" atualizada com sucesso!`);
                                                                                                                                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                                                                                                                                        // Inicializa a tabela ao carregar a página
                                                                                                                                                                                                                                                                                                                                                        listarProdutos();
                                                                                                                                                                                                                                                                                                                                                        