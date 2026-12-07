// Mensagem de boas-vindas
document.addEventListener("DOMContentLoaded", function() {

    console.log("Elegance Acessórios carregada!");

        // Atualizar ano automaticamente
            const rodape = document.querySelector("footer p");

                if (rodape) {
                        rodape.textContent =
                                    "© " + new Date().getFullYear() +
                                                " Elegance Acessórios";
                                                    }

                                                        // Efeito nos produtos
                                                            const produtos = document.querySelectorAll(".produto");

                                                                produtos.forEach(function(produto) {

                                                                        produto.addEventListener("mouseenter", function() {
                                                                                    produto.style.transform = "scale(1.02)";
                                                                                                produto.style.transition = "0.3s";
                                                                                                        });

                                                                                                                produto.addEventListener("mouseleave", function() {
                                                                                                                            produto.style.transform = "scale(1)";
                                                                                                                                    });

                                                                                                                                        });

                                                                                                                                            // Mensagem ao clicar em comprar
                                                                                                                                                const botoes = document.querySelectorAll(".produto a");

                                                                                                                                                    botoes.forEach(function(botao) {

                                                                                                                                                            botao.addEventListener("click", function() {
                                                                                                                                                                        console.log("Produto selecionado para compra!");
                                                                                                                                                                                });

                                                                                                                                                                                    });

                                                                                                                                                                                    });