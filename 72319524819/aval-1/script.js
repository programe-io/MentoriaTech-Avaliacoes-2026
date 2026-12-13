
// =====================================
// SISTEMA DE CONTROLE DE PRODUTOS
// =====================================

// Lista de produtos
let produtos = [];

// =====================================
// 1. VALIDAR PRODUTO
// =====================================

function validarProduto(descricao, quantidade, valor) {

    if (typeof descricao !== "string" || descricao.trim().length < 5) {
            throw new Error("Descricao deve ter no minimo cinco caracteres");
                }

                    if (!Number.isInteger(quantidade) || quantidade < 1) {
                            throw new Error("Quantidade deve ser maior que zero");
                                }

                                    if (!Number.isFinite(valor) || valor < 0) {
                                            throw new Error("Valor deve ser maior ou igual a zero");
                                                }
                                                }

                                                // =====================================
                                                // 2. CADASTRAR PRODUTO
                                                // =====================================

                                                function cadastrarProduto(descricao, quantidade, valor) {

                                                    validarProduto(descricao, quantidade, valor);

                                                        let novoProduto = {
                                                                codigo: produtos.length + 1,
                                                                        descricao: descricao.trim(),
                                                                                quantidade: quantidade,
                                                                                        valor: valor
                                                                                            };

                                                                                                produtos.push(novoProduto);

                                                                                                    console.log("Produto cadastrado com sucesso!");
                                                                                                    }

                                                                                                    // =====================================
                                                                                                    // 3. LISTAR PRODUTOS
                                                                                                    // =====================================

                                                                                                    function listarProdutos() {

                                                                                                        console.log("===== ESTOQUE =====");

                                                                                                            if (produtos.length === 0) {
                                                                                                                    console.log("Nenhum produto cadastrado.");
                                                                                                                            return;
                                                                                                                                }

                                                                                                                                    console.table(produtos);
                                                                                                                                    }

                                                                                                                                    // =====================================
                                                                                                                                    // 4. ATUALIZAR VALOR
                                                                                                                                    // =====================================

                                                                                                                                    function atualizarValor(codigoProduto, novoValor) {

                                                                                                                                        if (!Number.isFinite(novoValor) || novoValor < 0) {
                                                                                                                                                throw new Error("Valor invalido");
                                                                                                                                                    }

                                                                                                                                                        const produto = produtos.find(
                                                                                                                                                                prod => prod.codigo === codigoProduto
                                                                                                                                                                    );

                                                                                                                                                                        if (produto) {
                                                                                                                                                                                produto.valor = novoValor;
                                                                                                                                                                                        console.log("Valor atualizado com sucesso!");
                                                                                                                                                                                            } else {
                                                                                                                                                                                                    throw new Error("Produto nao encontrado");
                                                                                                                                                                                                        }
                                                                                                                                                                                                        }

                                                                                                                                                                                                        // =====================================
                                                                                                                                                                                                        // 5. ATUALIZAR QUANTIDADE
                                                                                                                                                                                                        // =====================================

                                                                                                                                                                                                        function atualizarQuantidade(codigoProduto, novaQuantidade) {

                                                                                                                                                                                                            if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
                                                                                                                                                                                                                    throw new Error("Quantidade invalida");
                                                                                                                                                                                                                        }

                                                                                                                                                                                                                            const produto = produtos.find(
                                                                                                                                                                                                                                    prod => prod.codigo === codigoProduto
                                                                                                                                                                                                                                        );

                                                                                                                                                                                                                                            if (produto) {
                                                                                                                                                                                                                                                    produto.quantidade += novaQuantidade;
                                                                                                                                                                                                                                                            console.log("Quantidade atualizada com sucesso!");
                                                                                                                                                                                                                                                                } else {
                                                                                                                                                                                                                                                                        throw new Error("Produto nao encontrado");
                                                                                                                                                                                                                                                                            }
                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                            // =====================================
                                                                                                                                                                                                                                                                            // 6. EXECUCAO DO PROGRAMA
                                                                                                                                                                                                                                                                            // =====================================

                                                                                                                                                                                                                                                                            // Cadastro inicial
                                                                                                                                                                                                                                                                            cadastrarProduto("Garrafa Termica", 10, 35.00);

                                                                                                                                                                                                                                                                            // Listar produtos
                                                                                                                                                                                                                                                                            listarProdutos();

                                                                                                                                                                                                                                                                            // Atualizar valor
                                                                                                                                                                                                                                                                            atualizarValor(1, 39.90);

                                                                                                                                                                                                                                                                            // Atualizar quantidade
                                                                                                                                                                                                                                                                            atualizarQuantidade(1, 5);

                                                                                                                                                                                                                                                                            // Resultado final
                                                                                                                                                                                                                                                                            listarProdutos();
                                                                                                                                                                                                                                                                        