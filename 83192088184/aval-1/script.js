let carrinho = [];

function adicionar(nome, preco) {
    carrinho.push({nome, preco});
        atualizarCarrinho();
            alert(nome + " foi adicionado ao carrinho! 💗");
            }

            function atualizarCarrinho() {
                const itens = document.getElementById("itens");
                    const quantidade = document.getElementById("quantidade");
                        const total = document.getElementById("total");

                            itens.innerHTML = "";

                                let soma = 0;

                                    carrinho.forEach((produto, index) => {
                                            soma += produto.preco;

                                                    itens.innerHTML += `
                                                                <p>
                                                                                ${produto.nome} - R$ ${produto.preco.toFixed(2)}
                                                                                                <button onclick="remover(${index})">Remover</button>
                                                                                                            </p>
                                                                                                                    `;
                                                                                                                        });

                                                                                                                            quantidade.textContent = carrinho.length;
                                                                                                                                total.textContent = soma.toFixed(2);
                                                                                                                                }

                                                                                                                                function remover(index) {
                                                                                                                                    carrinho.splice(index, 1);
                                                                                                                                        atualizarCarrinho();
                                                                                                                                        }

                                                                                                                                        function finalizar() {
                                                                                                                                            if (carrinho.length === 0) {
                                                                                                                                                    alert("Seu carrinho está vazio!");
                                                                                                                                                            return;
                                                                                                                                                                }

                                                                                                                                                                    let mensagem = "Olá! Quero fazer este pedido:%0A";

                                                                                                                                                                        carrinho.forEach(produto => {
                                                                                                                                                                                mensagem += `- ${produto.nome}: R$ ${produto.preco.toFixed(2)}%0A`;
                                                                                                                                                                                    });

                                                                                                                                                                                        let total = carrinho.reduce((soma, produto) => soma + produto.preco, 0);

                                                                                                                                                                                            mensagem += `%0ATotal: R$ ${total.toFixed(2)}`;

                                                                                                                                                                                                window.open("https://wa.me/5500000000000?text=" + mensagem);
                                                                                                                                                                                                }