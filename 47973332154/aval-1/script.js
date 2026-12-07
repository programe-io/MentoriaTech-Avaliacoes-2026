let carrinho = [];

function comprar(nome, preco) {
    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            atualizarCarrinho();
                            }

                            function atualizarCarrinho() {
                                let lista = document.getElementById("lista");
                                    let total = 0;

                                        lista.innerHTML = "";

                                            carrinho.forEach((produto, indice) => {
                                                    total += produto.preco;

                                                            lista.innerHTML += `
                                                                        <p>
                                                                                        ${produto.nome} - R$ ${produto.preco.toFixed(2)}
                                                                                                        <button onclick="remover(${indice})">Excluir</button>
                                                                                                                    </p>
                                                                                                                            `;
                                                                                                                                });

                                                                                                                                    document.getElementById("total").innerText =
                                                                                                                                            "Total: R$ " + total.toFixed(2).replace(".", ",");
                                                                                                                                            }

                                                                                                                                            function remover(indice) {
                                                                                                                                                carrinho.splice(indice, 1);
                                                                                                                                                    atualizarCarrinho();
                                                                                                                                                    }

                                                                                                                                                    function finalizar() {
                                                                                                                                                        if (carrinho.length === 0) {
                                                                                                                                                                alert("Seu carrinho está vazio!");
                                                                                                                                                                        return;
                                                                                                                                                                            }

                                                                                                                                                                                let resumo = carrinho.map(p => p.nome).join(", ");

                                                                                                                                                                                    alert("Pedido realizado como demonstração!\nProdutos: " + resumo);
                                                                                                                                                                                    }