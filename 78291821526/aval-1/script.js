
document.addEventListener("DOMContentLoaded", function () {

    // Mensagem de boas-vindas
        console.log("Bem-vindo à Golden Perfumes!");

            // Botões de compra
                const botoes = document.querySelectorAll(".produto a");

                    botoes.forEach(function (botao) {
                            botao.addEventListener("click", function () {
                                        const produto = this.closest(".produto");
                                                    const nome = produto.querySelector("h3").textContent;
                                                                const preco = produto.querySelector(".preco").textContent;

                                                                            alert(
                                                                                            "Você escolheu: " + nome +
                                                                                                            "\nValor: " + preco +
                                                                                                                            "\nEntre em contato para finalizar sua compra!"
                                                                                                                                        );
                                                                                                                                                });
                                                                                                                                                    });

                                                                                                                                                        // Efeito de destaque nos produtos
                                                                                                                                                            const produtos = document.querySelectorAll(".produto");

                                                                                                                                                                produtos.forEach(function (produto) {
                                                                                                                                                                        produto.addEventListener("mouseenter", function () {
                                                                                                                                                                                    produto.style.transform = "scale(1.03)";
                                                                                                                                                                                                produto.style.transition = "0.3s";
                                                                                                                                                                                                        });

                                                                                                                                                                                                                produto.addEventListener("mouseleave", function () {
                                                                                                                                                                                                                            produto.style.transform = "scale(1)";
                                                                                                                                                                                                                                    });
                                                                                                                                                                                                                                        });

                                                                                                                                                                                                                                            // Ano automático no rodapé
                                                                                                                                                                                                                                                const rodape = document.querySelector("footer");

                                                                                                                                                                                                                                                    if (rodape) {
                                                                                                                                                                                                                                                            rodape.innerHTML = rodape.innerHTML.replace(
                                                                                                                                                                                                                                                                        "2026",
                                                                                                                                                                                                                                                                                    new Date().getFullYear()
                                                                                                                                                                                                                                                                                            );
                                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                                });
                                                                                                                                                                                                                                                                                                