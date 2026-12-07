
// CARRINHO DE COMPRAS
let carrinho = [];

function comprar(produto, preco) {

    carrinho.push({
            nome: produto,
                    valor: preco
                        });

                            alert(produto + " foi adicionado ao carrinho!");

                                atualizarCarrinho();
                                }

                                // ATUALIZAR CARRINHO
                                function atualizarCarrinho() {

                                    let total = 0;

                                        carrinho.forEach(function(item) {
                                                total += item.valor;
                                                    });

                                                        document.getElementById("quantidade").innerHTML =
                                                                carrinho.length;

                                                                    document.getElementById("total").innerHTML =
                                                                            "R$ " + total.toFixed(2).replace(".", ",");
                                                                            }

                                                                            // FINALIZAR COMPRA
                                                                            function finalizarCompra() {

                                                                                if (carrinho.length === 0) {
                                                                                        alert("Seu carrinho está vazio!");
                                                                                                return;
                                                                                                    }

                                                                                                        alert("Compra realizada com sucesso! Obrigado por comprar na SPORT SHOES!");

                                                                                                            carrinho = [];
                                                                                                                atualizarCarrinho();
                                                                                                                }
                                                                                                                