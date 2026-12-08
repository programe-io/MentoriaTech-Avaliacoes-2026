"valor": valor
    }
        produtos.push(novoProduto);
        }

        function listarProdutos(){
            console.log(produtos);
            }

            function atualizarValor(codigoProduto, // Lista (Array) de Produtos
            let produtos = [];

            function validarProduto(descricao, quantidade, valor){
                if(descricao.length < 5){
                        throw new Error("Descricao deve ter no minimo cinco caracteres");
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
                                                                            "codigo": ...,
                                                                                    "descricao": ...,
                                                                                            "quantidade": ...,
                                                                                                    "valor": ...
                                                                                                        }
                                                                                                        }
                                                                                                            let novoProduto = {
                                                                                                                    "codigo": produtos.length + 1,
                                                                                                                            "descricao": descricao,
                                                                                                                                    "quantidade": quantidade,
                                                                                                                                    novoValor){
                                                                                                                                        if(novoValor < 0){
                                                                                                                                                throw new Error("Valor deve maior igual a zero");
                                                                                                                                                    }

                                                                                                                                                        const produto = produtos.
                                                                                                                                                        }





                                                                                                                                                        //
                                                                                                                                                        listarProdutos();
                                                                                                                                                        cadastrarProduto("Cadeira Gamer", 12, 699.00);
                                                                                                                                                        cadastrarProduto("Mouse Logi", 38, 99.00);
                                                                                                                                                        listarProdutos();
                                                                                                                                                        atualizarValor(2, 97.00);
                                                                                                                                                        listarProdutos();

                                                                                                                                                        atualizarQuantidade(1, 3);
                                                                                                                                                        listarProdutos();
                                                                                                                                                        