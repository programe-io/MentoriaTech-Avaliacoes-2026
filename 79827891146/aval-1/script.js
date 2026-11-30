
// MEL DOURADO - FUNCIONALIDADES DA LOJA

let carrinho = [];

// ADICIONAR PRODUTO
function adicionar(nome, preco) {

    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            atualizarCarrinho();

                                alert(nome + " foi adicionado ao carrinho!");
                                }

                                // ATUALIZAR CARRINHO
                                function atualizarCarrinho() {

                                    let lista = document.getElementById("listaCarrinho");
                                        let total = 0;

                                            lista.innerHTML = "";

                                                if (carrinho.length === 0) {
                                                        lista.innerHTML = "Seu carrinho está vazio.";
                                                            }

                                                                carrinho.forEach((produto, index) => {

                                                                        total += produto.preco;

                                                                                lista.innerHTML += `
                                                                                            <p>
                                                                                                            ${produto.nome} -
                                                                                                                            R$ ${produto.preco.toFixed(2)}
                                                                                                                                            <button onclick="remover(${index})">
                                                                                                                                                                ❌
                                                                                                                                                                                </button>
                                                                                                                                                                                            </p>
                                                                                                                                                                                                    `;
                                                                                                                                                                                                        });

                                                                                                                                                                                                            document.getElementById("total").textContent =
                                                                                                                                                                                                                    total.toFixed(2).replace(".", ",");
                                                                                                                                                                                                                    }

                                                                                                                                                                                                                    // REMOVER PRODUTO
                                                                                                                                                                                                                    function remover(index) {

                                                                                                                                                                                                                        carrinho.splice(index, 1);

                                                                                                                                                                                                                            atualizarCarrinho();
                                                                                                                                                                                                                            }

                                                                                                                                                                                                                            // LIMPAR CARRINHO
                                                                                                                                                                                                                            function limpar() {

                                                                                                                                                                                                                                carrinho = [];

                                                                                                                                                                                                                                    atualizarCarrinho();
                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                    // FINALIZAR PEDIDO
                                                                                                                                                                                                                                    function finalizar() {

                                                                                                                                                                                                                                        if (carrinho.length === 0) {
                                                                                                                                                                                                                                                alert("Adicione algum produto primeiro!");
                                                                                                                                                                                                                                                        return;
                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                let mensagem = "Olá! Quero fazer este pedido:\n\n";
                                                                                                                                                                                                                                                                    let total = 0;

                                                                                                                                                                                                                                                                        carrinho.forEach(produto => {

                                                                                                                                                                                                                                                                                mensagem += produto.nome +
                                                                                                                                                                                                                                                                                            " - R$ " +
                                                                                                                                                                                                                                                                                                        produto.preco.toFixed(2) + "\n";

                                                                                                                                                                                                                                                                                                                total += produto.preco;
                                                                                                                                                                                                                                                                                                                    });

                                                                                                                                                                                                                                                                                                                        mensagem += "\nTotal: R$ " + total.toFixed(2);

                                                                                                                                                                                                                                                                                                                            mensagem +=
                                                                                                                                                                                                                                                                                                                                    "\nGostaria de informações sobre a entrega.";

                                                                                                                                                                                                                                                                                                                                        alert(mensagem);
                                                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                                                        // INICIAR CARRINHO
                                                                                                                                                                                                                                                                                                                                        atualizarCarrinho();
                                                                                                                                                                                                                                                                                                                                        