
// ======================================
// LISTA (ARRAY) DE PRODUTOS
// ======================================

let produtos = [];


// ======================================
// VALIDAR PRODUTO
// ======================================

function validarProduto(descricao, quantidade, valor) {

    if (descricao.length < 5) {
            throw new Error("Descricao deve ter no mínimo cinco caracteres");
                }

                    if (quantidade < 1) {
                            throw new Error("Quantidade deve ser maior que zero");
                                }

                                    if (valor < 0) {
                                            throw new Error("Valor deve ser maior igual a zero");
                                                }
                                                }


                                                // ======================================
                                                // CADASTRAR PRODUTO
                                                // ======================================

                                                function cadastrarProduto(descricao, quantidade, valor) {

                                                    validarProduto(descricao, quantidade, valor);

                                                        let novoProduto = {
                                                                codigo: produtos.length + 1,
                                                                        descricao: descricao,
                                                                                quantidade: quantidade,
                                                                                        valor: valor
                                                                                            };

                                                                                                produtos.push(novoProduto);
                                                                                                }


                                                                                                // ======================================
                                                                                                // LISTAR PRODUTOS
                                                                                                // ======================================

                                                                                                function listarProdutos() {
                                                                                                    console.log(produtos);
                                                                                                    }


                                                                                                    // ======================================
                                                                                                    // ATUALIZAR VALOR
                                                                                                    // ======================================

                                                                                                    function atualizarValor(codigoProduto, novoValor) {

                                                                                                        if (novoValor < 0) {
                                                                                                                throw new Error("Valor deve ser maior igual a zero");
                                                                                                                    }

                                                                                                                        const produto = produtos.find(
                                                                                                                                prod => prod.codigo === codigoProduto
                                                                                                                                    );

                                                                                                                                        if (produto) {
                                                                                                                                                produto.valor = novoValor;
                                                                                                                                                    } else {
                                                                                                                                                            throw new Error("Produto não encontrado");
                                                                                                                                                                }
                                                                                                                                                                }


                                                                                                                                                                // ======================================
                                                                                                                                                                // ATUALIZAR QUANTIDADE
                                                                                                                                                                // ======================================

                                                                                                                                                                function atualizarQuantidade(codigoProduto, novaQuantidade) {

                                                                                                                                                                    if (novaQuantidade < 1) {
                                                                                                                                                                            throw new Error("Quantidade deve ser maior que zero");
                                                                                                                                                                                }

                                                                                                                                                                                    const produto = produtos.find(
                                                                                                                                                                                            prod => prod.codigo === codigoProduto
                                                                                                                                                                                                );

                                                                                                                                                                                                    if (produto) {
                                                                                                                                                                                                            produto.quantidade += novaQuantidade;
                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                        throw new Error("Produto não encontrado");
                                                                                                                                                                                                                            }
                                                                                                                                                                                                                            }


                                                                                                                                                                                                                            // ======================================
                                                                                                                                                                                                                            // EXECUÇÃO DO PROGRAMA
                                                                                                                                                                                                                            // ======================================

                                                                                                                                                                                                                            // Cadastrar produtos

                                                                                                                                                                                                                            cadastrarProduto("Cadeira Gamer", 12, 699.00);

                                                                                                                                                                                                                            cadastrarProduto("Mouse Logi", 38, 99.00);


                                                                                                                                                                                                                            // Listar produtos

                                                                                                                                                                                                                            listarProdutos();


                                                                                                                                                                                                                            // Atualizar valor do produto código 2

                                                                                                                                                                                                                            atualizarValor(2, 97.00);

                                                                                                                                                                                                                            listarProdutos();


                                                                                                                                                                                                                            // Atualizar quantidade do produto código 1

                                                                                                                                                                                                                            atualizarQuantidade(1, 3);

                                                                                                                                                                                                                            listarProdutos();
                                                                                                                                                                                                                            