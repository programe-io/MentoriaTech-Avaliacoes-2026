
let carrinho = [];
let total = 0;

// Adicionar produto
function adicionar(nome, preco) {

    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            atualizarCarrinho();

                                alert(nome + " foi adicionado ao carrinho!");
                                }

                                // Atualizar carrinho
                                function atualizarCarrinho() {

                                    let lista = document.getElementById("lista-carrinho");

                                        lista.innerHTML = "";
                                            total = 0;

                                                carrinho.forEach(function(produto, index) {

                                                        total += produto.preco;

                                                                let item = document.createElement("li");

                                                                        item.innerHTML =
                                                                                    produto.nome + " - " +
                                                                                                produto.preco.toLocaleString("pt-BR", {
                                                                                                                style: "currency",
                                                                                                                                currency: "BRL"
                                                                                                                                            });

                                                                                                                                                    let remover = document.createElement("button");

                                                                                                                                                            remover.textContent = "Remover";

                                                                                                                                                                    remover.onclick = function() {
                                                                                                                                                                                carrinho.splice(index, 1);
                                                                                                                                                                                            atualizarCarrinho();
                                                                                                                                                                                                    };

                                                                                                                                                                                                            item.appendChild(remover);
                                                                                                                                                                                                                    lista.appendChild(item);
                                                                                                                                                                                                                        });

                                                                                                                                                                                                                            document.getElementById("total").textContent =
                                                                                                                                                                                                                                    total.toLocaleString("pt-BR", {
                                                                                                                                                                                                                                                style: "currency",
                                                                                                                                                                                                                                                            currency: "BRL"
                                                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                    // Finalizar compra
                                                                                                                                                                                                                                                                    function finalizarCompra() {

                                                                                                                                                                                                                                                                        if (carrinho.length === 0) {

                                                                                                                                                                                                                                                                                alert("Seu carrinho está vazio!");

                                                                                                                                                                                                                                                                                    } else {

                                                                                                                                                                                                                                                                                            alert(
                                                                                                                                                                                                                                                                                                        "Compra realizada com sucesso!\n" +
                                                                                                                                                                                                                                                                                                                    "Total: " +
                                                                                                                                                                                                                                                                                                                                total.toLocaleString("pt-BR", {
                                                                                                                                                                                                                                                                                                                                                style: "currency",
                                                                                                                                                                                                                                                                                                                                                                currency: "BRL"
                                                                                                                                                                                                                                                                                                                                                                            })
                                                                                                                                                                                                                                                                                                                                                                                    );

                                                                                                                                                                                                                                                                                                                                                                                            carrinho = [];
                                                                                                                                                                                                                                                                                                                                                                                                    atualizarCarrinho();
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        }
                                                                                                                                                                                                                                                                                                                                                                                                        