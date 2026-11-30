// MUNDO EM VIAGENS 🌎

// 1. Mensagem de boas-vindas
window.addEventListener("load", function () {
    console.log("Bem-vindo ao Mundo em Viagens!");

        alert("🌎 Bem-vindo ao Mundo em Viagens! Descubra novos destinos e experiências.");
        });

        // 2. Navegação suave pelo menu
        document.querySelectorAll('nav a').forEach(function (link) {
            link.addEventListener("click", function (event) {
                    const destino = document.querySelector(
                                this.getAttribute("href")
                                        );

                                                if (destino) {
                                                            event.preventDefault();

                                                                        destino.scrollIntoView({
                                                                                        behavior: "smooth"
                                                                                                    });
                                                                                                            }
                                                                                                                });
                                                                                                                });

                                                                                                                // 3. Efeito nas imagens da galeria
                                                                                                                const imagens = document.querySelectorAll(".galeria img");

                                                                                                                imagens.forEach(function (imagem) {
                                                                                                                    imagem.style.cursor = "pointer";

                                                                                                                        imagem.addEventListener("click", function () {
                                                                                                                                window.open(this.src, "_blank");
                                                                                                                                    });
                                                                                                                                    });

                                                                                                                                    // 4. Mostrar mensagem no rodapé
                                                                                                                                    const rodape = document.querySelector("footer");

                                                                                                                                    if (rodape) {
                                                                                                                                        const mensagem = document.createElement("p");

                                                                                                                                            mensagem.textContent = "Obrigado por visitar nosso blog! ❤️";

                                                                                                                                                rodape.appendChild(mensagem);
                                                                                                                                                }

                                                                                                                                                // 5. Exibir a quantidade de postagens
                                                                                                                                                const postagens = document.querySelectorAll(".postagens article");

                                                                                                                                                console.log("Total de postagens: " + postagens.length);
                                                                                                                                                