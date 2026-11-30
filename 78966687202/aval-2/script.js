
let carrinho = [];

function adicionarCarrinho(nome, preco) {

    carrinho.push({
            nome: nome,
                    preco: preco
                        });

                            atualizarCarrinho();

                                alert(nome + " foi adicionado ao carrinho!");
                                }

                                function atualizarCarrinho() {

                                    const quantidade = document.getElementById("quantidade");
                                        const itens = document.getElementById("itens-carrinho");
                                            const totalElemento = document.getElementById("total");

                                                quantidade.innerText = carrinho.length;

                                                    itens.innerHTML = "";

                                                        let total = 0;

                                                            if (carrinho.length === 0) {
                                                                    itens.innerText = "Seu carrinho está vazio.";
                                                                        }

                                                                            carrinho.forEach((produto, index) => {

                                                                                    total += produto.preco;

                                                                                            const item = document.createElement("p");

                                                                                                    item.innerHTML = `
                                                                                                                ${produto.nome} - R$ ${produto.preco.toFixed(2)}
                                                                                                                            <button onclick="removerProduto(${index})">
                                                                                                                                            Remover
                                                                                                                                                        </button>
                                                                                                                                                                `;

                                                                                                                                                                        itens.appendChild(item);
                                                                                                                                                                            });

                                                                                                                                                                                totalElemento.innerText = total.toFixed(2).replace(".", ",");
                                                                                                                                                                                }

                                                                                                                                                                                function removerProduto(index) {

                                                                                                                                                                                    carrinho.splice(index, 1);

                                                                                                                                                                                        atualizarCarrinho();
                                                                                                                                                                                        }

                                                                                                                                                                                        function mostrarCarrinho() {

                                                                                                                                                                                            document.getElementById("carrinho-area")
                                                                                                                                                                                                    .scrollIntoView({ behavior: "smooth" });
                                                                                                                                                                                                    }
                                                                                                                                                                                                    