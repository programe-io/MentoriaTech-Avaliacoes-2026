
let carrinho = [];
let total = 0;

// ADICIONAR PRODUTO AO CARRINHO
function adicionarCarrinho(nome, preco) {
    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            atualizarCarrinho();

                                alert(nome + " foi adicionado ao carrinho!");
                                }

                                // ATUALIZAR CARRINHO
                                function atualizarCarrinho() {
                                    let lista = document.getElementById("lista-carrinho");

                                        let quantidade = document.getElementById("quantidade");
                                            
                                                let valorTotal = document.getElementById("valor-total");

                                                    lista.innerHTML = "";
                                                        total = 0;

                                                            carrinho.forEach((produto) => {
                                                                    let item = document.createElement("li");

                                                                            item.textContent = produto.nome + 
                                                                                        " - R$ " + produto.preco.toFixed(2);

                                                                                                lista.appendChild(item);

                                                                                                        total += produto.preco;
                                                                                                            });

                                                                                                                quantidade.textContent = carrinho.length;

                                                                                                                    valorTotal.textContent = "R$ " + total.toFixed(2);
                                                                                                                    }

                                                                                                                    // FINALIZAR COMPRA
                                                                                                                    function finalizarCompra() {
                                                                                                                        if (carrinho.length === 0) {
                                                                                                                                alert("Seu carrinho está vazio!");
                                                                                                                                    } else {
                                                                                                                                            alert("Compra realizada com sucesso! 💗");

                                                                                                                                                    carrinho = [];
                                                                                                                                                            atualizarCarrinho();
                                                                                                                                                                }
                                                                                                                                                                }
                                                                                                                                                                