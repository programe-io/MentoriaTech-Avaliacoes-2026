let carrinho = [];

function adicionarProduto(nome, preco) {
    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            atualizarCarrinho();
                            }

                            function removerProduto(index) {
                                carrinho.splice(index, 1);
                                    atualizarCarrinho();
                                    }

                                    function atualizarCarrinho() {
                                        let lista = document.getElementById("cart-items");
                                            let total = 0;

                                                lista.innerHTML = "";

                                                    carrinho.forEach((produto, index) => {
                                                            total += produto.preco;

                                                                    lista.innerHTML += `
                                                                                <p>
                                                                                                ${produto.nome} - R$ ${produto.preco.toFixed(2).replace(".", ",")}
                                                                                                                <button onclick="removerProduto(${index})">
                                                                                                                                    Remover
                                                                                                                                                    </button>
                                                                                                                                                                </p>
                                                                                                                                                                        `;
                                                                                                                                                                            });

                                                                                                                                                                                if (carrinho.length === 0) {
                                                                                                                                                                                        lista.innerHTML = "Seu carrinho está vazio.";
                                                                                                                                                                                            }

                                                                                                                                                                                                document.getElementById("total").innerText =
                                                                                                                                                                                                        "Total: R$ " + total.toFixed(2).replace(".", ",");
                                                                                                                                                                                                        }

                                                                                                                                                                                                        function finalizarCompra() {
                                                                                                                                                                                                            if (carrinho.length === 0) {
                                                                                                                                                                                                                    alert("Seu carrinho está vazio!");
                                                                                                                                                                                                                            return;
                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                    alert("Pedido demonstrativo realizado com sucesso!");
                                                                                                                                                                                                                                    }