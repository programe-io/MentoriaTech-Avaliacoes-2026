
// CARRINHO DE COMPRAS
let carrinho = [];
let total = 0;

// ADICIONAR PRODUTO
function comprar(nome, preco) {

    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            alert(nome + " foi adicionado ao carrinho!");

                                atualizarCarrinho();
                                }

                                // ATUALIZAR CARRINHO
                                function atualizarCarrinho() {

                                    total = 0;

                                        carrinho.forEach(function(produto) {
                                                total += produto.preco;
                                                    });

                                                        document.getElementById("quantidade").innerText =
                                                                carrinho.length;

                                                                    document.getElementById("total").innerText =
                                                                            "R$ " + total.toFixed(2).replace(".", ",");
                                                                            }

                                                                            // FINALIZAR COMPRA
                                                                            function finalizarCompra() {

                                                                                if (carrinho.length === 0) {
                                                                                        alert("Seu carrinho está vazio!");
                                                                                                return;
                                                                                                    }

                                                                                                        alert("Obrigada por comprar na GLOW BEAUTY! 💗");

                                                                                                            carrinho = [];

                                                                                                                atualizarCarrinho();
                                                                                                                }
                                                                                                                