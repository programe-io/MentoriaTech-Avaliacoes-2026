
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menu.classList.toggle("ativo");

        menuBtn.textContent =
                menu.classList.contains("ativo") ? "✕" : "☰";
                });

                // Fechar menu ao clicar em um link
                document.querySelectorAll("#menu a").forEach(link => {
                    link.addEventListener("click", () => {
                            menu.classList.remove("ativo");
                                    menuBtn.textContent = "☰";
                                        });
                                        });

                                        // Efeito de texto digitando
                                        const textos = [
                                            "Desenvolvedora Web",
                                                "Estudante de Programação",
                                                    "Criativa e Dedicada"
                                                    ];

                                                    let textoIndex = 0;
                                                    let letraIndex = 0;
                                                    let apagando = false;

                                                    function digitar() {
                                                        const elemento = document.getElementById("digitando");
                                                            const textoAtual = textos[textoIndex];

                                                                elemento.textContent = textoAtual.substring(
                                                                        0,
                                                                                letraIndex
                                                                                    );

                                                                                        if (!apagando) {
                                                                                                letraIndex++;

                                                                                                        if (letraIndex > textoAtual.length) {
                                                                                                                    apagando = true;
                                                                                                                                setTimeout(digitar, 1200);
                                                                                                                                            return;
                                                                                                                                                    }
                                                                                                                                                        } else {
                                                                                                                                                                letraIndex--;

                                                                                                                                                                        if (letraIndex < 0) {
                                                                                                                                                                                    apagando = false;
                                                                                                                                                                                                textoIndex = (textoIndex + 1) % textos.length;
                                                                                                                                                                                                        }
                                                                                                                                                                                                            }

                                                                                                                                                                                                                setTimeout(digitar, apagando ? 50 : 100);
                                                                                                                                                                                                                }

                                                                                                                                                                                                                digitar();
                                                                                                                                                                                                                