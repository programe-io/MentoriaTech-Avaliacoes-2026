// Thauanny Maria Reis Costa

const estrelas = document.getElementById("estrelas");
const botao = document.getElementById("botao");

// Criar estrelas no céu
for (let i = 0; i < 150; i++) {

    const estrela = document.createElement("div");

        estrela.classList.add("estrela");

            // Posição aleatória
                estrela.style.left = Math.random() * 100 + "%";
                    estrela.style.top = Math.random() * 100 + "%";

                        // Tamanho aleatório
                            const tamanho = Math.random() * 3 + 1;

                                estrela.style.width = tamanho + "px";
                                    estrela.style.height = tamanho + "px";

                                        // Animação aleatória
                                            estrela.style.animationDelay =
                                                    Math.random() * 3 + "s";

                                                        estrela.style.animationDuration =
                                                                Math.random() * 3 + 1 + "s";

                                                                    estrelas.appendChild(estrela);
                                                                    }

                                                                    // Botão interativo
                                                                    botao.addEventListener("click", function () {

                                                                        alert(
                                                                                "Bem-vinda ao universo de Thauanny Maria Reis Costa! ✨"
                                                                                    );

                                                                                    });

                                                                                    // Efeito de movimento do céu
                                                                                    document.addEventListener("mousemove", function (evento) {

                                                                                        const x = evento.clientX / window.innerWidth;
                                                                                            const y = evento.clientY / window.innerHeight;

                                                                                                estrelas.style.transform =
                                                                                                        `translate(${x * 15}px, ${y * 15}px)`;

                                                                                                        });