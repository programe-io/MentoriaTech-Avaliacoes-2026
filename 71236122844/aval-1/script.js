// Lista (Array) de Produtos
let produtos = [];

function validarProduto(descricao, quantidade, valor){
    if(descricao.length < 5){
            throw new Error("Descricao deve ter no mínimo cinco caracteres");
                }
                    if(quantidade < 1){
                            throw new Error("Quantidade deve ser maior que zero");
                                }
                                    if(valor < 0){
                                            throw new Error("Valor deve maior igual a zero");
                                                }
                                                }

                                                function cadastrarProduto(descricao, quantidade, valor){
                                                    validarProduto(descricao, quantidade, valor);
                                                        let novoProduto = {
                                                                "codigo": produtos.length + 1,
                                                                        "descricao": descricao,
                                                                                "quantidade": quantidade,
                                                                                        "valor": valor
                                                                                            }
                                                                                                produtos.push(novoProduto);
                                                                                                }

                                                                                                function listarProdutos(){
                                                                                                    console.log()
                                                                                                    }

                                                                                                    function atualizarValor(codigoProduto, novoValor){
                                                                                                        if(novoValor < 0){
                                                                                                                throw new Error("Valor deve maior igual a zero");
                                                                                                                    }
                                                                                                                        const produto = produtos.find(prod => prod.codigo === codigoProduto);
                                                                                                                            if(produto){
                                                                                                                                    produto.valor = novoValor;
                                                                                                                                        }
                                                                                                                                            else{
                                                                                                                                                    throw new Error("Produto não encontrado");
                                                                                                                                                        }
                                                                                                                                                        }

                                                                                                                                                        function atualizarQuantidade(codigoProduto, novaQuantidade){
                                                                                                                                                            if(novaQuantidade < 1){
                                                                                                                                                                    throw new Error("Quantidade deve ser maior que zero");
                                                                                                                                                                        }
                                                                                                                                                                            const produto = produtos.find(prod => prod.codigo === codigoProduto);
                                                                                                                                                                                if(produto){
                                                                                                                                                                                        produto.quantidade += novaQuantidade;
                                                                                                                                                                                            }
                                                                                                                                                                                                else{
                                                                                                                                                                                                        throw new Error("Produto não encontrado");
                                                                                                                                                                                                            }
                                                                                                                                                                                                            }


                                                                                                                                                                                                            // ------------------------
                                                                                                                                                                                                            listarProdutos();
                                                                                                                                                                                                            cadastrarProduto("monitor", 40,1259.90 );
                                                                                                                                                                                                            cadastrarProduto("Cadeira Gamer", 12, 699.00);
                                                                                                                                                                                                            cadastrarProduto("Mouse", 38, 99.00);
                                                                                                                                                                                                            listarProdutos();
                                                                                                                                                                                                            atualizarValor(2, 97.00);
                                                                                                                                                                                                            listarProdutos();

                                                                                                                                                                                                            atualizarQuantidade(1, 3);
                                                                                                                                                                                                            listarProdutos();