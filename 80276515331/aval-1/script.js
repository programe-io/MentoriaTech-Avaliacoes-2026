// Botão de seguir
let seguindo = false;
let seguidores = 850;

function seguir() {
    const botao = document.querySelector("button");
        const numeroSeguidores = document.querySelector(".estatisticas span:nth-child(2)");

            if (!seguindo) {
                    seguidores++;
                            botao.textContent = "Seguindo";
                                    botao.style.background = "#777";
                                            seguindo = true;
                                                } else {
                                                        seguidores--;
                                                                botao.textContent = "Seguir";
                                                                        botao.style.background = "#0095f6";
                                                                                seguindo = false;
                                                                                    }

                                                                                        numeroSeguidores.innerHTML =
                                                                                                `<b>${seguidores}</b> seguidores`;
                                                                                                }

                                                                                                // Curtir publicações
                                                                                                document.querySelectorAll(".publicacoes img").forEach(function (foto) {
                                                                                                    foto.addEventListener("dblclick", function () {
                                                                                                            alert("❤️ Você curtiu a publicação de Maria Helena!");
                                                                                                                });
                                                                                                                });

                                                                                                                // Mensagem de boas-vindas
                                                                                                                console.log("Bem-vindo ao Instagram de Maria Helena!");