
// MENSAGEM DE BOAS-VINDAS
window.addEventListener("load", function() {
    console.log("Bem-vinda ao universo da Victória! ♡");
    });

    // BOTÃO DE MENSAGEM
    function mostrarMensagem() {
        alert("Victória, nunca deixe de acreditar nos seus sonhos! 🌷");
        }

        // MENSAGENS ALEATÓRIAS
        const mensagens = [
            "Você nasceu para florescer! 🌸",
                "Nunca perca sua essência! ♡",
                    "Que seus sonhos sejam maiores que seus medos! ✨",
                        "Continue sendo luz por onde passar! 💗",
                            "Deus tem planos lindos para sua vida! 🙏"
                            ];

                            function mensagemEspecial() {
                                const numero = Math.floor(Math.random() * mensagens.length);

                                    alert(mensagens[numero]);
                                    }

                                    // EFEITO NO TÍTULO
                                    const titulo = document.querySelector("header h1");

                                    if (titulo) {
                                        titulo.addEventListener("click", function() {
                                                titulo.textContent = "Victória ♡";
                                                        titulo.style.color = "#fff0f5";
                                                            });
                                                            }

                                                            // ANIMAÇÃO DOS CARTÕES
                                                            const cartoes = document.querySelectorAll(".card");

                                                            cartoes.forEach(function(card) {
                                                                card.addEventListener("mouseenter", function() {
                                                                        card.style.transition = "0.3s";
                                                                                card.style.transform = "scale(1.02)";
                                                                                    });

                                                                                        card.addEventListener("mouseleave", function() {
                                                                                                card.style.transform = "scale(1)";
                                                                                                    });
                                                                                                    });

                                                                                                    // DATA ATUAL NO CONSOLE
                                                                                                    const data = new Date();

                                                                                                    console.log(
                                                                                                        "Data de acesso: " + data.toLocaleDateString("pt-BR")
                                                                                                        );
                                                                                                        