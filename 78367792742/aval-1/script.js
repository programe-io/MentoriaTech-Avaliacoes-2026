
// Função para mostrar e esconder o conteúdo dos posts
function lerMais(botao) {
    const post = botao.parentElement;
        const conteudo = post.querySelector(".extra");

            if (conteudo.hidden) {
                    conteudo.hidden = false;
                            botao.textContent = "Leia menos";
                                } else {
                                        conteudo.hidden = true;
                                                botao.textContent = "Leia mais";
                                                    }
                                                    }

                                                    // Formulário de contato
                                                    const formulario = document.getElementById("formContato");

                                                    formulario.addEventListener("submit", function(event) {
                                                        event.preventDefault();

                                                            const nome = document.getElementById("nome").value;

                                                                document.getElementById("resposta").textContent =
                                                                        "Obrigado pela mensagem, " + nome + "!";

                                                                            formulario.reset();
                                                                            });
                                                                            