
// Loja de roupas

const loja = {
    nome: "Fashion Store",
        produtos: [
                { nome: "Blusa feminina", preco: 49.90 },
                        { nome: "Calça jeans", preco: 89.90 },
                                { nome: "Vestido", preco: 79.90 },
                                        { nome: "Saia", preco: 59.90 }
                                            ]
                                            };

                                            let carrinho = [];

                                            function mostrarProdutos() {
                                                console.log("Bem-vindo à " + loja.nome);
                                                    console.log("Nossos produtos:");

                                                        loja.produtos.forEach((produto, index) => {
                                                                console.log(
                                                                            `${index + 1} - ${produto.nome}: R$ ${produto.preco.toFixed(2)}`
                                                                                    );
                                                                                        });
                                                                                        }

                                                                                        function adicionarCarrinho(numero) {
                                                                                            const produto = loja.produtos[numero - 1];

                                                                                                if (produto) {
                                                                                                        carrinho.push(produto);
                                                                                                                console.log(produto.nome + " adicionado ao carrinho!");
                                                                                                                    } else {
                                                                                                                            console.log("Produto não encontrado!");
                                                                                                                                }
                                                                                                                                }

                                                                                                                                function finalizarCompra() {
                                                                                                                                    let total = carrinho.reduce(
                                                                                                                                            (soma, produto) => soma + produto.preco, 0
                                                                                                                                                );

                                                                                                                                                    console.log("Total da compra: R$ " + total.toFixed(2));
                                                                                                                                                    }

                                                                                                                                                    mostrarProdutos();
                                                                                                                                                    adicionarCarrinho(1);
                                                                                                                                                    finalizarCompra();
                                                                                                                                                    