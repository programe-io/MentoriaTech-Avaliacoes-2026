
// Mensagem especial

function mensagemEspecial() {

    const resultado = document.getElementById("resultado");

        resultado.textContent =
                "Nunca pare de aprender! O conhecimento é uma das maiores ferramentas para transformar o futuro. 🚀";

                }

                // Alternar entre modo claro e escuro

                const botaoTema = document.getElementById("tema");

                botaoTema.addEventListener("click", function() {

                    document.body.classList.toggle("escuro");

                        if (document.body.classList.contains("escuro")) {

                                botaoTema.textContent = "☀️";

                                    } else {

                                            botaoTema.textContent = "🌙";

                                                }

                                                });

                                                